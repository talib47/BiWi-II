/* Zeichenfläche für den Stift, wiederverwendbar */
function drawSurface(c,strokes){
  const ctx=c.getContext("2d"); let penSeen=false, cur=null;
  const color=()=>getComputedStyle(document.documentElement).getPropertyValue("--gold").trim()||"#A87B1F";
  function size(){ const r=c.getBoundingClientRect(), dpr=window.devicePixelRatio||1; c.width=r.width*dpr; c.height=r.height*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); draw(); }
  function draw(){ const r=c.getBoundingClientRect(); ctx.clearRect(0,0,r.width,r.height); ctx.lineCap="round"; ctx.lineJoin="round"; ctx.strokeStyle=color();
    for(const s of strokes){ for(let i=1;i<s.length;i++){ ctx.lineWidth=s[i][2]; ctx.beginPath(); ctx.moveTo(s[i-1][0]*r.width,s[i-1][1]*r.height); ctx.lineTo(s[i][0]*r.width,s[i][1]*r.height); ctx.stroke(); } } }
  const pt=e=>{ const r=c.getBoundingClientRect(); const p=e.pressure&&e.pointerType==="pen"?e.pressure:.5; return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,1.2+p*2.6]; };
  c.onpointerdown=e=>{ if(e.pointerType==="pen") penSeen=true; if(penSeen&&e.pointerType==="touch") return; cur=[pt(e)]; strokes.push(cur); try{c.setPointerCapture(e.pointerId);}catch(x){} };
  c.onpointermove=e=>{ if(!cur) return; const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e]; for(const ev of evs) cur.push(pt(ev)); draw(); };
  c.onpointerup=c.onpointercancel=()=>{ cur=null; };
  size(); window.addEventListener("resize",size);
  return {undo(){ strokes.pop(); draw(); }, clear(){ strokes.length=0; draw(); }};
}

/* ================= Fortschritt ================= */
function lessonState(id){ return (state.lessons||{})[id]; }
function cardBox(id){ return (state.box||{})[id]||0; }
function chapterProgress(n){
  const L=LESSONS[n]||[], K=CARDS[n]||[], C=CALC[n]||[], G=GRAPHS[n]||[], X=kreuzOf(n), W=kurzOf(n);
  if(!L.length) return null;
  const l=L.filter(x=>lessonState(x.id)).length/L.length;
  const k=K.length? K.filter(x=>cardBox(x.id)>=3).length/K.length : 1;
  const x=X.length? X.filter(i=>(kzStat(i.id)||{}).best===4).length/X.length : 1;
  const c=C.length? C.filter(t=>lvlOf(t)===3 && (acc(t)||0)>=.6).length/C.length : 1;
  const g=G.length? G.filter(i=>(state.graphs||{})[i.id]).length/G.length : 1;
  const w=W.length? W.filter(i=>kurzScore(i.id)).length/W.length : 1;
  const parts=[[l,.25,1],[k,.2,K.length],[x,.25,X.length],[c,.15,C.length],[g,.05,G.length],[w,.1,W.length]].filter(p=>p[2]);
  const wsum=parts.reduce((s,p)=>s+p[1],0);
  return {l,k,x,c,g,w,total:Math.round(parts.reduce((s,p)=>s+p[0]*p[1],0)/wsum*100)};
}
function acc(t){ const h=state.hist[t]; return h&&h.n? h.r/h.n : null; }
/* Was ist als Nächstes dran? Theorie zuerst, dann abfragen, rechnen, zeichnen, schreiben */
function nextStep(){
  for(const ch of CHAPTERS){ const n=ch.n; if(!LESSONS[n]) continue;
    const L=LESSONS[n], li=L.findIndex(x=>!lessonState(x.id));
    if(li>=0) return {label:`Kapitel ${kapNo(n)} · Theorie`, title:L[li].t, go:()=>openLesson(n,li)};
    if((CARDS[n]||[]).some(x=>!isSeen(x.id))) return {label:`Kapitel ${kapNo(n)} · Karten`, title:"Begriffe festigen", go:()=>openCards(n)};
    if(kreuzOf(n).some(x=>!kzStat(x.id))) return {label:`Kapitel ${kapNo(n)} · Kreuzen`, title:"Kreuzaufgaben wie in der Klausur", go:()=>openKreuz(n)};
    const ct=(CALC[n]||[]).find(t=>lvlOf(t)<3);
    if(ct) return {label:`Kapitel ${kapNo(n)} · Rechnen`, title:TYPES[ct].name, go:()=>startTask(ct,false)};
    const g=(GRAPHS[n]||[]).findIndex(x=>!(state.graphs||{})[x.id]);
    if(g>=0) return {label:`Kapitel ${kapNo(n)} · Grafik`, title:GRAPHS[n][g].t, go:()=>openGraph(n,g)};
    if(kurzOf(n).some(x=>!kurzScore(x.id))) return {label:`Kapitel ${kapNo(n)} · Schreiben`, title:"Offene Klausuraufgaben", go:()=>openKurz(n)};
  }
  return {label:"Wiederholen", title:"Gemischt üben hält alles frisch", go:()=>openCards(0)};
}

/* ================= Navigation ================= */
let view="home", task=null, cur={};
const TABS=[["home","Lernpfad"],["practice","Üben"],["stats","Statistik"]];
const TAB_OF={home:"home",chapter:"home",lesson:"home",graph:"home",essay:"home",kreuz:"practice",cards:"practice",calc:"practice",task:"practice",practice:"practice",stats:"stats",exam:"practice",kurz:"practice",sym:"practice",dump:"practice",recall:"practice",who:"practice",sessdone:"home"};
function renderNav(){
  $("#nav").innerHTML=TABS.map(([k,l])=>`<button data-v="${k}"${TAB_OF[view]===k?' aria-current="page"':""}>${NAV_ICONS[k]||""}<span>${l}</span></button>`).join("");
  $("#nav").querySelectorAll("button").forEach(b=>b.onclick=()=>go(b.dataset.v));
}
function go(v){ view=v; const a=$("#app"); a.classList.remove("vin"); void a.offsetWidth; a.classList.add("vin"); render(); window.scrollTo(0,0); }
function render(){ renderNav(); ({home:renderHome,chapter:renderChapter,lesson:renderLesson,cards:renderCards,graph:renderGraph,practice:renderPractice,calc:renderCalc,task:renderTask,stats:renderStats,exam:renderExam,kurz:renderKurz,kreuz:renderKreuz,sym:renderSym,dump:renderDump,recall:renderRecall,who:renderWho,sessdone:renderHome})[view](); }
const backTo=(label,fn)=>`<button class="crumb" id="crumb">← ${label}</button>`;
function bindCrumb(fn){ const b=$("#crumb"); if(b) b.onclick=fn; }

/* ================= Lernpfad ================= */
function renderHome(){
  const nx=nextStep(), days=examDaysLeft();
  const chapRow=ch=>{ const p=chapterProgress(ch.n);
    return `<div class="chaprow"><button class="chap" data-n="${ch.n}">
      <span class="no">${ch.no}</span><span class="t">${ch.title}</span><span class="chip ${p.total>=80?"l3":p.total>0?"l2":""}">${p.total} %</span>
      <span class="d src">${ch.von} · Klausurteil ${ch.teil}</span><span class="d">${ch.teaser}</span><span class="bar"><i style="width:${p.total}%"></i></span>
    </button><button class="chapdl" data-dl="${ch.n}" aria-label="${ch.title} mitnehmen">${DL_ICON}</button></div>`; };
  const soon=CHAPTERS.filter(c=>!LESSONS[c.n]);
  $("#app").innerHTML=`
    <p class="eyebrow">Bildungswissenschaften II · Psychologie · Heine</p>
    <h1>Lernpfad</h1>
    ${countdownBlock()}
    ${uploadsBlock()}
    ${todayBlock()}
    ${leistBlock()}
    ${homeReview()}
    <div class="block">
      <p class="eyebrow">Als Nächstes · ${nx.label}</p>
      <h2>${nx.title}</h2>
      <button class="btn ghost" id="goNext">Weiter lernen</button>
    </div>
    <p class="sect"><span>Kapitel</span><button class="allnlm" data-dl="0" aria-label="Alle Kapitel herunterladen">Alle ${DL_ICON}</button></p>
    <div class="block"><div class="tlist">${CHAPTERS.filter(c=>LESSONS[c.n]).map(chapRow).join("")}</div></div>
    ${soon.length?`<details class="block upl"><summary><span class="eyebrow" style="margin:0">Kommt noch</span><span class="upl-last">${soon.length} Themen</span></summary>
      <p class="small muted">Stehen in Heines Plan aus Sitzung 1, Folien dazu gibt es noch nicht. Eine Nummer bekommen sie, sobald sie eingebaut sind.</p>
      ${[1,2,3,4].map(v=>{ const T=soon.filter(c=>c.teil===v); return T.length?`<p class="upl-sub">Klausurteil ${v}: ${VL[v]}</p><p class="small">${T.map(c=>c.title).join(" · ")}</p>`:""; }).join("")}</details>`:""}
    <div class="block">
      <h2>So ist die Klausur gebaut</h2>
      <div class="klist">
        <b>Termin</b><span>${fmtDate(examDateTs())} ${new Date(examDateTs()).getFullYear()}${days>0?`, noch ${days} Tage`:""}</span>
        <b>Uhrzeit</b><span>zwischen <b>10:00 und 18:30 Uhr</b>. Bei über 200 Anmeldungen wird in Gruppen geschrieben, deine Uhrzeit kommt etwa eine Woche vorher (HISinOne).</span>
        <b>Ort</b><span>PC Hall, am Rechner. Laut Heine bleiben die Aufgaben dieselben wie bisher, nur am Rechner statt auf Papier.</span>
        <b>Aufbau</b><span>wie WiSe 24/25: vier Teile mit je 30 Punkten, passend zu den vier Schwerpunkten</span>
      </div>
      <p class="small muted" style="margin:0 0 6px">Jeder Teil beginnt mit Kreuzaufgaben (drei Aussagen, je wahr oder falsch), dann folgt eine offene Aufgabe, die du tippst.</p>
      <p class="small muted">Muster aus 24/25: Etwa die Hälfte der Aussagen ist wahr. Oft ist nur eine von drei wahr, selten alle oder keine. Falsche Aussagen sind knapp daneben: vertauschte Begriffe (proaktiv statt retroaktiv), umgedrehte Richtung („je tiefer, desto schwieriger“) oder ein Wort wie „nur“, „jede“, „unabhängig“, „belegt“. Auswahlfragen mit „Alle/Keine der genannten“ gab es nicht.</p>
      <div class="partlist">
        <span>Teil 1</span><span>Einführung: 5 Kreuzaufgaben, offene Aufgabe (2024: Emotion nach Russell)</span><b>30&nbsp;P.</b>
        <span>Teil 2</span><span>Lehr-Lernpsychologie: 5 Kreuzaufgaben, offene Aufgabe (2024: operante Konditionierung)</span><b>30&nbsp;P.</b>
        <span>Teil 3</span><span>Diagnostik: 5 Kreuzaufgaben, offene Aufgabe (früher: Rechnen, Bezugsnormen, Skalen)</span><b>30&nbsp;P.</b>
        <span>Teil 4</span><span>Inklusion: 4 Kreuzaufgaben, Fallanalyse nach ICD-10 F81 (14 P.)</span><b>30&nbsp;P.</b>
      </div>
    </div>`;
  bindReview();
  $("#goNext").onclick=nx.go;
  $("#goSess").onclick=()=>{ if(sess) runStep(); else startSession(); };
  /* Die ganze Platte „Heute“ startet die Einheit, nicht nur der Knopf */
  const td=$(".block.today"); if(td) td.onclick=e=>{ if(e.target.closest("a,button")) return; $("#goSess").click(); };
  document.querySelectorAll(".chap").forEach(b=>b.onclick=()=>{ if(b.disabled) return; cur.ch=+b.dataset.n; go("chapter"); });
  document.querySelectorAll("[data-dl]").forEach(b=>b.onclick=()=>showExportSheet(+b.dataset.dl));
}
/* Startseite: als unklar markierte Lektionen */
function lessonRef(id){ for(const ch of CHAPTERS){ const i=(LESSONS[ch.n]||[]).findIndex(x=>x.id===id); if(i>=0) return {n:ch.n,i,t:LESSONS[ch.n][i].t,ch:ch.title}; } return null; }
function homeReview(){
  const unc=Object.keys(state.unclear||{}).map(lessonRef).filter(Boolean);
  if(!unc.length) return "";
  return `<div class="block"><h3>Nochmal anschauen</h3><p class="small muted" style="margin:0 0 4px">Als unklar markiert. Tippe in der Lektion auf „Jetzt verstanden“, wenn es sitzt.</p><div class="tlist">${unc.map(r=>`<button class="titem rv" data-n="${r.n}" data-i="${r.i}"><span class="t">${r.t}</span><span class="chip flag">unklar</span><span class="d">${r.ch}</span></button>`).join("")}</div></div>`;
}
function bindReview(){ document.querySelectorAll(".rv").forEach(b=>b.onclick=()=>openLesson(+b.dataset.n,+b.dataset.i)); }

/* ================= Kapitel ================= */
function renderChapter(){
  const n=cur.ch, ch=CHAPTERS.find(c=>c.n===n), p=chapterProgress(n);
  const L=LESSONS[n]||[], K=CARDS[n]||[], C=CALC[n]||[], G=GRAPHS[n]||[], X=kreuzOf(n), W=kurzOf(n);
  const nl=L.filter(x=>lessonState(x.id)).length;
  const nc=C.filter(t=>lvlOf(t)===3).length, ng=G.filter(x=>(state.graphs||{})[x.id]).length;
  const nx=X.filter(x=>(kzStat(x.id)||{}).best===4).length, nw=W.filter(x=>kurzScore(x.id)).length;
  $("#app").innerHTML=`${backTo("Lernpfad")}
    <p class="eyebrow">Kapitel ${kapNo(n)} · Klausurteil ${ch.teil} · ${p.total} % geschafft</p>
    <h1>${ch.title}</h1>
    <div class="block"><div class="modes">
      <button class="mode" id="mL"><span class="t">Theorie</span><span class="n">${nl}/${L.length}</span><span class="d">Kurz lesen, zwei Fragen beantworten.</span></button>
      ${K.length?`<button class="mode" id="mK"><span class="t">Karten</span><span class="n">${dueCards(n).length} fällig · ${K.filter(x=>!isSeen(x.id)).length} neu</span><span class="d">Begriffe aus dem Kopf abrufen.</span></button>`:""}
      ${X.length?`<button class="mode" id="mX"><span class="t">Kreuzen</span><span class="n">${nx}/${X.length} fehlerfrei</span><span class="d">Drei Aussagen, wahr oder falsch, wie in der Klausur.</span></button>`:""}
      ${SYMBOL_GROUPS.some(g=>g.kap===n)?`<button class="mode" id="mS"><span class="t">Zeichen</span><span class="n">${SYMBOL_GROUPS.filter(g=>g.kap===n).reduce((k,g)=>k+g.items.length,0)} Zeichen</span><span class="d">z, σ, PR sicher kennen, mit Lexikon.</span></button>`:""}
      ${Object.values(WHO_SETS).some(S=>S.kap===n)?`<button class="mode" id="mZ"><span class="t">Zuordnen</span><span class="n">${WHO.filter(x=>WHO_SETS[x.set].kap===n).length} Beispiele</span><span class="d">Beispiel lesen, Begriff erkennen.</span></button>`:""}
      ${DREH.some(d=>d.ch===n)?`<button class="mode" id="mD"><span class="t">Verdreht?</span><span class="n">${drehSafe(n)}/${DREH.filter(d=>d.ch===n).length} sicher</span><span class="d">Vertauschte Begriffe erkennen.</span></button>`:""}
      ${C.length?`<button class="mode" id="mC"><span class="t">Rechnen</span><span class="n">${nc}/${C.length} frei</span><span class="d">Vorgerechnet, geführt, dann frei.</span></button>`:""}
      ${G.length?`<button class="mode" id="mG"><span class="t">Grafiken</span><span class="n">${ng}/${G.length}</span><span class="d">Beschriften, dann vergleichen.</span></button>`:""}
      ${W.length?`<button class="mode" id="mW"><span class="t">Schreiben</span><span class="n">${nw}/${W.length}</span><span class="d">Offene Aufgaben mit sofortiger Bewertung.</span></button>`:""}
    </div></div>
    ${L.length?`<div class="block"><h3>Theorie mitnehmen</h3>${exportList(n)}</div>`:""}
    <div class="block"><h3>Lektionen</h3><div class="tlist">${L.map((x,i)=>{ const s=lessonState(x.id);
      return `<button class="titem" data-i="${i}"><span class="t">${i+1}. ${x.t}</span>${state.unclear[x.id]?`<span class="chip flag">unklar</span>`:`<span class="chip ${s?(s.ok?"l3":"l2"):""}">${s?(s.ok?"sicher":"gelesen"):"offen"}</span>`}</button>`;}).join("")}</div></div>`;
  bindCrumb(()=>go("home"));
  $("#mL").onclick=()=>openLesson(n,Math.max(0,L.findIndex(x=>!lessonState(x.id))));
  bindExport(n);
  if($("#mK")) $("#mK").onclick=()=>openCards(n);
  if($("#mC")) $("#mC").onclick=()=>{ cur.calcCh=n; go("calc"); };
  if($("#mG")) $("#mG").onclick=()=>openGraph(n,Math.max(0,G.findIndex(x=>!(state.graphs||{})[x.id])));
  if($("#mX")) $("#mX").onclick=()=>openKreuz(n);
  if($("#mS")) $("#mS").onclick=()=>go("sym");
  if($("#mZ")) $("#mZ").onclick=()=>openWho(8,n);
  if($("#mD")) $("#mD").onclick=()=>openDreh(drehList(n)[0].d.id,n);
  if($("#mW")) $("#mW").onclick=()=>openKurz(n);
  document.querySelectorAll(".titem[data-i]").forEach(b=>b.onclick=()=>openLesson(n,+b.dataset.i));
}

/* ================= Lektion ================= */
function openLesson(n,i){ cur.ch=n; cur.li=i; cur.ans={}; cur.shown={}; go("lesson"); }
/* Lektüre und Ergänzung zugeklappt (31.12.): Das Auge trifft zuerst nur den Kern. Fragt „Kurz prüfen“ nach etwas aus dem Kasten,
   bleibt er offen, damit keine Frage etwas Ungelesenes verlangt. */
function foldBoxes(root,x){
  const low=t=>t.toLowerCase(), words=t=>new Set(low(t).match(/[a-zäöüß]{7,}/g)||[]);
  const kern=root.cloneNode(true); kern.querySelectorAll(".litbox,.ergbox").forEach(b=>b.remove()); const kt=low(kern.textContent);
  root.querySelectorAll(".litbox,.ergbox").forEach(b=>{
    /* ein Beispiel hilft sofort: grün und offen statt zugeklappt */
    const h0=b.querySelector(":scope>b:first-child"); if(h0&&/^((Lektüre|Ergänzung)[:,]? )?Beispiel/.test(h0.textContent.trim())&&b.textContent.length<620){ h0.textContent=h0.textContent.trim().replace(/^(Lektüre|Ergänzung)[:,]? /,""); b.className="merk bspk"; return; }
    const lit=b.classList.contains("litbox"), h=b.querySelector(":scope>b:first-child"), art=lit?"Lektüre":"Ergänzung";
    let t=h?h.textContent.trim():""; if(h) h.remove(); const et=b.querySelector(":scope>p:first-child>.erg:first-child,:scope>p:first-child>.lit:first-child"); if(et) et.remove(); t=t.replace(/^(Lektüre|Ergänzung|Empfehlung)( zu(r|m|n)?( den)? )?[:,]?\s*/,m=>/ zu/.test(m)?"Zu "+m.replace(/^.* zu(r|m|n)?/,(q,r)=>r?"zu"+r:"").replace(/^zu/,"").trim()+" ":""); t=t.trim()||(lit?"Aus der Lektüre":"Gut zu wissen"); t=t[0].toUpperCase()+t.slice(1);
    const bt=low(b.textContent), offen=!!x&&x.check.some(c=>[...words(c.o[c.a]+" "+c.q)].filter(w=>bt.includes(w.slice(0,9))&&!kt.includes(w.slice(0,9))).length>=2);
    const d=document.createElement("details"); d.className="tief"; d.open=offen; const s=document.createElement("summary"), i=document.createElement("div");
    s.innerHTML=`<span class="tt"></span><span class="ta">${art}</span>`; s.querySelector(".tt").textContent=t; i.append(...b.childNodes); d.append(s,i); b.replaceWith(d); }); }
function enhanceLesson(root,x){
  foldBoxes(root,x);
  root.querySelectorAll(".merk").forEach(m=>{ const b=m.querySelector(":scope>b:first-child"), t=b?b.textContent.trim():""; if(/^Beispiel/.test(t)) m.classList.add("bspk"); else if(/^(Das bleibt hängen|Kernsatz|Merksatz|Kurz gesagt)$/.test(t)) m.classList.add("kern"); });
  /* Tabelle mit Zwischenüberschriften über die ganze Breite: je Abschnitt eine Liste */
  root.querySelectorAll("table.kvq").forEach(t=>{ const R=[...t.rows]; if(!R.length||!R.some(r=>r.cells.length===1)||!R.every(r=>r.cells.length<=2)) return;
    const w=document.createElement("div"); w.className="abschn"; let d=null;
    R.forEach(r=>{ if(r.cells.length===1){ const p=document.createElement("p"); p.className="dh"; p.innerHTML=r.cells[0].innerHTML; w.append(p); d=null; return; }
      if(!d){ d=document.createElement("div"); d.className="dlist"; w.append(d); } const b=document.createElement("b"), s=document.createElement("span"); b.innerHTML=r.cells[0].innerHTML; s.innerHTML=r.cells[1].innerHTML; d.append(b,s); });
    t.replaceWith(w); });
  root.querySelectorAll("table.kvq").forEach(t=>{
    const rows=[...t.rows]; if(!rows.length) return;
    const head=rows[0].querySelectorAll("th").length===rows[0].cells.length && rows[0].cells.length>1;
    if(!head && rows.every(r=>r.cells.length===2)){
      const d=document.createElement("div"); d.className="dlist";
      rows.forEach(r=>{ const b=document.createElement("b"), s=document.createElement("span"); b.innerHTML=r.cells[0].innerHTML; s.innerHTML=r.cells[1].innerHTML; d.append(b,s); });
      t.replaceWith(d); return;
    }
    if(head){
      const H=[...rows[0].cells].map(c=>c.textContent.trim());
      const body=rows.slice(1); if(!body.length) return;
      const tight=rows.every(r=>[...r.cells].every(c=>c.textContent.trim().length<=18))||H.length===2&&body.every(r=>r.cells[0].textContent.trim().length<=22);
      const tb=document.createElement("table"); tb.className="cmp"+(tight?" tight":"");
      tb.innerHTML=`<thead><tr>${H.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${body.map(r=>{
        if(r.cells.length===1||r.cells[0].colSpan>1) return `<tr><th scope="row" colspan="${H.length}">${r.cells[0].innerHTML}</th></tr>`;
        const c=[...r.cells]; return `<tr><th scope="row"${H[0]?` data-l="${esc(H[0])}"`:""}>${c[0].innerHTML}</th>${c.slice(1).map((x,j)=>`<td data-l="${esc(H[j+1]||"")}"><span>${x.innerHTML}</span></td>`).join("")}</tr>`; }).join("")}</tbody>`;
      t.replaceWith(tb);
    }
  });
}
function renderLesson(){
  const n=cur.ch, L=LESSONS[n], x=L[cur.li];
  const html=nb(x.html).replace(/\{\{fig:(\w+)\}\}/g,(_,id)=>figAny(id));
  const allAns=x.check.every((_,j)=>cur.ans[j]!==undefined);
  const inSess=sess&&sess.steps[sess.i]&&sess.steps[sess.i].k==="lesson";
  $("#app").innerHTML=`${backTo("Kapitel "+kapNo(n))}
    <p class="eyebrow">Kapitel ${kapNo(n)} · Lektion ${cur.li+1} von ${L.length}</p>
    <article class="block lesson"><h1>${x.t}</h1>${html}</article>
    <div class="block"><h3>Kurz prüfen</h3>${x.check.map((c,j)=>qBlock(c,j,cur.ans[j],cur.shown[j],j===0)).join("")}</div>
    ${unclearBox(x)}
    <div class="lnav">
      ${cur.li>0?`<button class="btn ghost" id="prev">← Vorherige</button>`:"<span></span>"}
      ${allAns&&inSess?`<span class="row">${cur.li<L.length-1?`<button class="btn ghost" id="next">Noch eine Lektion</button>`:""}${sessBtn()}</span>`:allAns?(cur.li<L.length-1?`<button class="btn" id="next">Nächste Lektion →</button>`:`<button class="btn" id="fin">Kapitel-Übersicht</button>`):`<span class="small muted">Beantworte die Fragen, dann geht es weiter.</span>`}
    </div>`;
  enhanceLesson($("article.lesson"),x);
  bindCrumb(()=>go("chapter"));
  const keep=f=>{ const y=window.scrollY; f(); renderLesson(); window.scrollTo(0,y); };
  document.querySelectorAll("[data-show]").forEach(b=>b.onclick=()=>keep(()=>{ cur.shown[+b.dataset.show]=true; }));
  document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{
    const j=+b.dataset.q, k=+b.dataset.k; if(cur.ans[j]!==undefined) return; cur.ans[j]=k; qGrade(qid(x.id,j),k===x.check[j].a);
    if(x.check.every((_,q)=>cur.ans[q]!==undefined)){ state.lessons=state.lessons||{}; const ok=x.check.every((c,q)=>cur.ans[q]===c.a);
      state.lessons[x.id]={ok, t:Date.now()}; logDay(); save(); }
    keep(()=>{});
  });
  bindUnclear(x);
  if($("#prev")) $("#prev").onclick=()=>openLesson(n,cur.li-1);
  if($("#next")) $("#next").onclick=()=>openLesson(n,cur.li+1);
  if($("#fin")) $("#fin").onclick=()=>go("chapter");
}
/* „Verstehe ich nicht“: Lektion vormerken und eine Bitte um einfachere Erklärung für Claude kopieren */
function unclearBox(x){
  return `<div class="block unc">${state.unclear[x.id]
    ?`<span class="small" style="flex:1;min-width:12rem"><b>Als unklar markiert.</b> Den Prompt kannst du in Claude einfügen.</span><button class="btn ghost small" id="ucCl">Prompt nochmal kopieren</button><button class="btn small" id="ucOn">Jetzt verstanden</button>`
    :`<button class="qlink" id="ucOn">Verstehe ich nicht, Frage für Claude kopieren</button>`}<div id="ucCopy" style="width:100%"></div></div>`;
}
function bindUnclear(x){
  const plain=x.html.replace(/\{\{fig:\w+\}\}/g,"").replace(/<br>/g,"\n").replace(/<\/(p|li|tr|div)>/g,"\n").replace(/<[^>]+>/g," ").replace(/[ \t]+/g," ").replace(/\n\s+/g,"\n").trim();
  const ask=()=>copyForClaude(`Ich lerne für die Modulklausur Bildungswissenschaften II (UDE, Prof. Heine, Pädagogische Psychologie). Diese Lektion verstehe ich noch nicht richtig. Erkläre sie mir bitte einfacher: kurze Sätze, Fachbegriffe kurz erklärt, mit einem Beispiel aus der Schule. Bleib bei den Begriffen und Formeln aus Heines Folien. Stell mir danach zwei Kontrollfragen, die Lösungen bitte erst, wenn ich geantwortet habe.\n\nKapitel: ${CHAPTERS.find(c=>c.n===cur.ch).title}\nLektion „${x.t}“:\n${plain}`,"#ucCopy");
  $("#ucOn").onclick=()=>{ if(state.unclear[x.id]) delete state.unclear[x.id]; else { state.unclear[x.id]=Date.now(); ask(); } save(); const y=window.scrollY; renderLesson(); window.scrollTo(0,y); };
  if($("#ucCl")) $("#ucCl").onclick=ask;
}
function logDay(){ const k=today(); state.days[k]=(state.days[k]||0)+1; }

/* ================= Karten (Karteikasten, Fächer 0–5) ================= */
function toRich(c){
  const all=String(c.b).split("\n").map(s=>s.trim()).filter(Boolean), exs=all.filter(l=>EXRE.test(l)), lines=all.filter(l=>!EXRE.test(l));
  if(exs.length) return [toRich({f:c.f,b:lines.join("\n")})].concat(exs).join("\n");
  if(lines.length===1) return lines[0];
  const vs=c.f.split(/\s+vs\.\s+/), kv=/^([^:]{1,38}):\s+(.+)$/;
  if(vs.length===2 && lines.every(l=>kv.test(l)&&l.match(kv)[2].includes(" / ")))
    return ["| | "+vs.map(x=>x.replace(/[?:]$/,"").replace(/\s*\([^()]*\)$/,"")).join(" | ")].concat(lines.map(l=>{ const m=l.match(kv), p=m[2].split(" / "); return `| ${m[1]} | ${p[0]} | ${p.slice(1).join(" / ")}`; })).join("\n");
  return lines.map(l=>EXRE.test(l)||/^[$|]/.test(l)||/^\d+[.)] /.test(l)||/^[-•] /.test(l)||/^([^:=⇒]{1,42}): (.+)$/.test(l)&&!/[.!?]$/.test(l.split(":")[0])&&!/,\s/.test(l.split(":")[0])?l:"- "+l).join("\n");
}
/* Beispiele heben sich von Aufzählungen ab: eigener Absatz mit Etikett, damit „drei Merkmale + Beispiel“ nicht wie vier Merkmale wirkt */
const EXRE=/^(Beispiele?|Bsp\.|z\. ?B\.|Merke)(\s+[^:]{1,24})?:?\s+/i;
function exHTML(l){ const m=l.match(EXRE), lab=(m[1]+(m[2]||"")).replace(/^Bsp\.$/i,"Beispiel").replace(/^z\. ?B\.$/i,"Beispiel"); return `<div class="cb-ex${m[1]==="Merke"?" mk":""}"><span class="exl">${inl(lab)}</span><span>${inl(l.slice(m[0].length))}</span></div>`; }
/* Kartenrückseite (31.12.): ein Satz ist eine Definition und steht groß, zwei Begriffe stehen nebeneinander, Listen bleiben Listen,
   ein Bild ersetzt die Liste, die es zeigt. Darunter höchstens ein Beispiel (grün). */
function cardBack(c){ const up=s=>s.replace(/^(\**)([a-zäöü])/,(m,a,b)=>a+b.toUpperCase()), punkt=s=>/[.!?“]$/.test(s)?s:s+".";
  /* Zeichen: Bedeutung als Definition, Formel, ein Beispiel, darunter leise Verwendung und Verwechslung */
  if(c.rt){ const Z=String(c.b).split("\n"), g=k=>{ const l=Z.find(z=>z.startsWith(k+": ")); return l?l.slice(k.length+2):""; }, eq=Z.filter(z=>z.startsWith("$ ")).map(z=>`<div class="eq">${fx(z.slice(2))}</div>`).join(""), nv=(k,t)=>t?`<p class="nv"><b>${k}</b> ${inl(t)}</p>`:"";
    return `${g("Bedeutung")?`<p class="def">${inl(punkt(up(g("Bedeutung"))))}</p>`:""}${eq}${g("Beispiel")?exHTML("Beispiel: "+g("Beispiel")):""}${nv("Achtung",g("Achtung"))}${nv("Wofür",g("Wofür"))}${nv("Kommt vor",g("Kommt vor"))}`; }
  /* Eine Aussage ist eine Definition, auch wenn ein Doppelpunkt darin steht */
  const L=String(c.b||"").split("\n").map(s=>s.trim()).filter(Boolean), ex=L.filter(l=>EXRE.test(l)), S=L.filter(l=>!EXRE.test(l));
  if(!c.rich&&S.length===1&&!/^[-•|$]|^\d+[.)] /.test(S[0])&&!(typeof CARD_FIG!=="undefined"&&CARD_FIG[c.id])) return `<p class="def">${inl(S[0])}</p>${ex.map(exHTML).join("")}`;
  const d=document.createElement("div"); d.innerHTML=richText(c.rich||toRich(c)); const id=typeof CARD_FIG!=="undefined"&&CARD_FIG[c.id];
  if(id){ [...d.children].forEach(x=>{ if(!x.matches(".cb-ex,p")) x.remove(); }); d.insertAdjacentHTML("afterbegin",fig(id,true)); }
  const K=[...d.children].filter(x=>!x.matches(".cb-ex,.fg"));
  if(K.length===1&&K[0].tagName==="P") K[0].className="def";
  else if(K[0]&&K[0].tagName==="P") K[0].classList.add("def");
  d.querySelectorAll(".dlist").forEach(l=>{ const E=[...l.children], len=t=>Math.max(...E.filter(e=>(e.tagName==="B")===t).map(e=>e.textContent.length)); if(len(true)>20&&len(false)<46) l.classList.add("weit"); if(l.children.length!==4) return; const [a,b,x,y]=l.children; const p=document.createElement("div"); p.className="paar"; [[a,b],[x,y]].forEach(z=>{ const t=document.createElement("div"); t.append(...z); p.append(t); }); l.replaceWith(p); });
  return d.innerHTML; }
const cardBackHTML=cardBack;
function allCards(n){ return n? (CARDS[n]||[]) : Object.values(CARDS).flat(); }
/* Wiederholung mit Fälligkeitsdatum (wie Anki): sicherer gewusst = längerer Abstand */
const INTERVAL=[0,0,1,3,7,16];   // Tage bis zur nächsten Abfrage je Fach; Fach 5 erneut gewusst: 35 Tage
const dayStart=(t=Date.now())=>{ const d=new Date(t); d.setHours(0,0,0,0); return d.getTime(); };
const isSeen=id=>!!(state.box||{})[id];
const isDue=id=>isSeen(id) && ((state.due||{})[id]||0)<=Date.now();
/* Roter Faden (26.12.): Alles Gemischte (Tageseinheit, Üben) nimmt nur begonnene Kapitel. Begonnen heißt: mindestens eine
   Lektion gelesen oder drei Karten gesehen; das erste Kapitel gilt immer. Einzelne früher gesehene Karten öffnen kein Kapitel. */
/* voll=true (Übungsaufgaben): nur Kapitel ohne offene Lektion, damit nichts abgefragt wird, was noch nicht erklärt ist. Wer ein Kapitel nur
   über die Karten begonnen hat (keine Lektion gelesen), bekommt alles daraus. */
const kapHalb=n=>{ const L=LESSONS[n]||[], g=L.filter(x=>lessonState(x.id)).length; return g>0&&g<L.length; };
/* Karten, deren Antwort mehr voraussetzt als die Lektion, zu der sie gehören: Karte → Index der Lektion */
const CARD_NACH={"c9-18":3,"c9-20":3};
const isRead=c=>{ const r=lessonFor(c), ch=cardChapter(c.id), i=CARD_NACH[c.id]; return i!=null&&ch? !!lessonState(LESSONS[ch.n][i].id) : !r||!!lessonState(LESSONS[r.n][r.i].id); };
/* Neue Karten eines Kapitels: ist es halb gelesen, nur die zu gelesenen Lektionen */
const freshCards=n=>{ const F=allCards(n).filter(x=>!isSeen(x.id)); return kapHalb(n)?F.filter(isRead):F; };
function kapSet(voll){ return new Set([...kapSet0()].filter(n=>!voll||!kapHalb(n))); }
function kapSet0(){ return new Set(CHAPTERS.filter((ch,i)=>LESSONS[ch.n]&&(i===0||LESSONS[ch.n].some(x=>lessonState(x.id))||(CARDS[ch.n]||[]).filter(x=>isSeen(x.id)).length>=3)).map(ch=>ch.n)); }
const kapPos=n=>{ const i=CHAPTERS.findIndex(c=>c.n===n); return i<0?99:i; };
function dueCards(n){ const S=n?null:kapSet(); return allCards(n).filter(x=>isDue(x.id)&&(!S||!cardChapter(x.id)||S.has(cardChapter(x.id).n))).sort((a,b)=>((state.due||{})[a.id]||0)-((state.due||{})[b.id]||0)); }
function openCards(n,free,deck){ cur.cardCh=n; cur.free=!!free; cur.deck=deck?deck.slice():(free?buildDeck(n):buildDueDeck(n)); cur.ci=0; cur.flip=false; cur.right=0; cur.unsure=0; cur.typed=""; cur.tyOpen=false; cur.hist=[]; cur.requeued={}; cur.n0=cur.deck.length;
  cur.intro={}; cur.introDone={}; if(!cur.free) cur.deck.forEach(c=>{ if(!isSeen(c.id)) cur.intro[c.id]=true; }); go("cards"); }
const deckLabel=n=>DECK_NAME[n]?"Zeichen":n?"Kapitel "+kapNo(n):"Üben";
const deckBack=n=>DECK_NAME[n]?go("sym"):n?go("chapter"):go("practice");
let CARD_CH=null;
function cardChapter(id){ if(!CARD_CH){ CARD_CH={}; CHAPTERS.forEach(ch=>(CARDS[ch.n]||[]).forEach(c=>CARD_CH[c.id]=ch)); } return CARD_CH[id]; }
function buildDueDeck(n){
  const due=dueCards(n), fr=n?freshCards(n):[], fresh=n&&!fr.length&&!due.length? allCards(n).filter(x=>!isSeen(x.id)) : fr;
  return due.concat(fresh).slice(0,Math.max(10,Math.min(due.length,30)));
}
function buildDeck(n){
  const pool=allCards(n).slice(), deck=[];
  while(deck.length<Math.min(10,pool.length)){
    const w=pool.map(x=>[6,5,4,3,2,1][cardBox(x.id)]); let r=Math.random()*w.reduce((a,b)=>a+b,0), i=0;
    for(;i<pool.length;i++){ r-=w[i]; if(r<=0) break; } deck.push(pool.splice(Math.min(i,pool.length-1),1)[0]);
  }
  return deck;
}
/* Nicht sichere Karten kommen am Ende der Runde wieder, aber gedeckelt (03.12.): je Karte höchstens zweimal und
   insgesamt höchstens halb so viele Wiederholungen, wie die Runde Karten hatte. Sonst wuchs „1 von 12“ auf 54, und die
   übrigen Schritte der Tageseinheit kamen zu kurz. Was nicht sitzt, ist morgen ohnehin wieder fällig. */
const RQ_PER_CARD=2;
/* Lernen im Spiel (03.12.): Eine neue Karte zeigt sich zuerst zum Kennenlernen. Frage lesen, kurz raten, umdrehen,
   Antwort lesen, weiterwischen, ohne Bewertung (Raten vor dem Lernen hilft beim Behalten, auch wenn es falsch war).
   Am Ende der Runde kommt sie als echte Abfrage wieder. Die Lektion bleibt als „Mehr dazu“ auf der Rückseite. */
const isIntro=c=>!cur.free && cur.intro && cur.intro[c.id] && !(cur.introDone||{})[c.id];
function lessonFor(c){ const ch=cardChapter(c.id), L=ch&&LESSONS[ch.n]; if(!L||!L.length) return null;
  const words=[...new Set((c.f+" "+c.b).toLowerCase().replace(/<[^>]+>/g," ").match(/[a-zäöüß]{6,}/g)||[])];
  let best=null, bs=1; L.forEach((x,i)=>{ const t=(x.t+" "+x.html).toLowerCase(); const sc=words.filter(w=>t.includes(w)).length; if(sc>bs){ bs=sc; best={n:ch.n,i}; } });
  return best; }
function showLessonSheet(ref){ const x=LESSONS[ref.n][ref.i]; const el=document.createElement("div"); el.className="sheet"; el.setAttribute("role","dialog"); el.setAttribute("aria-label",x.t);
  el.innerHTML=`<div class="sheetin lsheet"><div class="row between"><p class="eyebrow">Kapitel ${kapNo(ref.n)} · aus der Lektion</p><button class="btn ghost lclose" aria-label="Schließen">Schließen</button></div><article class="lesson"><h2>${x.t}</h2>${nb(x.html).replace(/\{\{fig:(\w+)\}\}/g,(_,id)=>figAny(id))}</article></div>`;
  const close=()=>{ el.remove(); document.removeEventListener("keydown",esc,true); }; const esc=e=>{ if(e.key==="Escape"){ e.stopPropagation(); close(); } };
  el.onclick=e=>{ if(e.target===el||e.target.closest(".lclose")) close(); }; el.onpointerdown=e=>e.stopPropagation();
  enhanceLesson(el.querySelector("article.lesson"),x); document.addEventListener("keydown",esc,true); document.body.appendChild(el); el.querySelector(".lclose").focus(); }
function canRequeue(id){ const n0=cur.n0||cur.deck.length, used=Object.values(cur.requeued||{}).reduce((a,b)=>a+b,0);
  return (cur.requeued[id]||0)<RQ_PER_CARD && used<Math.ceil(n0/2); }
/* Zähler: erst „Karte x von n“ der ursprünglichen Runde, danach „Nochmal x von y“ für die Wiederholungen */
function cardCount(){ const n0=cur.n0||cur.deck.length, D=cur.deck;
  const c=D[cur.ci], ask=c&&!isSeen(c.id)&&(cur.introDone||{})[c.id];
  return cur.ci<n0? {lab:"Karte", i:cur.ci, n:n0} : {lab:ask?"Abfrage":"Nochmal", i:cur.ci-n0, n:D.length-n0}; }
/* Lernstand einer Karte oder Frage als fünf kleine Punkte statt „Stufe x von 5“: gefüllt = wie gut sie sitzt */
const lvlDots=b=>`<span class="lvl" role="img" aria-label="Sitzt ${b} von 5" title="Sitzt ${b} von 5">${[1,2,3,4,5].map(k=>`<i class="${k<=b?"on":""}"></i>`).join("")}</span>`;
/* Klausurhinweis, Fundstelle (Folie, Seite, Empfehlung) oder Jahr, das sonst nicht auf der Karte steht: leise unten auf der Rückseite; die übrigen Kontextzeilen stehen nicht mehr auf der Karte */
const cardQuelle=c=>{ const t=c.erg?(CARD_CTX[c.id]||"").replace(/^Ergänzung( · )?/,""):CARD_CTX[c.id]||""; const jahr=(t.match(/\d{4}/g)||[]).some(j=>!(c.f+c.b).includes(j)); return jahr||/Klausur|Fragenkatalog|Empfehlung|Ergänzung|Folien? \d|(^|· )S\. \d/.test(t)?`<p class="quelle">${inl(t)}</p>`:""; };
function renderCards(){
  const D=cur.deck, n=cur.cardCh;
  if(cur.ci>=D.length){
    const left=dueCards(n).length+(n?allCards(n).filter(x=>!isSeen(x.id)).length:0);
    const nextDue=allCards(n).filter(x=>isSeen(x.id)&&!isDue(x.id)).map(x=>(state.due||{})[x.id]).sort((a,b)=>a-b)[0];
    const when=nextDue? Math.round((dayStart(nextDue)-dayStart())/864e5) : null;
    $("#app").innerHTML=`${backTo(deckLabel(n))}<h1>${D.length?(left?"Runde geschafft":"Für heute erledigt"):"Nichts fällig"}</h1>
      <div class="block">${D.length?`<p>${cur.right} sicher, ${cur.unsure||0} nicht sicher.</p>`:""}
      <p class="small muted">${left?`Noch ${left} Karten fällig oder neu.`:`Alle Karten${n?" dieses Stapels":""} sind auf dem Stand. ${when!=null?`Die nächsten werden ${when<=0?"heute":when===1?"morgen":"in "+when+" Tagen"} fällig.`:""}`}</p>
      <div class="row">${sess?sessBtn():`${left?`<button class="btn" id="again">Weiter</button>`:""}<button class="btn ghost" id="free">Freiwillig weiterüben</button><button class="btn ghost" id="out">Fertig</button>`}</div></div>`;
    bindCrumb(()=>deckBack(n)); if($("#again")) $("#again").onclick=()=>openCards(n); if($("#free")) $("#free").onclick=()=>openCards(n,true); if($("#out")) $("#out").onclick=()=>deckBack(n); return;
  }
  const c=D[cur.ci], b=cardBox(c.id), ch=cardChapter(c.id), sym=/^[sr]-/.test(c.id);
  const wo=!n&&ch?`Kapitel ${kapNo(ch.n)}`:"";
  const esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
  $("#app").innerHTML=`
    <div class="row between ctop"><p class="eyebrow" style="margin:0">${(k=>[`${k.lab} ${k.i+1} von ${k.n}`,wo].filter(Boolean).join(" · "))(cardCount())}${cur.free?" · freiwillig":isIntro(c)?` <span class="lvnew">neu · kennenlernen</span>`:isSeen(c.id)?lvlDots(b):(cur.introDone||{})[c.id]?"":` <span class="lvnew">neu</span>`}</p><span class="crt">${cur.hist.length?`<button class="cundo" id="cprev" aria-label="Eine Karte zurück" title="Eine Karte zurück"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg><span>Zurück</span></button>`:""}</span></div>
    <div class="swipewrap">
    <div class="block card${cur.enter?" enter":""}" id="theCard" style="margin-top:8px" role="button" tabindex="0" aria-label="Karte umdrehen"><i class="tint" aria-hidden="true"></i>
      <div class="front${sym&&c.id.startsWith("s-")?" symf":""}">${inl(c.f)}${c.erg?` <span class="erg">Ergänzung</span>`:""}</div>
      ${cur.flip?`${cur.typed.trim()?`<div class="typed"><span class="small muted">Deine Antwort</span><p>${esc(cur.typed)}</p></div>`:""}<div class="back cb">${cardBackHTML(c)}</div>${cardInfoHTML(c.id)}${cardQuelle(c)}${isIntro(c)&&lessonFor(c)?`<button class="more" id="cmore">Mehr dazu in der Lektion</button>`:""}`:""}</div></div>
    ${cur.flip&&isIntro(c)?`<div class="grade one"><button class="btn" id="yes">Weiter<span class="arr"> →</span></button></div>`:cur.flip?`<div class="grade"><button class="btn ghost" id="mid"><span class="arr">← </span>Nicht sicher</button><button class="btn" id="yes">Sicher<span class="arr"> →</span></button></div>`
      :`${cur.tyOpen||cur.typed?`<textarea id="cty" class="cty" rows="1" placeholder="Deine Antwort …" aria-label="Antwort tippen">${esc(cur.typed)}</textarea>`:""}
      <div class="row fliprow"><button class="btn" id="flip" style="flex:1">Antwort zeigen</button></div>`}`;
  bindCrumb(()=>deckBack(n));
  if($("#tyO")) $("#tyO").onclick=()=>{ cur.tyOpen=true; renderCards(); $("#cty").focus(); };
  const ta=$("#cty"); if(ta){ const fit=()=>{ ta.style.height="auto"; ta.style.height=ta.scrollHeight+"px"; }; fit(); ta.oninput=()=>{ cur.typed=ta.value; fit(); }; }
  if($("#flip")) $("#flip").onclick=()=>{ cur.flip=true; renderCards(); };
  if($("#cmore")) $("#cmore").onclick=e=>{ e.stopPropagation(); const r=lessonFor(c); if(r) showLessonSheet(r); };
  const cd=$("#theCard"); let moved=false; cur.drag=null;
  cd.onclick=e=>{ if(e.target.closest("a")||moved) return; cur.flip=!cur.flip; renderCards(); };
  cd.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); cd.click(); } };
  /* Wischen wie bei Dating-Apps, erst nach dem Aufdecken: rechts sicher, links nicht sicher.
     Die Karte folgt dem Finger, eine leichte Tönung zeigt die Richtung an. */
  /* Zugedeckt: Wischen bewertet noch nicht. Die Karte schüttelt kurz den Kopf (rot), auf Android vibriert es dazu. */
  if(!cur.flip){ let fx=null,fy=0,shook=false;
    cd.onpointerdown=e=>{ fx=e.clientX; fy=e.clientY; shook=false; };
    cd.onpointermove=e=>{ if(fx===null||shook) return; const d=e.clientX-fx; if(Math.abs(d)>28&&Math.abs(d)>1.4*Math.abs(e.clientY-fy)){ shook=true; buzz(); } };
    cd.onpointerup=cd.onpointercancel=()=>{ if(shook) window.__noClick=Date.now(); fx=null; };
  }
  if(cur.flip){ const tint=cd.querySelector(".tint");
    let x0=null, y0=0, dx=0, raf=0, w=360, dir=0, hist=[], done=false;
    /* Pro Bild nur transform und opacity ändern (läuft auf dem Grafikchip). Die Tönung erreicht schon bei einem Fünftel
       der Kartenbreite volle Stärke. */
    const paint=()=>{ raf=0; const k=Math.min(1,Math.abs(dx)/(w*.2)), d=dx>0?1:-1;
      if(d!==dir){ dir=d; tint.className="tint "+(d>0?"ok":"no"); }
      cd.style.transform=`translate3d(${dx}px,0,0) rotate(${dx/40}deg)`; tint.style.opacity=isIntro(c)?0:k; };
    const track=x=>{ const t=performance.now(); hist.push([t,x]); while(hist.length>2&&t-hist[0][0]>90) hist.shift(); };
    const speed=()=>{ if(hist.length<2) return 0; const [t1,x1]=hist[0],[t2,x2]=hist[hist.length-1]; return t2>t1?(x2-x1)/(t2-t1):0; };  /* px pro ms */
    const begin=()=>{ dx=0; hist=[]; w=cd.offsetWidth||360; cd.style.transition="none"; tint.style.transition="none"; cd.classList.add("drag"); };
    const release=()=>{ if(raf){ cancelAnimationFrame(raf); raf=0; paint(); }
      const v=speed(), lim=Math.min(90,w*.22);
      /* Ausgelöst wird durch Weite oder durch einen schnellen Schwung in dieselbe Richtung */
      const go=Math.abs(dx)>lim || (Math.abs(v)>.45 && Math.abs(dx)>24 && Math.sign(v)===Math.sign(dx));
      if(go&&!done){ done=true; const sgn=Math.sign(dx)||Math.sign(v), out=sgn*(window.innerWidth*.6+w);
        const ms=Math.round(Math.max(160,Math.min(320,Math.abs(out-dx)/Math.max(1.4,Math.abs(v)))));
        tint.style.opacity=isIntro(c)?0:1; cd.style.transition=`transform ${ms}ms cubic-bezier(.25,.8,.35,1), opacity ${ms}ms linear`;
        cd.style.transform=`translate3d(${out}px,0,0) rotate(${sgn*16}deg)`; cd.style.opacity="0";
        let fired=false; const fin=()=>{ if(fired) return; fired=true; cur.enter=true; grade(sgn>0?2:1); };
        cd.addEventListener("transitionend",fin,{once:true}); setTimeout(fin,ms+40); }
      else { cd.classList.remove("drag"); cd.style.transition="transform .42s cubic-bezier(.2,1.5,.4,1)"; tint.style.transition="opacity .2s"; cd.style.transform=""; tint.style.opacity="0"; setTimeout(()=>{ moved=false; },0); } };
    /* Wischen auch außerhalb der Karte (iPad: Daumen rechts neben der Karte): cur.drag nimmt die Bewegung an */
    cur.drag={start:begin, move:d=>{ dx=d; track(d); if(!raf) raf=requestAnimationFrame(paint); }, end:()=>{ moved=true; release(); }};
    cd.onpointerdown=e=>{ if(e.target.closest("a")||done) return; x0=e.clientX; y0=e.clientY; dx=0; moved=false; };
    cd.onpointermove=e=>{ if(x0===null) return; const d=e.clientX-x0;
      if(!moved){ if(Math.abs(d)>6&&Math.abs(d)>Math.abs(e.clientY-y0)){ moved=true; x0+=d>0?6:-6; try{cd.setPointerCapture(e.pointerId);}catch(x){} begin(); } else return; }
      e.preventDefault(); dx=e.clientX-x0; track(dx); if(!raf) raf=requestAnimationFrame(paint); };
    cd.onpointerup=cd.onpointercancel=()=>{ if(x0===null) return; x0=null; if(!moved) return; release(); };
  }
  /* Bewertung: 2 sicher (nächstes Fach), 1 nicht sicher (ein Fach zurück, morgen wieder, in dieser Runde noch einmal) */
  function grade(lv){ state.box=state.box||{}; state.due=state.due||{}; state.lapses=state.lapses||{};
    const b0=cardBox(c.id), old=state.due[c.id]||0;
    cur.hist.push({ci:cur.ci, id:c.id, box:state.box[c.id], due:state.due[c.id], lapse:state.lapses[c.id], right:cur.right, unsure:cur.unsure, len:D.length, rq:Object.assign({},cur.requeued), idn:Object.assign({},cur.introDone), typed:cur.typed});
    if(isIntro(c)){ cur.introDone[c.id]=true; D.push(c); logDay(); save(); cur.ci++; cur.flip=false; cur.typed=""; renderCards(); window.scrollTo(0,0); return; }
    const b1= lv===2? Math.min(5,Math.max(b0,1)+1) : Math.max(1,b0-1);
    const nd= lv===2? dayStart()+spaceDays(b0===5?35:INTERVAL[b1])*864e5 : dayStart()+864e5;
    if(!cur.free){ state.box[c.id]=b1; state.due[c.id]=nd; }
    else if(lv<2){ state.box[c.id]=Math.min(b0||1,b1); state.due[c.id]=Math.min(old||nd,nd); }
    if(lv===2) cur.right++;
    else { cur.unsure=(cur.unsure||0)+1; state.lapses[c.id]=(state.lapses[c.id]||0)+1; if(canRequeue(c.id)){ cur.requeued[c.id]=(cur.requeued[c.id]||0)+1; D.push(c); } }
    logDay(); save(); cur.ci++; cur.flip=false; cur.typed=""; renderCards(); window.scrollTo(0,0); }
  if($("#yes")) $("#yes").onclick=()=>{ cur.enter=true; grade(2); };
  if($("#mid")) $("#mid").onclick=()=>{ cur.enter=true; grade(1); };
  /* Eine Karte zurück: letzte Bewertung rückgängig machen */
  if($("#cprev")) $("#cprev").onclick=()=>{ const h=cur.hist.pop(); if(!h) return;
    const put=(o,k,v)=>{ if(v===undefined) delete o[k]; else o[k]=v; };
    put(state.box,h.id,h.box); put(state.due,h.id,h.due); put(state.lapses,h.id,h.lapse);
    cur.right=h.right; cur.unsure=h.unsure; D.length=h.len; cur.requeued=h.rq; cur.introDone=h.idn||{}; cur.ci=h.ci; cur.flip=true; cur.typed=h.typed; save(); renderCards(); };
}

/* ================= Grafiken ================= */
let gStrokes={};
function openGraph(n,i){ cur.ch=n; cur.gi=i; cur.gshow=false; cur.gchecks={}; go("graph"); }
function renderGraph(){
  const n=cur.ch, G=GRAPHS[n], g=G[cur.gi], st=(state.graphs||{})[g.id];
  gStrokes[g.id]=gStrokes[g.id]||[];
  $("#app").innerHTML=`${backTo("Kapitel "+kapNo(n))}
    <p class="eyebrow">Kapitel ${kapNo(n)} · Grafik ${cur.gi+1} von ${G.length}${g.klausur?" · "+g.klausur:""}</p>
    <h1>${g.t}</h1>
    <div class="block"><p style="margin:0"><b>${g.task}</b></p></div>
    <div class="gbox" id="gbox">
      <svg viewBox="0 0 400 300" aria-hidden="true">${GFX[g.id].base()}</svg>
      <canvas id="gc" aria-label="Zeichenfläche"></canvas>
      <svg class="solsvg" viewBox="0 0 400 300" ${cur.gshow?"":"hidden"}>${GFX[g.id].sol()}</svg>
    </div>
    <div class="row" style="margin:10px 0 14px"><button class="btn ghost small" id="gu">Zurück</button><button class="btn ghost small" id="gx">Leeren</button>
      <button class="btn small" id="gs" style="margin-left:auto">${cur.gshow?"Musterlösung ausblenden":"Musterlösung darüberlegen"}</button></div>
    ${cur.gshow?`<div class="block"><h3>Hast du das drin?</h3>${g.check.map((c,j)=>`<label class="check"><input type="checkbox" id="k${j}" ${cur.gchecks[j]?"checked":""}><span>${c}</span></label>`).join("")}
      <div class="row" style="margin-top:8px"><button class="btn" id="gsave">Ergebnis speichern</button>${st?`<span class="small muted">Zuletzt: ${st.p} von ${st.max}</span>`:""}</div></div>`
      :`<p class="hint">Mit dem Stift einzeichnen, die Lösung erscheint in Blau.</p>`}
    <div class="lnav">${cur.gi>0?`<button class="btn ghost" id="gp">← Vorherige</button>`:"<span></span>"}${cur.gi<G.length-1?`<button class="btn ghost" id="gn">Nächste →</button>`:""}</div>`;
  bindCrumb(()=>go("chapter"));
  const s=drawSurface($("#gc"),gStrokes[g.id]);
  $("#gu").onclick=()=>s.undo(); $("#gx").onclick=()=>s.clear();
  $("#gs").onclick=()=>{ cur.gshow=!cur.gshow; renderGraph(); };
  document.querySelectorAll(".check input").forEach(c=>c.onchange=()=>{ cur.gchecks[+c.id.slice(1)]=c.checked; });
  if($("#gsave")) $("#gsave").onclick=()=>{ const p=g.check.filter((_,j)=>cur.gchecks[j]).length; state.graphs=state.graphs||{}; state.graphs[g.id]={p,max:g.check.length,t:Date.now()}; logDay(); save(); toast(`Gespeichert: ${p} von ${g.check.length}`); renderGraph(); };
  if($("#gp")) $("#gp").onclick=()=>openGraph(n,cur.gi-1);
  if($("#gn")) $("#gn").onclick=()=>openGraph(n,cur.gi+1);
}

/* ================= Üben (kapitelübergreifend) ================= */
function renderPractice(){
  const S=kapSet(true), ready=CHAPTERS.filter(c=>S.has(c.n)).map(c=>c.n), kr=kreuzOf(0).filter(x=>S.has(x.ch)), kz=kurzOf(0).filter(x=>S.has(x.ch));
  $("#app").innerHTML=`<p class="eyebrow">Wiederholen</p><h1>Üben</h1>
    <p class="muted">${ready.length?`Gemischt aus den Kapiteln, deren Theorie du durch hast (${ready.map(kapNo).join(", ")}).`:"Gemischte Aufgaben kommen dazu, sobald du die Theorie eines Kapitels durch hast."}</p>
    <div class="block"><div class="modes">
      <button class="mode" id="pK"><span class="t">Fällige Karten</span><span class="n">${dueCards(0).length} fällig</span><span class="d">Alles, was heute dran ist.</span></button>
      <button class="mode" id="pR"><span class="t">Verständnisfragen</span><span class="n">${qDue().length} fällig</span><span class="d">Fragen aus den Lektionen.</span></button>
      <button class="mode" id="pKr"><span class="t">Kreuzaufgaben gemischt</span><span class="n">${kzDue().length} fällig · ${kr.filter(x=>(kzStat(x.id)||{}).best===4).length}/${kr.length} fehlerfrei</span><span class="d">Fünf Aufgaben wie ein Klausurblock.</span></button>
      ${ready.some(k=>Object.values(WHO_SETS).some(s=>s.kap===k))?`<button class="mode" id="pW"><span class="t">Zuordnen</span><span class="d">Beispiel lesen, Begriff erkennen.</span></button>`:""}
      ${DREH.some(d=>S.has(d.ch))?`<button class="mode" id="pD"><span class="t">Verdrehte Aussagen</span><span class="n">${DREH.filter(d=>S.has(d.ch)&&(kzStat(d.id)||{}).p===4).length}/${DREH.filter(d=>S.has(d.ch)).length} sicher</span><span class="d">Vertauschte Begriffe erkennen.</span></button>`:""}
      <button class="mode" id="pS"><span class="t">Zeichen und Formeln</span><span class="n">${dueCards("sym").length+dueCards("symr").length} fällig</span><span class="d">z, σ, PR, cumf, mit Lexikon.</span></button>
      <button class="mode" id="pC"><span class="t">Rechnen gemischt</span><span class="d">Vor allem, was dir schwerfällt.</span></button>
      <button class="mode" id="pL"><span class="t">Alle Rechenaufgaben</span><span class="d">Einzelne Typen gezielt üben.</span></button>
      <button class="mode" id="pKz"><span class="t">Offene Aufgaben schreiben</span><span class="n">${kz.filter(x=>kurzScore(x.id)).length}/${kz.length}</span><span class="d">Tippen wie in der Klausur, sofort bewertet.</span></button>
      <button class="mode" id="pDu"><span class="t">Alles aufschreiben</span><span class="n">${Object.keys(state.dump||{}).length}/${CHAPTERS.filter(c=>LESSONS[c.n]).length}</span><span class="d">5 Minuten aus dem Gedächtnis, dann abgleichen.</span></button>
      <button class="mode" id="pX"><span class="t">Probeklausur</span><span class="n">${state.examRun?"läuft":(state.exams||[]).length+"×"}</span><span class="d">Format WiSe 24/25, mit Timer, aus allen Kapiteln.</span></button>
    </div></div>`;
  $("#pK").onclick=()=>openCards(0);
  $("#pR").onclick=()=>openRecall();
  $("#pKr").onclick=()=>openKreuz(0);
  if($("#pW")) $("#pW").onclick=()=>openWho(8);
  if($("#pD")) $("#pD").onclick=()=>openDreh(drehList(0)[0].d.id,0);
  $("#pS").onclick=()=>go("sym");
  $("#pC").onclick=()=>startTask(recommend(),true);
  $("#pL").onclick=()=>{ cur.calcCh=0; go("calc"); };
  $("#pKz").onclick=()=>openKurz(0);
  $("#pDu").onclick=()=>openDump(0);
  $("#pX").onclick=openExam;
}
function calcTypes(n){ return n? (CALC[n]||[]) : [...new Set(Object.values(CALC).flat())]; }
function recommend(){
  const S=kapSet(true), A=CHAPTERS.filter(c=>S.has(c.n)).flatMap(c=>calcTypes(c.n)), T=A.length?[...new Set(A)]:calcTypes(0), started=T.filter(t=>state.hist[t]&&state.hist[t].n);
  const fresh=T.find(t=>!started.includes(t)), weak=started.filter(t=>acc(t)<.7).sort((a,b)=>acc(a)-acc(b))[0];
  return weak||fresh||T[Math.floor(Math.random()*T.length)];
}
function renderCalc(){
  const n=cur.calcCh||0, T=calcTypes(n);
  $("#app").innerHTML=`${backTo(n?"Kapitel "+kapNo(n):"Üben")}
    <p class="eyebrow">Rechentrainer${n?" · Kapitel "+kapNo(n):""}</p><h1>Rechnen</h1>
    <p class="muted">Jede Aufgabe läuft in drei Stufen: vorgerechnet, Schritt für Schritt geführt, dann frei wie in der Klausur. Nach zwei fehlerfreien Durchgängen steigst du auf.</p>
    <button class="btn" id="mix" style="width:100%;margin:4px 0 14px">Gemischt üben</button>
    <div class="block"><div class="tlist">${T.map(t=>{ const h=state.hist[t], a=acc(t), l=lvlOf(t);
      return `<button class="titem" data-t="${t}"><span class="t">${TYPES[t].name}</span><span class="chip l${l}">${LVL[l]}</span>
        <span class="d">${TYPES[t].desc}${h&&h.n?` · ${h.n}× gerechnet, ${Math.round(a*100)} % richtig`:""}</span>
        ${h&&h.n?`<span class="bar"><i style="width:${Math.round(a*100)}%"></i></span>`:""}</button>`;}).join("")}</div></div>`;
  bindCrumb(()=>{ if(n){ cur.ch=n; go("chapter"); } else go("practice"); });
  document.querySelectorAll(".titem").forEach(b=>b.onclick=()=>startTask(b.dataset.t,false));
  $("#mix").onclick=()=>startTask(recommend(),true);
}

/* ================= Statistik ================= */
let statsArmed=false;
function renderStats(){
  const days=[...Array(7)].map((_,i)=>{ const d=new Date(); d.setDate(d.getDate()-6+i); const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); return [d,state.days[k]||0]; });
  const mx=Math.max(1,...days.map(x=>x[1])), wd=["So","Mo","Di","Mi","Do","Fr","Sa"];
  const ready=CHAPTERS.filter(c=>LESSONS[c.n]);
  $("#app").innerHTML=`<h1>Statistik</h1>
    <div class="block"><h2>Letzte 7 Tage</h2>
      <p class="small muted" style="margin:0">Aktionen pro Tag: jede beantwortete Karte, Frage, Kreuz- oder Rechenaufgabe zählt.</p>
      <div class="week7">${days.map(([d,n],i)=>`<div class="d${i===6?" today":""}" title="${n===1?"1 Aktion":n+" Aktionen"}">
        <div class="bw"><i style="height:${n?Math.max(4,Math.round(n/mx*100)):0}%"></i></div>
        <span class="wd">${wd[d.getDay()]}</span><span class="dt">${d.getDate()}.${d.getMonth()+1}.</span>
        <span class="n">${n||"–"}</span><span class="u">${n?(n===1?"Aktion":"Aktionen"):""}</span></div>`).join("")}</div>${motivLine()}</div>
    ${leistBlock()}
    ${todoBlock()}
    ${examPlanBlock()}
    ${weakBlock()}
    <div class="block"><h2>Nach Kapitel</h2>${ready.map(c=>{ const p=chapterProgress(c.n);
      return `<div class="srow ch"><span>${c.no} · ${c.title}</span><span class="small muted">${[["Theorie",p.l,1],["Karten",p.k,(CARDS[c.n]||[]).length],["Kreuzen",p.x,kreuzOf(c.n).length],["Rechnen",p.c,(CALC[c.n]||[]).length]].filter(x=>x[2]).map(x=>x[0]+" "+Math.round(x[1]*100)).join(" · ")}</span><span class="pts">${p.total} %</span></div>`;}).join("")}</div>
    <div class="block"><h2>Rechenaufgaben</h2>${calcTypes(0).map(t=>{ const h=state.hist[t]; return `<div class="srow"><span>${TYPES[t].short}</span><span class="chip l${lvlOf(t)}">${LVL[lvlOf(t)]}</span><span>${h&&h.n?`${h.r}/${h.n}`:"–"}</span></div>`;}).join("")}</div>
    ${bridgeBlock()}
    ${syncBox()}
    <div class="block"><h3>Fortschritt zurücksetzen</h3><p class="small muted">Löscht deinen gesamten Lernstand, auch auf den verbundenen Geräten.</p>
      <button class="btn warn" id="rst">${statsArmed?"Wirklich zurücksetzen":"Zurücksetzen"}</button></div>`;
  bindSync(); bindExamPlan(); bindWeak(); bindTodo();
  $("#rst").onclick=()=>{ if(!statsArmed){ statsArmed=true; renderStats(); return; } state={resetAt:Date.now()}; norm(); save(); flushPush(); statsArmed=false; toast("Zurückgesetzt"); renderStats(); };
}

/* Tastatur (iPad mit Tastatur): Leertaste, Enter oder eine Pfeiltaste dreht die Karte, danach → sicher, ← nicht sicher, Z eine Karte zurück */
document.addEventListener("keydown",e=>{
  if(view!=="cards"||document.querySelector(".lsheet")||e.metaKey||e.ctrlKey||e.altKey||(e.target.closest&&e.target.closest("textarea,input,select"))) return;
  const c=$("#theCard"); if(!c||(document.activeElement===c&&(e.key===" "||e.key==="Enter"))) return;
  const k=e.key, hit=id=>{ const b=$(id); if(b){ e.preventDefault(); b.click(); } return !!b; };
  /* Pfeiltasten (01.01.2027): Auf der zugedeckten Karte dreht jede Pfeiltaste um, erst danach bewertet → sicher, ← nicht sicher.
     Gedrückt halten zählt nur einmal, sonst würde die Karte umgedreht und gleich bewertet. */
  const pf=/^Arrow/.test(k); if(pf&&e.repeat){ e.preventDefault(); return; }
  if(k===" "||k==="Enter"||(pf&&!cur.flip)){ e.preventDefault(); c.click(); }
  else if(k==="ArrowRight") hit("#yes"); else if(k==="ArrowLeft") hit("#mid")||hit("#yes"); else if(k==="z"||k==="Z") hit("#cprev");
});

/* Tippen und Wischen getrennt (Muster 17.11.): Auf dem Touch-Bildschirm dreht ein Tippen irgendwo außerhalb der Karte
   die Karte um, hin und zurück, genau wie ein Tipp auf die Karte. Waagerechtes Wischen bewertet nur
   die aufgedeckte Karte, auf oder neben ihr: rechts sicher, links nicht sicher. Zugedeckt bewirkt Wischen nichts. */
/* Kurzes Kopfschütteln der Karte: Hinweis, dass sie noch zugedeckt ist */
function buzz(){ const cd=$("#theCard"); if(!cd||cd.classList.contains("buzz")) return;
  cd.classList.add("buzz"); try{ navigator.vibrate&&navigator.vibrate([18,40,18]); }catch(x){}
  setTimeout(()=>cd.classList.remove("buzz"),420); }
(function(){ let x0=null,y0=0,t0=0,on=false,id=null,shook=false;
  const ok=e=>view==="cards"&&!document.querySelector(".lsheet")&&e.pointerType!=="mouse"&&$("#theCard")&&!e.target.closest("#theCard,textarea,input,a,button,#sessbar,#focusbar,nav");
  document.addEventListener("pointerdown",e=>{ if(!ok(e)) return; x0=e.clientX; y0=e.clientY; t0=performance.now(); on=false; shook=false; id=e.pointerId; },{passive:true});
  document.addEventListener("pointermove",e=>{ if(x0===null||e.pointerId!==id) return;
    if(!cur.flip){ const d=e.clientX-x0; if(!shook&&Math.abs(d)>28&&Math.abs(d)>1.4*Math.abs(e.clientY-y0)){ shook=true; buzz(); } return; }
    const d=e.clientX-x0;
    if(!on){ if(Math.abs(d)>12&&Math.abs(d)>1.4*Math.abs(e.clientY-y0)){ on=true; x0+=d>0?12:-12; if(cur.drag) cur.drag.start(); } else return; }
    if(cur.drag) cur.drag.move(e.clientX-x0); },{passive:true});
  const up=e=>{ if(x0===null) return; if(shook){ x0=null; shook=false; window.__noClick=Date.now(); return; } const was=on, far=Math.hypot(e.clientX-x0,e.clientY-y0), quick=performance.now()-t0<500; x0=null; on=false;
    if(was){ window.__noClick=Date.now(); if(cur.drag) cur.drag.end(); return; }
    if(e.type==="pointerup"&&far<10&&quick){ window.__noClick=Date.now(); cur.flip=!cur.flip; renderCards(); } };
  document.addEventListener("pointerup",up); document.addEventListener("pointercancel",up);
  /* Nach einem Wisch oder Tipp kein zusätzlicher Klick auf etwas darunter */
  document.addEventListener("click",e=>{ if(window.__noClick&&Date.now()-window.__noClick<400){ e.stopPropagation(); e.preventDefault(); } },true);
})();

/* ================= Ebene Zeilen (31.12.) =================
   Nach jedem Zeichnen, vor dem Anzeigen: Abkürzungen kleben an ihrer Zahl (nbx), und Listen, in denen ein Begriff nicht ganz in
   seine Spalte passt, stellen den Begriff über die Erklärung (.stapel), statt das Wort zu trennen. */
function ebnen(root){ const gross=document.documentElement.classList.contains("gross");
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); let n; while(n=w.nextNode()){ const v=n.nodeValue; if(v.length>3&&/[\d.\u00ad-]/.test(v)&&!n.parentElement.closest("textarea,script")){ const z=nbx(gross?v:v.replace(/\u00ad/g,"")); if(z!==v) n.nodeValue=z; } }
  if(gross) return;
  const zu=e=>e&&e.clientWidth>0&&e.scrollWidth>e.clientWidth+1;
  root.querySelectorAll(".dlist,.klist,.paar,.mrows>div").forEach(l=>{ if(l.classList.contains("stapel")) return;
    const T=l.matches(".mrows>div")?[l.firstElementChild]:l.matches(".paar")?[...l.querySelectorAll("b,span")]:[...l.children].filter(e=>e.tagName==="B");
    if(T.some(zu)||l.matches(".mrows>div")&&[...l.children].some(zu)) (l.matches(".mrows>div")?[...l.parentElement.children]:[l]).forEach(e=>e.classList.add("stapel")); });
  /* Tabellen: erst freie Spaltenbreite, dann bei zwei Spalten untereinander, erst zuletzt trennen */
  root.querySelectorAll("table.kvq").forEach(t=>{ if(t.dataset.eb||!t.clientWidth) return; t.dataset.eb=1; const C=()=>[...t.querySelectorAll("td,th")].some(zu)||zu(t.parentElement);
    if(!C()) return; t.classList.add("frei"); if(!C()) return; t.classList.remove("frei");
    if([...t.rows].every(r=>r.cells.length<=2)&&!t.querySelector("th")) t.classList.add("stapel"); if(C()) t.classList.add("brich"); });
  /* Gegenüberstellung breiter als ihr Platz: erst enger setzen, dann je Zeile untereinander */
  root.querySelectorAll("table.cmp").forEach(t=>{ if(t.dataset.eb||!t.clientWidth) return; t.dataset.eb=1; const C=()=>t.offsetWidth>t.parentElement.clientWidth+1||zu(t.parentElement)||[...t.querySelectorAll("td,th")].some(zu);
    if(!C()) return; t.classList.add("eng"); if(!C()) return; t.classList.remove("eng","tight"); t.classList.add("gestapelt"); });
  root.querySelectorAll("h1,h2,h3").forEach(e=>{ if(zu(e)) e.classList.add("schmal"); });
  root.querySelectorAll("h1,h2,h3,.front,.dlist>*,.klist>*,.mrows span,p,li").forEach(e=>{ if(zu(e)) e.classList.add("brich"); }); }
new MutationObserver(M=>{ if(M.some(m=>m.addedNodes.length)) document.querySelectorAll("#app,.sheet").forEach(ebnen); }).observe(document.body,{childList:true,subtree:true});
document.addEventListener("toggle",e=>{ if(e.target.open) ebnen(e.target); },true);
