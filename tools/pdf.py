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
@page{size:A4;margin:14mm 16mm 16mm}
html{font-size:11pt!important;background:#fff!important}
body{background:#fff!important;color:#1b1820;margin:0;padding:0;max-width:none;font-size:11pt;line-height:1.35}
h1{font-size:21pt;line-height:1.1;margin:0;color:#5E3F73}
.sub{margin:3pt 0 8pt;font-size:9.5pt;color:#5d5766}
table{width:100%;border-collapse:collapse}
td{padding:4.2pt 0;border-top:.5pt solid #d9d3df;vertical-align:top}
td:first-child{width:62mm;padding-right:9pt;font-weight:650} .k td+td{border-left:1.5pt dashed #b9a8c6;padding-left:10pt}
.g td{border:0!important;padding:9pt 0 2pt!important;color:#5E3F73;font:600 13pt Newsreader,serif}
.g+tr td{border-top-color:#5E3F73}
.st{color:#a07a2c}
h2{font:600 13pt Newsreader,serif;color:#5E3F73;margin:12pt 0 3pt}
.x{background:#f5f1f8} .x td{padding:4pt 9pt;border-color:#fff;width:50%!important;font-weight:400}
'''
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
        chs=pg.evaluate('''()=>CHAPTERS.filter(c=>LESSONS[c.n]).map(c=>({no:c.no,t:c.title,von:c.von,teil:c.teil,tt:VL[c.teil],file:pdfName(c.n),P:PAUK[c.n]?{file:paukName(c.n),g:PAUK[c.n].g.map(([t,r])=>[t,r.map(([a,b,k])=>[inl(a),inl(b),k])]),x:PAUK[c.n].x.map(([a,b,k])=>[inl(a),inl(b),k])}:null,L:LESSONS[c.n].map(x=>({t:x.t,h:lessonHTML(x)}))}))''')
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
            star=any(r[2] for _,R in P['g'] for r in R)
            body=f'''<h1>{c['no']}. {c['t']}</h1><p class="sub">Paukzettel BiWi II · rechte Spalte abdecken und abfragen{' · <span class="st">★</span> kam in einer Altklausur vor' if star else ''}</p><table class="k">'''
            for t,R in P['g']:
                body+=f'<tr class="g"><td colspan="2">{t}</td></tr>'+''.join(f'<tr><td>{a}{" <span class=st>★</span>" if k else ""}</td><td>{b_}</td></tr>' for a,b_,k in R)
            body+='</table><h2>Nicht verwechseln</h2><table class="x">'+''.join(f'<tr><td>{a}{" <span class=st>★</span>" if k else ""}</td><td>{b_}</td></tr>' for a,b_,k in P['x'])+'</table>'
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
