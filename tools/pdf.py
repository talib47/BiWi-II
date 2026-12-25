"""Theorie je Kapitel als PDF (A4) nach pdf/.  Nach jedem build.py:  python3 tools/pdf.py
Erzeugt nur Kapitel neu, deren Inhalt sich geändert hat (Prüfsummen in pdf/stand.json), und löscht verwaiste Dateien.
Mit --alle wird alles neu erzeugt. Braucht Playwright mit Chromium."""
import base64, hashlib, json, os, re, sys
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(ROOT,'pdf')
font=lambda f:'data:font/woff2;base64,'+base64.b64encode(open(os.path.join(ROOT,'fonts',f),'rb').read()).decode()
CSS='''
@page{size:A4;margin:18mm 18mm 20mm}
html{font-size:11pt!important;background:#fff!important}
body{background:#fff!important;color:#1b1820;margin:0;padding:0;max-width:none;font-size:11pt;line-height:1.5}
.kopf{border-bottom:1.5pt solid #5E3F73;padding-bottom:10pt;margin-bottom:14pt}
.kopf p{margin:0;font-size:10pt;color:#5d5766}
.kopf h1{font-size:25pt;line-height:1.15;margin:4pt 0 6pt;color:#5E3F73}
.inhalt{margin:0 0 6pt;padding:0;list-style:none;font-size:10.5pt;columns:2;column-gap:20pt}
.inhalt li{break-inside:avoid;margin:0 0 2pt}
.lesson{margin:20pt 0 0;padding:0;background:none;box-shadow:none;border:0}
.lesson h2{font-size:16pt;line-height:1.25;margin:0 0 6pt;break-after:avoid}
.lesson h2 span{color:#5E3F73;margin-right:6pt}
.lesson p,.lesson li{max-width:none;line-height:1.5;orphans:3;widows:3}
.lesson .small{font-size:9.5pt}
.merk,.litbox,.ergbox,.bsp{background:#f5f1f8!important;border:0!important;border-left:3pt solid #5E3F73!important;border-radius:0 6pt 6pt 0!important;padding:8pt 11pt!important;margin:9pt 0!important}
.ergbox{background:#fff!important;border:1pt dashed #a07a2c!important;border-radius:6pt!important}
.merk,.litbox,.ergbox,.bsp,tr,svg,.eq{break-inside:avoid}
table{font-size:10pt!important;break-inside:avoid} .lesson p:has(+ul),.lesson p:has(+ol),.lesson p:has(+table){break-after:avoid} thead{display:table-header-group}
svg.fig{display:block;max-width:115mm;margin:8pt auto;background:#fff;border-color:#ddd}
'''
PCSS='''
@page{size:A4;margin:13mm 17mm 11mm}
html{font-size:11pt!important;background:#fff!important}
body{background:#fff!important;color:#2b2830;margin:0;padding:0;max-width:none;font-size:11pt;line-height:1.38;font-weight:400}
b{font-weight:600} .pz{color:inherit}
h1{font:500 23pt/1.15 Newsreader,serif;letter-spacing:-.01em;margin:0;color:#2b2830}
.sub{margin:3pt 0 10pt;font-size:9pt;color:#77717f}
section{border-top:.5pt solid #ddd8e1;padding:6pt 0 6.5pt;break-inside:avoid}
h2{font:italic 500 12pt/1.3 Newsreader,serif;color:#77717f;margin:0 0 1.5pt;padding:0}
.r{display:grid;grid-template-columns:52mm 1fr;padding:3pt 0}
.c{color:#5f5968;padding-right:8pt} .nm{color:#76568c;font-weight:600}
.h{margin-top:3pt;max-width:42mm;line-height:1.35} .an{color:#77717f;font-size:9.5pt}
.set{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;column-gap:10pt} .set b,.set .an{display:block}
.seq{display:grid;grid-template-columns:5.5mm 28mm 27mm 1fr;row-gap:1.6pt;align-items:baseline}
.two{grid-template-columns:5.5mm 34mm 1fr}
.no{font:500 11.5pt/1 Newsreader,serif;color:#76568c;font-variant-numeric:lining-nums}
.stair>div{display:flex;align-items:baseline;gap:7pt;line-height:1.45} .stair .no{width:3mm}
.dir{display:grid;grid-template-columns:1fr 1fr;row-gap:1.6pt} .dir i{font-style:normal;color:#76568c;margin-right:5pt}
.dir .aus{grid-column:1/-1;margin-top:3pt}
.pair{display:grid;grid-template-columns:1fr 1fr;column-gap:10pt} .r:has(.pair){padding:1.6pt 0} .r:has(.pair) .c{white-space:nowrap;padding:0;letter-spacing:-.01em} .ar{color:#a99db3;padding:0}
.st{display:inline-block;width:3.6pt;height:3.6pt;border-radius:50%;background:#b08a3c;margin-left:4pt;vertical-align:middle;position:relative;top:-.6pt}
'''
def antwort(r):
    t,a=r.get('t'),r['a']; P=lambda x:(x.split('|')+['',''])[:3]; an=lambda x:f'<span class="an">{x}</span>' if x else ''
    if not t: return f'<div>{a}</div>'
    if t=='set': return '<div class="set">'+''.join(f'<div><b>{P(x)[0]}</b>{an(P(x)[1])}</div>' for x in a)+'</div>'
    if t=='stair': return '<div class="stair">'+''.join(f'<div style="padding-left:{i*5}mm"><span class="no">{i+1}</span><b>{P(x)[0]}</b>{an(P(x)[1])}</div>' for i,x in enumerate(a))+'</div>'
    if t=='seq':
        d=any(P(x)[2] for x in a)
        return f'<div class="seq{"" if d else " two"}">'+''.join(f'<span class="no">{i}</span><b>{P(x)[0]}</b>'+(f'<span class="an">{P(x)[1]}</span><span>{P(x)[2]}</span>' if d else f'<span class="an">{P(x)[1]}</span>') for i,x in enumerate(a,1))+'</div>'
    if t=='dir': return '<div class="dir">'+''.join(f'<div class="{"aus" if x[0]=="↓" else ""}"><i>{x[0]}</i>{"<b>" if x[0]=="↓" else ""}{P(x[1:])[0].strip()}{"</b>" if x[0]=="↓" else ""} {an(P(x)[1])}</div>' for x in a)+'</div>'
    if t=='pair': return f'<div class="pair"><span>{a[0]}</span><span>{a[1]}</span></div>'
    sys.exit('Unbekanntes Muster: '+t)
def main():
    os.makedirs(OUT,exist_ok=True); sp=os.path.join(OUT,'stand.json')
    old={} if '--alle' in sys.argv or not os.path.exists(sp) else json.load(open(sp,encoding='utf-8'))
    head=open(os.path.join(ROOT,'index.html'),encoding='utf-8').read()
    css='\n'.join(re.findall(r'<style[^>]*>(.*?)</style>',head,re.S))
    css=re.sub(r'url\([^)]*newsreader-latin-ext\.woff2[^)]*\)',lambda m:'url('+font('newsreader-latin-ext.woff2')+')',css)
    css=re.sub(r'url\([^)]*newsreader-latin\.woff2[^)]*\)',lambda m:'url('+font('newsreader-latin.woff2')+')',css)
    new={}
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page()
        pg.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body=head) if r.request.url=='https://app.test/' else r.abort())
        pg.goto('https://app.test/')
        chs=pg.evaluate('''()=>CHAPTERS.filter(c=>LESSONS[c.n]).map(c=>({no:c.no,t:c.title,von:c.von,teil:c.teil,tt:VL[c.teil],file:pdfName(c.n),P:PAUK[c.n]?{file:paukName(c.n),g:PAUK[c.n].map(([t,R])=>[t,R.map(r=>({...r,c:inl(r.c),a:Array.isArray(r.a)?r.a.map(inl):inl(r.a)}))])}:null,L:LESSONS[c.n].map(x=>({t:x.t,h:lessonHTML(x)}))}))''')
        for c in chs:
            erg=any(re.search(r'class="(erg|lit)',x['h']) for x in c['L'])
            body=f'''<div class="kopf"><p>BiWi II · Psychologie im Lehramt (Heine) · {c['von']} · Klausurteil {c['teil']}: {c['tt']}</p><h1>{c['no']}. {c['t']}</h1>
<ol class="inhalt">{''.join(f"<li>{c['no']}.{i} {x['t']}</li>" for i,x in enumerate(c['L'],1))}</ol>{'<p>Als „Ergänzung“ oder „Lehrbuch“ Markiertes steht nicht so auf Heines Folien.</p>' if erg else ''}</div>'''
            body+=''.join(f'''<article class="lesson"><h2><span>{c['no']}.{i}</span>{x['t']}</h2>{x['h']}</article>''' for i,x in enumerate(c['L'],1))
            doc=f'<!DOCTYPE html><html lang="de" data-theme="light"><head><meta charset="utf-8"><title>{c["no"]}. {c["t"]} (BiWi II)</title><style>{css}</style><style>{CSS}</style></head><body>{body}</body></html>'
            h=hashlib.sha1((CSS+body).encode()).hexdigest()[:12]; new[c['file']]=h; f=os.path.join(OUT,c['file'])
            if old.get(c['file'])==h and os.path.exists(f): continue
            pg.set_content(doc); pg.evaluate('document.fonts.ready')
            pg.pdf(path=f,format='A4',prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<span></span>',
              footer_template=f'<div style="font:8pt sans-serif;color:#777;width:100%;padding:0 18mm;display:flex;justify-content:space-between"><span>BiWi II · {c["no"]}. {c["t"]}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>')
            print('neu:',c['file'],os.path.getsize(f)//1024,'KB')
        # Paukzettel: genau eine Seite, links Stichwort, rechts Kern (rechts abdecken und abfragen)
        for c in chs:
            P=c['P']
            if not P: continue
            dot='&nbsp;<i class="st"></i>'
            hint=lambda r:f'<div class="an h">{r["h"]}</div>' if r.get('h') else ''
            cue=lambda c:re.sub(r'\[\[(.+?)\]\]',r'<span class="nm">\1</span>',c).replace('↔','<span class="ar">↔</span>')
            body=f'''<h1>{c['t']}</h1><p class="sub">BiWi II, Kapitel {c['no']}{' &nbsp;·&nbsp; <i class="st" style="margin-left:0"></i>&nbsp; kam in einer Altklausur vor' if any(r.get('k') or ' *' in str(r['a']) for _,R in P['g'] for r in R) else ''}</p>'''
            body+=''.join(f'<section><h2>{t}</h2>'+''.join(f'<div class="r"><div class="c">{cue(r["c"])}{dot if r.get("k") else ""}{hint(r)}</div>{antwort(r).replace(" *",dot)}</div>' for r in R)+'</section>' for t,R in P['g'])
            h=hashlib.sha1((PCSS+body).encode()).hexdigest()[:12]; new[P['file']]=h; f=os.path.join(OUT,P['file'])
            if old.get(P['file'])==h and os.path.exists(f): continue
            pg.set_content(f'<!DOCTYPE html><html lang="de" data-theme="light"><head><meta charset="utf-8"><title>{c["no"]}. {c["t"]}: Paukzettel</title><style>{css}</style><style>{PCSS}</style></head><body>{body}</body></html>')
            pg.evaluate('document.fonts.ready'); pg.pdf(path=f,format='A4',prefer_css_page_size=True,print_background=True)
            n=len(re.findall(rb'/Type\s*/Page\b',open(f,'rb').read()))
            if n!=1: sys.exit(f"{P['file']}: {n} Seiten, muss auf eine passen. Text kürzen.")
            print('neu:',P['file'])
        b.close()
    for f in os.listdir(OUT):
        if f.endswith('.pdf') and f not in new: os.remove(os.path.join(OUT,f)); print('entfernt:',f)
    json.dump(new,open(sp,'w',encoding='utf-8'),ensure_ascii=False,indent=1); print(len(new),'Dateien')
main()
