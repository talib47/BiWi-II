/* ================= Tägliche Einheit „Heute“ =================
   Mischt, was heute dran ist: fällige Karten, fällige Verständnisfragen, Kreuzaufgaben wie in der Klausur,
   abwechselnd eine Rechenaufgabe, eine offene Aufgabe oder „Zuordnen“, dazu die nächste neue Lektion.
   Gemischtes Üben (Interleaving) und Abstände (Spacing), ohne dass du selbst planen musst. */
let sess=null;
const dayIndex=()=>Math.floor(dayStart()/864e5);
/* Roter Faden (26.12.): Neue Karten kommen nur aus begonnenen Kapiteln (kapSet in views.js), nie still aus dem nächsten.
   Ist ein Kapitel durch, beginnt das nächste mit Schritt „Neu lernen“, danach kommen dessen Karten. */
function freshChapter(){ const S=kapSet(); const c=CHAPTERS.find(ch=>S.has(ch.n)&&freshCards(ch.n).length); return c?c.n:0; }
/* Tempo bis zur Klausur: ungesehene Karten bzw. Lektionen auf die Tage verteilen, die letzten 10 Tage bleiben für Wiederholung */
const paceN=(offen,min,max)=>{ const d=examDaysLeft(); return Math.min(max,Math.max(min,d==null?min:Math.ceil(offen/Math.max(1,d-10)))); };
/* Nächste Lektion der Reihe nach; ein neues Kapitel erst, wenn alle Karten der begonnenen gesehen sind (oder heute dran sind) */
function nextLesson(nFresh){ const S=kapSet();
  for(const ch of CHAPTERS){ const L=LESSONS[ch.n]; if(!L) continue; const i=L.findIndex(x=>!lessonState(x.id)); if(i<0) continue;
    const neu=!S.has(ch.n)||!L.some(x=>lessonState(x.id));
    if(neu&&CHAPTERS.slice(0,kapPos(ch.n)).filter(c=>S.has(c.n)).reduce((a,c)=>a+(CARDS[c.n]||[]).filter(x=>!isSeen(x.id)).length,0)>nFresh) return null;
    return {n:ch.n, i, neu, t:L[i].t, left:L.length-i}; }
  return null; }
/* Höchstens vier Schritte (23.11.): 1 Karten (fällige und neue zusammen), 2 Fragen (Verständnisfragen,
   Kreuzaufgaben und Zuordnen gemischt, alle als Auswahlkarten), 3 abwechselnd offene Aufgabe oder Rechenaufgabe,
   4 Neu lernen, wenn eine Lektion ansteht. */
function planToday(){
  const S=[], due=dueCards(0).slice(0,20), n=freshChapter(), offen=CHAPTERS.reduce((a,c)=>a+(LESSONS[c.n]?(CARDS[c.n]||[]).filter(x=>!isSeen(x.id)).length:0),0),
    fresh=(n?freshCards(n):[]).slice(0,paceN(offen,5,10));
  /* Wiederholung nach Kapiteln geordnet, danach die neuen Karten des aktuellen Kapitels */
  const kp=c=>{ const h=cardChapter(c.id); return h?kapPos(h.n):99; }; due.sort((a,b)=>kp(a)-kp(b));
  if(due.length||fresh.length) S.push({k:"cards", deck:due.concat(fresh), t:"Karten", d:[due.length?`${due.length} fällig`:"",fresh.length?`${fresh.length} neu aus Kapitel ${kapNo(n)}`:""].filter(Boolean).join(", "), min:Math.max(2,Math.round((due.length+fresh.length)*.4))});
  const mx=mixPlan(); if(mx.length) S.push({k:"mix", list:mx, t:"Fragen", d:`${mx.length} Fragen aus ${mxKap(mx)}`, min:Math.max(3,Math.round(mx.length*.6))});
  const rot=["calc","kurz","dump","kurz"][dayIndex()%4], S0=kapSet(true), dp=pickDump();
  if(rot==="dump"&&dp) S.push({k:"dump", n:dp.n, t:"Alles aufschreiben", d:`5 Minuten aus dem Gedächtnis: ${dp.title}`, min:7});
  else if(rot==="calc"&&CHAPTERS.some(c=>S0.has(c.n)&&calcTypes(c.n).length)) S.push({k:"calc", t:"Rechenaufgabe", d:"Diagnostik, bevorzugt was dir schwerfällt", min:5});
  else if(kurzOf(0).some(x=>S0.has(x.ch))) S.push({k:"kurz", t:"Offene Aufgabe", d:"tippen wie in der Klausur am PC", min:6});
  const nl=nextLesson(fresh.length); if(nl){ const L0=CHAPTERS.reduce((a,c)=>a+(LESSONS[c.n]||[]).filter(x=>!lessonState(x.id)).length,0), z=Math.min(nl.left,paceN(L0,1,3));
    S.push({k:"lesson", t:nl.neu?`Kapitel ${kapNo(nl.n)} beginnt`:"Neu lernen", d:`${nl.neu?"":`Kapitel ${kapNo(nl.n)} · `}${nl.t}${z>1?` · am besten ${z} Lektionen`:""}`, min:5*z, go:()=>openLesson(nl.n,nl.i)}); }
  return S;
}
/* Fragenmix: fällige Verständnisfragen, Kreuzaufgaben und Zuordnen, verzahnt (Interleaving) */
function mixPlan(){
  const q=qDue().slice(0,5).map(x=>({t:"q",q:x})), w=whoPick(3).map(x=>({t:"w",x,o:whoOptions(x)})), nk=paceN(kreuzOf(0).filter(x=>!kzStat(x.id)).length,2,4), k=pickKreuz(0,w.length?nk:Math.max(3,nk)).map(x=>({t:"k",id:x.id}));
  const out=[], parts=[q,k.concat(drehToday()),w]; while(parts.some(p=>p.length)) for(const p of parts) if(p.length) out.push(p.shift());
  return out.sort((a,b)=>kapPos(mxN(a))-kapPos(mxN(b)));   /* nach Kapiteln geordnet, innerhalb eines Kapitels gemischt */
}
const mxN=e=>e.t==="q"?e.q.n:e.t==="k"?(drehOf(e.id)||KREUZ.find(x=>x.id===e.id)).ch:WHO_SETS[e.x.set].kap;
function mxKap(L){ const K=[...new Set(L.map(mxN))].map(kapNo).sort((a,b)=>a-b); return K.length>1?`den Kapiteln ${K.slice(0,-1).join(", ")} und ${K[K.length-1]}`:`Kapitel ${K[0]}`; }
function openMix(list){ cur.mx={list, i:0, right:0, n:0}; mixShow(); }
function mixShow(){ const M=cur.mx, e=M.list[M.i];
  if(!e) return mixDone();
  if(e.t==="q"){ cur.rq={list:[e.q], i:0, ans:undefined, shown:false, right:0}; go("recall"); }
  else if(e.t==="k"){ cur.kr={n:0, items:[e.id], i:0, j:0, ans:{}, prev:null, pts:[], sure:[]}; go("kreuz"); }
  else { cur.wh={list:[{x:e.x,o:e.o}], i:0, a:null, right:0}; go("who"); }
  window.scrollTo(0,0);
}
/* Wird von den Fragenansichten aufgerufen, wenn ihr einziges Element fertig ist: ok = richtig (Kreuzaufgabe: Punkte) */
function mixNext(ok,pts){ const M=cur.mx; if(pts!==undefined){ M.kp=(M.kp||0)+pts; M.km=(M.km||0)+4; } else { M.n++; if(ok) M.right++; } M.i++; mixShow(); }
function mixDone(){ const M=cur.mx; cur.mx=null; view="mixdone"; renderNav();
  $("#app").innerHTML=`<h1>Fragen geschafft</h1><div class="block">
    ${M.n?`<p>${M.right} von ${M.n} Fragen richtig.</p>`:""}${M.km?`<p>Kreuzaufgaben: ${M.kp} von ${M.km} Punkten.</p>`:""}
    <p class="small muted">Was nicht saß, kommt morgen wieder.</p><div class="row">${sess?sessBtn():`<button class="btn" id="mxOut">Fertig</button>`}</div></div>`;
  if($("#mxOut")) $("#mxOut").onclick=()=>go("practice"); window.scrollTo(0,0);
}
function startSession(){ sess={steps:planToday(), i:0, t0:Date.now(), done:[]}; runStep(); }
function runStep(){
  if(!sess) return; const s=sess.steps[sess.i]; updateSessBar();
  if(!s){ return finishSession(); }
  ({cards:()=>openCards(0,false,s.deck),
    mix:()=>openMix(s.list),
    calc:()=>startTask(recommend(),false),
    who:()=>openWho(5),
    kurz:()=>openKurz(0),
    dump:()=>openDump(s.n),
    lesson:()=>s.go()})[s.k]();
  window.scrollTo(0,0);
}
/* done = Schritt wirklich bis zum Ende bearbeitet (Abschlussseite oder Speichern); „Nächster Schritt“ oben zählt als übersprungen */
function sessNext(done){ if(!sess) return; (sess.done=sess.done||[])[sess.i]=done===true; sess.i++; runStep(); }
function endSession(){ cur.mx=null; sess=null; updateSessBar(); go("home"); }
function finishSession(){
  const min=Math.max(1,Math.round((Date.now()-sess.t0)/60000)), n=sess.steps.length, d=(sess.done||[]).filter(Boolean).length, all=d===n;
  if(all){ state.sessions=state.sessions||{}; state.sessions[today()]=min; save(); }
  sess=null; updateSessBar(); view="sessdone"; renderNav();
  $("#app").innerHTML=all?`<p class="eyebrow">Heute</p><h1>Geschafft</h1><div class="block"><p>Deine Einheit ist fertig, etwa ${min} Minuten.</p>
    <p class="small muted">Morgen stellt die App eine neue Einheit zusammen. Was du heute nicht sicher wusstest, ist dann wieder dabei.${new Date().getHours()>=18?" Abends gelernt? Dann mach morgen früh kurz die fälligen Karten: Mit Schlaf zwischen zwei Runden sitzt der Stoff schneller und länger.":""}</p>
    <div class="row"><button class="btn" id="sdHome">Zum Lernpfad</button></div></div>`
   :`<p class="eyebrow">Heute</p><h1>${d?"Noch nicht ganz":"Nichts bearbeitet"}</h1><div class="block"><p>${d} von ${n} Schritten bearbeitet.</p>
    <p class="small muted">Übersprungenes zählt nicht als gelernt und steht weiter unter „Heute“.</p>
    <div class="row"><button class="btn" id="sdHome">Zum Lernpfad</button></div></div>`;
  $("#sdHome").onclick=()=>go("home"); window.scrollTo(0,0);
}
function updateSessBar(){
  const b=$("#sessbar"); if(!b) return;
  if(!sess||!sess.steps[sess.i]){ b.hidden=true; b.innerHTML=""; return; }
  const s=sess.steps[sess.i];
  b.hidden=false;
  b.innerHTML=`<div class="sbin"><span class="sbt"><b>Heute ${sess.i+1}/${sess.steps.length}</b> · ${s.t}</span><button class="btn ghost small" id="sbNext">${sess.i<sess.steps.length-1?"Nächster Schritt":"Abschließen"}</button><button class="btn ghost small" id="sbEnd" aria-label="Einheit beenden">✕</button></div><div class="sbs" aria-hidden="true">${sess.steps.map((_,j)=>`<i class="${j<sess.i?"on":j===sess.i?"now":""}"></i>`).join("")}</div>`;
  $("#sbNext").onclick=()=>sessNext(false); $("#sbEnd").onclick=endSession;
}
const sessBtn=()=>`<button class="btn" id="sessGo">${sess&&sess.i<sess.steps.length-1?"Weiter zum nächsten Schritt":"Einheit abschließen"}</button>`;
document.addEventListener("click",e=>{ if(e.target.closest("#sessGo")) sessNext(true); });
/* Block auf der Startseite */
function todayBlock(){
  const done=(state.sessions||{})[today()], S=planToday(), min=S.reduce((a,s)=>a+s.min,0);
  const plan=examPlanToday();
  if(sess) return `<div class="block today"><p class="eyebrow">Heute</p><h2>Einheit läuft</h2><p class="small muted" style="margin-top:0">Schritt ${sess.i+1} von ${sess.steps.length}: ${sess.steps[sess.i]?sess.steps[sess.i].t:""}</p><button class="btn" id="goSess">Fortsetzen</button></div>`;
  return `<div class="block today"><p class="eyebrow">Heute · etwa ${min} Minuten</p><h2>${done?"Für heute erledigt":"Deine Lerneinheit"}</h2>
    ${done?`<p class="small muted" style="margin-top:0">Du hast heute schon gelernt. Eine zweite Runde schadet nicht, morgen geht es mit neuen Abständen weiter.</p>`:""}
    <ol class="plan">${S.map(s=>`<li><b>${s.t}</b><span>${inl(s.d)}</span></li>`).join("")}</ol>
    ${plan?`<p class="small" style="margin:0 0 10px"><b>Probeklausur:</b> ${plan}</p>`:""}
    <button class="btn" id="goSess">${done?"Noch eine Runde":"Starten"}</button></div>`;
}
