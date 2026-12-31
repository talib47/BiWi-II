"""Theorie je Kapitel als PDF (A4) nach pdf/.  Nach jedem build.py:  python3 tools/pdf.py
Erzeugt nur Kapitel neu, deren Inhalt sich geändert hat (Prüfsummen in pdf/stand.json), und löscht verwaiste Dateien.
Mit --alle wird alles neu erzeugt. Braucht Playwright mit Chromium."""
import base64, hashlib, json, os, re, sys
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(ROOT,'pdf')
SCH=os.path.join(ROOT,'tools','schrift')
# Feste TrueType-Schnitte statt System- oder variabler Schrift, sonst entsteht im PDF Type 3 (wirkt unscharf). Siehe tools/schrift/erzeugen.py
face=lambda fam,f,w,st='normal':'@font-face{font-family:"%s";font-weight:%s;font-style:%s;src:url(data:font/ttf;base64,%s)}'%(fam,w,st,base64.b64encode(open(os.path.join(SCH,f+'.ttf'),'rb').read()).decode())
SCHRIFT=''.join([face('Inter PDF','Inter-Regular','100 500'),face('Inter PDF','Inter-Italic','100 500','italic'),face('Inter PDF','Inter-SemiBold',600),face('Inter PDF','Inter-SemiBoldItalic',600,'italic'),
 face('Inter PDF','Inter-Bold','700 900'),face('Inter PDF','Inter-BoldItalic','700 900','italic'),face('Newsreader','Newsreader-500','200 500'),face('Newsreader','Newsreader-600',600),face('Newsreader','Newsreader-700','700 900')])+\
 ':root{--sans:"Inter PDF",sans-serif;--mono:"Inter PDF",sans-serif;--serif:Newsreader,serif}*{font-synthesis:none;font-variant-numeric:normal!important}body{text-rendering:geometricPrecision!important;letter-spacing:0!important}'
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
.lesson h3,.abschn .dh{break-after:avoid} .fg{break-inside:avoid;margin:10pt auto!important;padding:0!important;max-width:118mm} .fg svg{display:block;width:100%;max-height:none!important} .fgt{display:none!important}
.tief{border:0!important;border-left:1.5pt solid #d9cdd0!important;padding:0 0 0 10pt!important;margin:9pt 0!important} .tief>summary{list-style:none;padding:0 0 3pt!important;min-height:0!important;font-weight:600} .tief .ta{display:none!important} .tief>div{padding:0!important}
.lesson *{-webkit-hyphens:manual!important;hyphens:manual!important} .kvq td,.kvq th{overflow-wrap:break-word!important}
.lesson ol{margin:4pt 0 8pt}
.ergbox>b:first-child,.litbox>b:first-child{display:block;margin-bottom:3pt}
svg.fig{display:block;max-width:115mm;margin:8pt auto;background:#fff;border-color:#ddd}
'''
PCSS='''
@page{size:A4;margin:14mm 14mm 11mm}
html{font-size:11pt!important;background:#fff!important}
body{background:#fff!important;color:#2b2830;margin:0;padding:0;max-width:none;font-size:11pt;line-height:1.36;font-weight:400}
.pz{color:inherit}
h1{font:500 23pt/1.15 Newsreader,serif;letter-spacing:-.01em;margin:0;color:#2b2830}
.sub{margin:4pt 0 15pt;font-size:9pt;color:#6f6976}
/* Jedes Thema eine Farbe (--f), „Nicht verwechseln“ immer Rosenholz. Abstände: 17pt zwischen Themen, 11pt zwischen Zeilen, 2pt in Listen */
section{--d:color-mix(in srgb,var(--f) 78%,#201c26);--h:color-mix(in srgb,var(--f) 11%,#fff);display:grid;grid-template-columns:8mm 1fr;column-gap:6mm;margin:0 0 17pt;break-inside:avoid}
section:last-child{margin:0}
h2{writing-mode:vertical-rl;transform:rotate(180deg);text-align:center;font:500 11.5pt/8mm Newsreader,serif;color:var(--d);background:var(--h);border-radius:4pt;margin:0;padding:0;white-space:nowrap}
.rs{display:grid;row-gap:11pt;padding:5pt 0;align-content:center}
.r{display:grid;grid-template-columns:51mm 1fr}
.c{color:#4f4957;padding-right:6pt} .nm{color:var(--d);font-weight:600;background:var(--h);border-radius:3pt;padding:.5pt 3.5pt;margin-left:-3.5pt}
b{font-weight:600;color:var(--d)}
.h{margin-top:4pt;max-width:42mm;line-height:1.35} .an{color:#6f6976;font-size:9.5pt}
.set{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;column-gap:8pt} .set b,.set .an{display:block}
.seq{display:grid;grid-template-columns:6mm 26mm 24mm 1fr;row-gap:2pt;align-items:baseline}
.two{grid-template-columns:6mm minmax(26mm,max-content) 1fr} .two .an{padding-left:3mm}
.tab{display:grid;grid-template-columns:max-content 1fr;column-gap:4mm;row-gap:2pt;align-items:baseline} .tab.drei{grid-template-columns:max-content max-content 1fr}
.list{display:grid;grid-template-columns:1fr 1fr;row-gap:2pt} .list>span::before{content:'';display:inline-block;width:3.5pt;height:3.5pt;border-radius:50%;background:var(--f);margin-right:6pt;vertical-align:middle;position:relative;top:-.6pt}
.no{font:600 11.5pt/1 Newsreader,serif;color:var(--f);font-variant-numeric:lining-nums}
.stair{display:grid;row-gap:2pt} .stair>div{display:flex;align-items:baseline;gap:7pt} .stair .no{width:3mm}
.dir{display:grid;grid-template-columns:1.2fr 1fr;row-gap:2pt} .dir i{font-style:normal;font-weight:600;color:var(--f);margin-right:5pt}
.dir .aus{grid-column:1/-1;margin-top:4pt}
.pair{display:grid;grid-template-columns:1fr 1fr;column-gap:8pt} .ar{color:var(--f);padding:0}
.r:has(.pair) .c{white-space:nowrap;padding:0;letter-spacing:-.01em} .rs:has(.pair){row-gap:9pt;padding:8pt 0;min-height:34mm}
.st{display:inline-block;width:4pt;height:4pt;border-radius:50%;background:#d09a1f;margin-left:4pt;vertical-align:middle;position:relative;top:-.6pt}
'''
FARBEN=['#7a4f97','#1f7f7c','#2f69ad','#b3622b','#5f7d2b','#8a6d1f']; ROSE='#b5445f'
def antwort(r):
    t,a=r.get('t'),r['a']; P=lambda x:(x.split('|')+['',''])[:3]; an=lambda x:f'<span class="an">{x}</span>' if x else ''
    if not t: return f'<div>{a}</div>'
    if t=='set': return '<div class="set">'+''.join(f'<div><b>{P(x)[0]}</b>{an(P(x)[1])}</div>' for x in a)+'</div>'
    if t=='stair': return '<div class="stair">'+''.join(f'<div style="padding-left:{i*5}mm"><span class="no">{i+1}</span><b>{P(x)[0]}</b>{an(P(x)[1])}</div>' for i,x in enumerate(a))+'</div>'
    if t=='seq':
        d=any(P(x)[2] for x in a)
        return f'<div class="seq{"" if d else " two"}">'+''.join(f'<span class="no">{i}</span><b>{P(x)[0]}</b>'+(f'<span class="an">{P(x)[1]}</span><span>{P(x)[2]}</span>' if d else f'<span class="an">{P(x)[1]}</span>') for i,x in enumerate(a,1))+'</div>'
    if t=='tab':
        d=any(P(x)[2] for x in a)
        return f'<div class="tab{" drei" if d else ""}">'+''.join(f'<b>{P(x)[0]}</b>'+(f'<span class="an">{P(x)[1]}</span><span>{P(x)[2]}</span>' if d else f'<span>{P(x)[1]}</span>') for x in a)+'</div>'
    if t=='list': return '<div class="list">'+''.join(f'<span>{x}</span>' for x in a)+'</div>'
    if t=='dir': return '<div class="dir">'+''.join(f'<div class="{"aus" if x[0]=="↓" else ""}"><i>{x[0]}</i>{"<b>" if x[0]=="↓" else ""}{P(x[1:])[0].strip()}{"</b>" if x[0]=="↓" else ""} {an(P(x)[1])}</div>' for x in a)+'</div>'
    if t=='pair': return f'<div class="pair"><span>{a[0]}</span><span>{a[1]}</span></div>'
    sys.exit('Unbekanntes Muster: '+t)
def main():
    os.makedirs(OUT,exist_ok=True); sp=os.path.join(OUT,'stand.json')
    old={} if '--alle' in sys.argv or not os.path.exists(sp) else json.load(open(sp,encoding='utf-8'))
    head=open(os.path.join(ROOT,'index.html'),encoding='utf-8').read()
    css='\n'.join(re.findall(r'<style[^>]*>(.*?)</style>',head,re.S))
    css=re.sub(r'@font-face\s*\{.*?\}','',css,flags=re.S)+SCHRIFT
    new={}
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--font-render-hinting=none']); pg=b.new_page()
        pg.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body=head) if r.request.url=='https://app.test/' else r.abort())
        pg.goto('https://app.test/')
        chs=pg.evaluate('''()=>CHAPTERS.filter(c=>LESSONS[c.n]).map(c=>({no:c.no,t:c.title,von:c.von,teil:c.teil,tt:VL[c.teil],file:pdfName(c.n),P:PAUK[c.n]?{file:paukName(c.n),g:PAUK[c.n].map(([t,R])=>[t,R.map(r=>({...r,c:inl(r.c),a:Array.isArray(r.a)?r.a.map(inl):inl(r.a)}))])}:null,L:LESSONS[c.n].map(x=>({t:x.t,h:lessonHTML(x)}))}))''')
        alle=''; pg_alle=pg.evaluate('NLM_PDF')
        for c in chs:
            erg=any(re.search(r'class="(erg|lit)',x['h']) for x in c['L'])
            body=f'''<div class="kopf"><p>BiWi II · Psychologie im Lehramt (Heine) · {c['von']} · Klausurteil {c['teil']}: {c['tt']}</p><h1>{c['no']}. {c['t']}</h1>
<ol class="inhalt">{''.join(f"<li>{c['no']}.{i} {x['t']}</li>" for i,x in enumerate(c['L'],1))}</ol>{'<p>Als „Ergänzung“ oder „Lehrbuch“ Markiertes steht nicht so auf Heines Folien.</p>' if erg else ''}</div>'''
            body+=''.join(f'''<article class="lesson"><h2><span>{c['no']}.{i}</span>{x['t']}</h2>{x['h']}</article>''' for i,x in enumerate(c['L'],1))
            alle+=f'<div class="kapitel">{body}</div>'
            doc=f'<!DOCTYPE html><html lang="de" data-theme="light"><head><meta charset="utf-8"><title>{c["no"]}. {c["t"]} (BiWi II)</title><style>{css}</style><style>{CSS}</style></head><body>{body}</body></html>'
            h=hashlib.sha1((SCHRIFT+CSS+body).encode()).hexdigest()[:12]; new[c['file']]=h; f=os.path.join(OUT,c['file'])
            if old.get(c['file'])==h and os.path.exists(f): continue
            pg.set_content(doc); pg.evaluate('document.fonts.ready')
            pg.pdf(path=f,format='A4',prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<span></span>',
              footer_template=f'<div style="font:8pt Liberation Sans,Arial,sans-serif;color:#777;width:100%;padding:0 18mm;display:flex;justify-content:space-between"><span>BiWi II · {c["no"]}. {c["t"]}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>')
            print('neu:',c['file'],os.path.getsize(f)//1024,'KB')
        # Alle Kapitel in einer Datei, für NotebookLM als eine Quelle
        alle=f'''<div class="kopf"><p>BiWi II · Psychologie im Lehramt (Heine), Universität Duisburg-Essen</p><h1>Alle Kapitel</h1><p>Lernstoff für die Modulklausur aus den Folien, Sitzung 1 bis {max(int(x) for c in chs for x in re.findall(r'[0-9]+',c['von']))}. Als „Ergänzung“ oder „Lehrbuch“ Markiertes steht nicht so auf Heines Folien.</p></div>
<ol class="alle">{''.join(f"<li>{c['no']}. {c['t']} <span>{c['von']}, Klausurteil {c['teil']}</span></li>" for c in chs)}</ol>'''+alle
        X='.kapitel{break-before:page}.alle{list-style:none;margin:0;padding:0;font-size:12pt;line-height:2}.alle span{color:#5d5766;font-size:10pt;margin-left:6pt}'
        h=hashlib.sha1((SCHRIFT+CSS+X+alle).encode()).hexdigest()[:12]; new[pg_alle]=h; f=os.path.join(OUT,pg_alle)
        if old.get(pg_alle)!=h or not os.path.exists(f):
            pg.set_content(f'<!DOCTYPE html><html lang="de" data-theme="light"><head><meta charset="utf-8"><title>BiWi II: Alle Kapitel</title><style>{css}</style><style>{CSS}{X}</style></head><body>{alle}</body></html>'); pg.evaluate('document.fonts.ready')
            pg.pdf(path=f,format='A4',prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<span></span>',
              footer_template='<div style="font:8pt Liberation Sans,Arial,sans-serif;color:#777;width:100%;padding:0 18mm;display:flex;justify-content:space-between"><span>BiWi II · Alle Kapitel</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>')
            print('neu:',pg_alle,os.path.getsize(f)//1024,'KB')
        # Paukzettel: genau eine Seite, links Stichwort, rechts Kern (rechts abdecken und abfragen)
        zettel=[]; lang=[]
        for c in chs:
            P=c['P']
            if not P: continue
            dot='&nbsp;<i class="st"></i>'
            nam=lambda x:re.sub(r'\[\[(.+?)\]\]',r'<b>\1</b>',x)
            hint=lambda r:f'<div class="an h">{r["h"]}</div>' if r.get('h') else ''
            cue=lambda c:re.sub(r'\[\[(.+?)\]\],?',r'<span class="nm">\1</span>',c).replace('↔','<span class="ar">↔</span>')
            body=f'''<h1>{c['t']}</h1><p class="sub">BiWi II, Kapitel {c['no']}{' &nbsp;·&nbsp; <i class="st" style="margin-left:0"></i>&nbsp; kam in einer Altklausur vor' if any(r.get('k') or ' *' in str(r['a']) for _,R in P['g'] for r in R) else ''}</p>'''
            body+=''.join(f'<section style="--f:{ROSE if t=="Nicht verwechseln" else FARBEN[i%len(FARBEN)]}"><h2>{t}</h2><div class="rs">'+''.join(f'<div class="r"><div class="c">{cue(r["c"])}{dot if r.get("k") else ""}{hint(r)}</div>{nam(antwort(r)).replace(" *",dot)}</div>' for r in R)+'</div></section>' for i,(t,R) in enumerate(P['g']))
            zettel.append(body)
            h=hashlib.sha1((SCHRIFT+PCSS+body).encode()).hexdigest()[:12]; new[P['file']]=h; f=os.path.join(OUT,P['file'])
            if old.get(P['file'])==h and os.path.exists(f): continue
            pg.set_content(f'<!DOCTYPE html><html lang="de" data-theme="light"><head><meta charset="utf-8"><title>{c["no"]}. {c["t"]}: Paukzettel</title><style>{css}</style><style>{PCSS}</style></head><body>{body}</body></html>')
            pg.evaluate('document.fonts.ready'); pg.pdf(path=f,format='A4',prefer_css_page_size=True,print_background=True)
            n=len(re.findall(rb'/Type\s*/Page\b',open(f,'rb').read()))
            if n!=1: lang.append(f"{P['file']}: {n} Seiten")
            print('neu:',P['file'])
        if lang: sys.exit('Muss auf eine Seite passen, Text kürzen:\n'+'\n'.join(lang))
        # Alle Paukzettel in einer Datei zum Drucken
        n=pg.evaluate('PAUK_ALLE'); body=''.join(f'<div class="blatt">{x}</div>' for x in zettel); X='.blatt+.blatt{break-before:page}'
        h=hashlib.sha1((SCHRIFT+PCSS+X+body).encode()).hexdigest()[:12]; new[n]=h; f=os.path.join(OUT,n)
        if old.get(n)!=h or not os.path.exists(f):
            pg.set_content(f'<!DOCTYPE html><html lang="de" data-theme="light"><head><meta charset="utf-8"><title>BiWi II: Alle Paukzettel</title><style>{css}</style><style>{PCSS}{X}</style></head><body>{body}</body></html>')
            pg.evaluate('document.fonts.ready'); pg.pdf(path=f,format='A4',prefer_css_page_size=True,print_background=True); print('neu:',n)
        b.close()
    for f in new:
        if b'/Type3' in open(os.path.join(OUT,f),'rb').read(): print('Achtung, Type-3-Schrift in',f)
    for f in os.listdir(OUT):
        if f.endswith('.pdf') and f not in new: os.remove(os.path.join(OUT,f)); print('entfernt:',f)
    json.dump(new,open(sp,'w',encoding='utf-8'),ensure_ascii=False,indent=1); print(len(new),'Dateien')
main()
