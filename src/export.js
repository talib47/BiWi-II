/* ================= Theorie eines Kapitels mitnehmen =================
   PDF: fertige Dateien in pdf/, erzeugt von tools/pdf.py nach jedem build.py (Name: pdfName). iPad und iPhone öffnen das
   Teilen-Menü (NotebookLM, Dateien, Drucken), am Laptop wird die Datei heruntergeladen.
   NotebookLM: eine PDF mit allen Kapiteln (NLM_PDF) als Quelle, dazu ein kurzer Auftrag zum Kopieren (nlmText), unter 500 Zeichen,
   damit er in jedes Anpassen-Feld passt. Je Kapitel derselbe Auftrag mit Schwerpunkt auf diesem Kapitel. */
const NLM_PDF="BiWi-II_Alle-Kapitel.pdf", PAUK_ALLE="BiWi-II_Alle-Paukzettel.pdf";
const pdfName=n=>{ const c=CHAPTERS.find(x=>x.n===n);
  return `BiWi-II_${String(c.no).padStart(2,"0")}_${c.title.replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/Ä/g,"Ae").replace(/Ö/g,"Oe").replace(/Ü/g,"Ue").replace(/ß/g,"ss").replace(/[^A-Za-z0-9]+/g,"-")}.pdf`; };
const lessonHTML=x=>nb(x.html).replace(/<details class="tief">/g,'<details class="tief" open>').replace(/\{\{fig:(\w+)\}\}/g,(_,id)=>figAny(id));
function nlmText(n){
  const c=n&&CHAPTERS.find(x=>x.n===n), d=new Date(examDateTs()), z=x=>String(x).padStart(2,"0");
  return `Ich studiere Lehramt und schreibe am ${z(d.getDate())}.${z(d.getMonth()+1)}.${d.getFullYear()} die Klausur BiWi II (Psychologie, Prof. Heine): Aussagen wahr/falsch und offene Fallaufgaben. Die Vorlesung kann ich nicht besuchen. `+
    (c?`Behandle nur das Kapitel „${c.title}“. `:"")+
    `Erkläre auf Deutsch, einfach und mit Beispielen aus der Schule. Nenne Fachbegriffe und Namen genau, stelle Ähnliches gegenüber und frag mich zwischendurch ab. Wichtig ist, was als Klausuraufgabe markiert ist. Nutze nur die Quelle.`;
}
const DL_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5v10.2M7.8 10.8l4.2 4.2 4.2-4.2M5 19.2h14"/></svg>';
/* Dieselbe Liste auf der Kapitelseite und im Blatt auf der Startseite */
const exportList=n=>`<div class="tlist takeaway">
      ${PAUK[n]?`<button class="titem" id="xPauk"><span class="t">Paukzettel</span><span class="small muted">PDF, 1 Seite</span></button>`:""}
      <button class="titem" id="xPdf"><span class="t">Ausführlich</span><span class="small muted">PDF</span></button>
      <button class="titem" id="xTxt"><span class="t">Auftrag für NotebookLM</span><span class="small muted">kopieren</span></button></div><div id="xBox"></div>`;
/* n = Kapitel, 0 = alle Kapitel */
const nlmList=()=>`<div class="tlist takeaway">
      <button class="titem" id="xPaukAll"><span class="t">Alle Paukzettel</span><span class="small muted">PDF, ${Object.keys(PAUK).length} Seiten</span></button>
      <button class="titem" id="xAll"><span class="t">Alles ausführlich</span><span class="small muted">PDF</span></button>
      <button class="titem" id="xTxt"><span class="t">Auftrag für NotebookLM</span><span class="small muted">kopieren</span></button></div><div id="xBox"></div>
      <p class="small muted">Für NotebookLM: erst „Alles ausführlich“ als Quelle hochladen. Dann den Auftrag einfügen, zum Beispiel bei der Audio-Zusammenfassung unter „Anpassen“.</p>
      <p class="small muted">${esc(nlmText(0))}</p>`;
function showExportSheet(n){
  const c=CHAPTERS.find(x=>x.n===n)||{title:"Alles herunterladen"}, from=document.activeElement, el=document.createElement("div"); el.className="sheet"; el.setAttribute("role","dialog"); el.setAttribute("aria-label",n?c.title+" mitnehmen":c.title);
  el.innerHTML=`<div class="sheetin"><div class="row between"><p class="eyebrow">${n?`Kapitel ${c.no}`:"Alle Kapitel"} · mitnehmen</p><button class="btn ghost lclose">Schließen</button></div><h2>${c.title}</h2>${n?exportList(n):nlmList()}</div>`;
  const close=()=>{ el.remove(); document.removeEventListener("keydown",esc,true); if(from&&from.isConnected) from.focus({preventScroll:true}); }, esc=e=>{ if(e.key==="Escape"){ e.stopPropagation(); close(); } };
  el.onclick=e=>{ if(e.target===el||e.target.closest(".lclose")) close(); };
  document.addEventListener("keydown",esc,true); document.body.appendChild(el); bindExport(n,close); el.querySelector(".lclose").focus({preventScroll:true});
}
function bindPdf(b,name,done){
  if(!b) return; const touch=matchMedia("(pointer:coarse)").matches;
  /* Datei schon beim Öffnen des Kapitels holen: Das Teilen-Menü braucht sie sofort beim Tippen */
  let file=null; const load=()=>fetch("pdf/"+name).then(r=>{ if(!r.ok) throw 0; return r.blob(); }).then(x=>file=new File([x],name,{type:"application/pdf"}));
  load().catch(()=>{});
  b.onclick=async()=>{
    try{ if(!file) await load(); }catch(e){ toast("PDF nicht erreichbar. Bist du online?"); return; }
    if(touch&&navigator.canShare&&navigator.canShare({files:[file]})){
      try{ await navigator.share({files:[file]}); done(); return; }
      catch(e){ if(e.name==="AbortError") return; }
    }
    const a=document.createElement("a"), u=URL.createObjectURL(file); a.href=u; a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),6e4);
    done(); toast("PDF gespeichert");
  };
}
function bindExport(n,done=()=>{}){
  if(!$("#xTxt")) return;
  if(n){ bindPdf($("#xPdf"),pdfName(n),done); bindPdf($("#xPauk"),paukName(n),done); }
  else { bindPdf($("#xPaukAll"),PAUK_ALLE,()=>{}); bindPdf($("#xAll"),NLM_PDF,()=>{}); done=()=>{}; }   /* Blatt bleibt offen: erst PDF, dann Auftrag */
  $("#xTxt").onclick=()=>copyText(nlmText(n),"#xBox","Auftrag kopiert").then(ok=>{ if(ok) done(); });
}
