/* ================= Theorie eines Kapitels mitnehmen =================
   PDF: fertige Dateien in pdf/, erzeugt von tools/pdf.py nach jedem build.py (Name: pdfName). iPad und iPhone öffnen das
   Teilen-Menü (NotebookLM, Dateien, Drucken), am Laptop wird die Datei heruntergeladen.
   Text: alle Lektionen als schlichter Text, in NotebookLM als „Kopierter Text“ einfügen. */
const pdfName=n=>{ const c=CHAPTERS.find(x=>x.n===n);
  return `BiWi-II_${String(c.no).padStart(2,"0")}_${c.title.replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/Ä/g,"Ae").replace(/Ö/g,"Oe").replace(/Ü/g,"Ue").replace(/ß/g,"ss").replace(/[^A-Za-z0-9]+/g,"-")}.pdf`; };
const lessonHTML=x=>nb(x.html).replace(/\{\{fig:(\w+)\}\}/g,(_,id)=>figSVG(id,true));
function chapterText(n){
  const c=CHAPTERS.find(x=>x.n===n), out=[`Kapitel ${c.no}: ${c.title}`,`BiWi II, Psychologie im Lehramt (Heine), ${c.von}, Klausurteil ${c.teil}: ${VL[c.teil]}`,""];
  const flat=el=>el.textContent.replace(/\s+/g," ").trim();
  const BLOCK="p,div,ul,ol,table,h2,h3,h4";
  const walk=(el,lines)=>{ for(const k of el.childNodes){
    if(k.nodeType===3){ const t=k.textContent.replace(/\s+/g," ").trim(); if(t) lines.push(t); continue; }
    if(k.nodeType!==1||k.tagName.toLowerCase()==="svg") continue;
    const tag=k.tagName.toLowerCase();
    if(tag==="table"){ for(const r of k.rows) lines.push([...r.cells].map(flat).join(" | ")); }
    else if(tag==="ul"||tag==="ol") [...k.children].forEach((li,i)=>lines.push((tag==="ol"?(i+1)+". ":"- ")+flat(li)));
    else if(k.querySelector(BLOCK)) walk(k,lines);
    else { const h=k.tagName==="DIV"&&k.firstElementChild&&k.firstElementChild===k.firstChild&&k.firstElementChild.tagName==="B"&&/merk|box/.test(k.className)?flat(k.firstElementChild):"";
      const t=flat(k); if(t) lines.push(h?h+": "+t.slice(h.length).trim():t); }
  } };
  LESSONS[n].forEach((x,i)=>{ const d=document.createElement("template"); d.innerHTML=lessonHTML(x).replace(/([^\s<>])((?:<\/\w+>)*)\s*<br\s*\/?>/g,(_,z,t)=>z+(/[.:;,!?]/.test(z)?"":";")+t+" "); const L=[]; walk(d.content,L); out.push(`${c.no}.${i+1} ${x.t}`,"",...L,""); });
  return out.join("\n").trim()+"\n";
}
const DL_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5v10.2M7.8 10.8l4.2 4.2 4.2-4.2M5 19.2h14"/></svg>';
/* Dieselbe Liste auf der Kapitelseite und im Blatt auf der Startseite */
const exportList=n=>`<div class="tlist takeaway">
      ${PAUK[n]?`<button class="titem" id="xPauk"><span class="t">Paukzettel</span><span class="small muted">PDF, 1 Seite</span></button>`:""}
      <button class="titem" id="xPdf"><span class="t">Ausführlich</span><span class="small muted">PDF</span></button>
      <button class="titem" id="xTxt"><span class="t">Text für NotebookLM</span><span class="small muted">kopieren</span></button></div><div id="xBox"></div>`;
function showExportSheet(n){
  const c=CHAPTERS.find(x=>x.n===n), from=document.activeElement, el=document.createElement("div"); el.className="sheet"; el.setAttribute("role","dialog"); el.setAttribute("aria-label",c.title+" mitnehmen");
  el.innerHTML=`<div class="sheetin"><div class="row between"><p class="eyebrow">Kapitel ${c.no} · mitnehmen</p><button class="btn ghost lclose">Schließen</button></div><h2>${c.title}</h2>${exportList(n)}</div>`;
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
  if(!$("#xPdf")) return;
  bindPdf($("#xPdf"),pdfName(n),done); bindPdf($("#xPauk"),paukName(n),done);
  $("#xTxt").onclick=()=>copyText(chapterText(n),"#xBox","Text kopiert").then(ok=>{ if(ok) done(); });
}
