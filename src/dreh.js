/* ================= Verdreht: Training gegen vertauschte Aussagen (Muster 26.12.) =================
   In der Klausur steht oft derselbe Satz mit vertauschten Begriffen (WiSe 24/25: „unabhängiger … durch abhängiger … bedingt“).
   Je Begriffspaar: rule (Bild), trick (woran man es erkennt), pool = Zwillinge [wahre Fassung, warum, verdrehte Fassung, warum].
   Jede Runde nimmt von jedem Zwilling zufällig eine Seite, damit man den Satz prüft und nicht wiedererkennt.
   Nach einem Fehler kommt der Zwilling am Ende der Runde (höchstens zwei). Stand in state.kreuz unter der ID des Paars.
   links = Aussagen in KREUZ (ID:Nummer), bei deren Fehler Bild, Trick und der Knopf „Verdreht üben“ erscheinen. IDs nie ändern. */
const DREH=[
 {id:"d1-1", ch:1, t:"Unabhängig oder abhängig", links:["x1-04:1","x1-07:0"],
  rule:[["unabhängig","Ursache","Frustration"],"bedingt",["abhängig","Wirkung","Aggression"]],
  trick:"Such das Wort „durch“: Direkt dahinter muss das <b>Unabhängige</b> stehen, denn dort steht die Ursache. Ohne „durch“ muss das Unabhängige vorne stehen und etwas bewirken.",
  pool:[
   ["Die Ausprägung abhängiger Indikatoren wird durch die Ausprägung unabhängiger Indikatoren bedingt.","Hinter „durch“ steht das Unabhängige, also die Ursache.","Die Ausprägung unabhängiger Indikatoren wird durch die Ausprägung abhängiger Indikatoren bedingt.","Hinter „durch“ steht das Abhängige. Dort müsste die Ursache stehen, also das <b>Unabhängige</b>."],
   ["Unabhängige Indikatoren bedingen abhängige Indikatoren.","Die Ursache bedingt die Wirkung.","Abhängige Indikatoren bedingen unabhängige Indikatoren.","Hier würde die Wirkung die Ursache bedingen. Richtig ist: <b>Unabhängige</b> bedingen abhängige."],
   ["„Frustration führt zu Aggression.“ Frustration ist hier der unabhängige Indikator.","Frustration ist die Ursache, also unabhängig.","„Frustration führt zu Aggression.“ Aggression ist hier der unabhängige Indikator.","Aggression ist die Wirkung, also <b>abhängig</b>."],
   ["In einem Erklärungsmodell steht der abhängige Indikator für die Wirkung.","Die Wirkung hängt von der Ursache ab, daher der Name.","In einem Erklärungsmodell steht der abhängige Indikator für die Ursache.","Abhängig heißt: hängt von etwas ab. Das ist die <b>Wirkung</b>."],
   ["„Wer wenig schläft, macht im Diktat mehr Fehler.“ Die Fehlerzahl ist hier der abhängige Indikator.","Die Fehlerzahl hängt vom Schlaf ab.","„Wer wenig schläft, macht im Diktat mehr Fehler.“ Der Schlaf ist hier der abhängige Indikator.","Der Schlaf ist die Ursache, also <b>unabhängig</b>. Abhängig ist die Fehlerzahl."]]},
 {id:"d1-2", ch:1, t:"Prädiktor oder Kriterium", links:["x1-03:2","x1-07:1"],
  rule:[["Prädiktor","damit sagt man vorher","Wortschatz mit 6"],"sagt vorher",["Kriterium","das wird vorhergesagt","Lesen mit 8"]],
  trick:"Denk an die Zeit: Der <b>Prädiktor</b> ist früher da, das <b>Kriterium</b> kommt später. Vorhergesagt wird immer das Spätere.",
  pool:[
   ["Das Kriterium wird mithilfe von Prädiktoren vorhergesagt.","Prädiktoren sind das Werkzeug, das Kriterium ist das Ziel.","Prädiktoren werden mithilfe des Kriteriums vorhergesagt.","Umgekehrt: Vorhergesagt wird das <b>Kriterium</b>."],
   ["„Der Wortschatz bei der Einschulung sagt das spätere Lesen voraus.“ Der Wortschatz ist hier der Prädiktor.","Mit dem Wortschatz wird vorhergesagt.","„Der Wortschatz bei der Einschulung sagt das spätere Lesen voraus.“ Das spätere Lesen ist hier der Prädiktor.","Das spätere Lesen wird vorhergesagt, es ist das <b>Kriterium</b>."],
   ["Als Kriterium bezeichnet man die Variable, die vorhergesagt wird.","Genau das ist das Kriterium.","Als Prädiktor bezeichnet man die Variable, die vorhergesagt wird.","Das ist das <b>Kriterium</b>. Mit dem Prädiktor sagt man vorher."],
   ["Variablen, die man zum Vorhersagen nutzt, heißen Prädiktoren.","Lateinisch praedicere heißt „vorhersagen“.","Variablen, die man zum Vorhersagen nutzt, heißen Kriterien.","Sie heißen <b>Prädiktoren</b>."],
   ["Ein Test vor dem Schulstart soll spätere Noten vorhersagen. Die Noten sind hier das Kriterium.","Die Noten kommen später und werden vorhergesagt.","Ein Test vor dem Schulstart soll spätere Noten vorhersagen. Das Testergebnis ist hier das Kriterium.","Das Testergebnis ist früher da, also der <b>Prädiktor</b>."]]},
 {id:"d1-3", ch:1, t:"Distal oder proximal", links:["x1-04:0"],
  rule:[["distal","fern, nicht direkt sichtbar","Motivation"],"zeigt sich in",["proximal","nah, beobachtbar","Ausdauer"]],
  trick:"<b>Distal</b> klingt wie Distanz: weit weg, man sieht es nicht direkt. <b>Proximal</b> ist nah dran: Das kannst du beobachten.",
  pool:[
   ["Distale Merkmale von Personen sind der Beobachtung nicht direkt zugänglich.","Distal heißt fern.","Proximale Merkmale von Personen sind der Beobachtung nicht direkt zugänglich.","Proximale Merkmale sind gerade das Beobachtbare. Nicht zugänglich sind die <b>distalen</b>."],
   ["Von proximalen Merkmalen schließt man auf distale Merkmale.","Vom Sichtbaren auf das Unsichtbare.","Von distalen Merkmalen schließt man auf proximale Merkmale, weil nur die distalen beobachtbar sind.","Beobachtbar sind die <b>proximalen</b>. Von ihnen schließt man auf die distalen."],
   ["Psychologische Konstrukte wie Intelligenz sind distale Merkmale.","Man kann sie nicht direkt sehen.","Psychologische Konstrukte wie Intelligenz sind proximale Merkmale.","Konstrukte sind <b>distal</b>. Proximal sind ihre Indikatoren."],
   ["Die gemessene Zeit bis zum Arbeitsbeginn ist ein proximales Merkmal.","Man kann sie beobachten und messen.","Die gemessene Zeit bis zum Arbeitsbeginn ist ein distales Merkmal.","Sie ist direkt messbar, also <b>proximal</b>."],
   ["Lernmotivation ist distal, die beobachtete Ausdauer beim Lernen proximal.","Die Ausdauer sieht man, die Motivation erschließt man.","Lernmotivation ist proximal, die beobachtete Ausdauer beim Lernen distal.","Vertauscht: Die Ausdauer sieht man (<b>proximal</b>), die Motivation nicht (<b>distal</b>)."]]},
 {id:"d1-4", ch:1, t:"Trait oder State", links:["x1-04:2"],
  rule:[["Trait","stabil über die Zeit","Intelligenz"],"≠",["State","hängt von der Situation ab","Nervosität heute"]],
  trick:"Frag: Ist das nächste Woche noch genauso? Ja: <b>Trait</b>. Nein, nur gerade jetzt: <b>State</b> (englisch „Zustand“).",
  pool:[
   ["Als Traits bezeichnet man zeitlich stabile Merkmale von Personen.","Trait heißt Wesenszug.","Als States bezeichnet man zeitlich stabile Merkmale von Personen.","States sind Zustände. Stabil sind <b>Traits</b>."],
   ["Die aktuelle Nervosität vor einer Klausur ist ein State.","Danach ist sie wieder weg.","Die aktuelle Nervosität vor einer Klausur ist ein Trait.","Sie hängt von der Situation ab, also ein <b>State</b>."],
   ["Intelligenz gilt als Trait.","Sie ist zeitlich stabil.","Intelligenz gilt als State.","Sie ist zeitlich stabil, also ein <b>Trait</b>."],
   ["States sind von der Situation abhängig.","Andere Situation, anderer Zustand.","Traits sind von der Situation abhängige Zustände.","Das beschreibt <b>States</b>. Traits sind stabil."],
   ["„Heute ist er müde“ beschreibt einen State.","Es geht um heute, nicht um die Person allgemein.","„Heute ist er müde“ beschreibt einen Trait.","Es gilt nur für heute, also ein <b>State</b>."]]},
 {id:"d1-5", ch:1, t:"Kompetenz oder Performanz", links:["x1-02:1","x1-08:0"],
  rule:[["Kompetenz","was du kannst","Vokabeln beherrschen"],"zeigt sich, aber nicht immer, in",["Performanz","was du zeigst","Test an diesem Tag"]],
  trick:"<b>Performanz</b> wie Performance: das, was man sieht. <b>Kompetenz</b> steckt dahinter und kann da sein, auch wenn der Tag schlecht läuft.",
  pool:[
   ["Kompetenz ist die Voraussetzung für Handeln, Performanz das tatsächlich gezeigte Handeln.","Erst können, dann zeigen.","Performanz ist die Voraussetzung für Handeln, Kompetenz das tatsächlich gezeigte Handeln.","Vertauscht: Voraussetzung ist die <b>Kompetenz</b>, gezeigt wird die <b>Performanz</b>."],
   ["Eine schlechte Klausur beweist noch nicht, dass die Kompetenz fehlt.","Prüfungsangst oder Müdigkeit können die Performanz stören.","Eine schlechte Klausur beweist, dass die Kompetenz fehlt.","Gezeigt wurde nur eine schlechte <b>Performanz</b>. Die Kompetenz kann trotzdem da sein."],
   ["Die Klausurleistung an einem bestimmten Tag ist Performanz.","Sie ist gezeigtes Handeln.","Die Klausurleistung an einem bestimmten Tag ist Kompetenz.","Gezeigte Leistung heißt <b>Performanz</b>."],
   ["Wer kompetent ist, zeigt nicht automatisch eine gute Performanz.","Können heißt noch nicht zeigen.","Wer kompetent ist, zeigt automatisch eine gute Performanz.","Das Wort „automatisch“ macht es falsch: Angst oder Müdigkeit können stören."],
   ["Kompetenz ist eine Disposition.","Disposition heißt hier: Voraussetzung für Handeln.","Performanz ist eine Disposition.","Disposition, also Voraussetzung, ist die <b>Kompetenz</b>."]]},
 {id:"d1-6", ch:1, t:"Korrektur, Förderung oder Prävention", links:["x1-06:0","x1-06:1"],
  rule:[["Prävention","vorher","es soll nicht schlechter werden"],"|",["Korrektur","danach","es ist schon schlecht"],"|",["Förderung","jederzeit","es soll besser werden"]],
  trick:"Frag: Gibt es das Problem schon? Nein, es soll gar nicht erst kommen: <b>Prävention</b>. Ja: <b>Korrektur</b>. Es geht nur allgemein ums Verbessern: <b>Förderung</b>.",
  pool:[
   ["Prävention soll eine Verschlechterung verhindern.","Vorbeugen, bevor etwas passiert.","Korrektur soll verhindern, dass ein Problem überhaupt entsteht.","Das ist <b>Prävention</b>. Bei der Korrektur ist das Problem schon da."],
   ["Korrektur gleicht einen negativen Ausgangszustand aus.","Das Problem ist schon da und wird behoben.","Prävention gleicht einen negativen Ausgangszustand aus.","Das ist <b>Korrektur</b>. Prävention setzt vorher an."],
   ["Förderung bezeichnet die allgemeine Verbesserung eines Sachverhalts.","Dafür muss kein Problem vorliegen.","Korrektur bezeichnet die allgemeine Verbesserung eines Sachverhalts.","Das ist <b>Förderung</b>."],
   ["Ein Kind liegt im Lesen schon zurück und bekommt Zusatzstunden. Das ist Korrektur.","Der Rückstand ist da und soll ausgeglichen werden.","Ein Kind liegt im Lesen schon zurück und bekommt Zusatzstunden. Das ist Prävention.","Der Rückstand ist schon da, also <b>Korrektur</b>."],
   ["Ein Anti-Mobbing-Training startet, bevor es Fälle gibt. Das ist Prävention.","Es soll gar nicht erst dazu kommen.","Ein Anti-Mobbing-Training startet, bevor es Fälle gibt. Das ist Korrektur.","Es gibt noch kein Problem, also <b>Prävention</b>."]]},
 {id:"d1-7", ch:1, t:"Noticing oder Reasoning", links:["x1-09:1"],
  rule:[["Noticing","bemerken","Er schreibt nicht mehr mit."],"dann",["Reasoning","deuten","Er ist wohl überfordert."]],
  trick:"<b>Notice</b> heißt bemerken, <b>reason</b> heißt Grund. Erst siehst du etwas, dann suchst du den Grund.",
  pool:[
   ["Noticing ist die gezielte Wahrnehmung lernrelevanter Ereignisse.","Bemerken, was fürs Lernen wichtig ist.","Reasoning ist die gezielte Wahrnehmung lernrelevanter Ereignisse.","Wahrnehmen ist <b>Noticing</b>. Reasoning ist das Deuten."],
   ["Beim Reasoning wird das Wahrgenommene mithilfe von Fachwissen gedeutet.","Es geht um den Grund.","Beim Noticing wird das Wahrgenommene mithilfe von Fachwissen gedeutet.","Deuten ist <b>Reasoning</b>."],
   ["Eine Lehrerin bemerkt, dass ein Schüler nicht mehr mitschreibt. Das ist Noticing.","Sie nimmt etwas Lernrelevantes wahr.","Eine Lehrerin bemerkt, dass ein Schüler nicht mehr mitschreibt. Das ist Reasoning.","Sie bemerkt es erst nur, also <b>Noticing</b>."],
   ["Eine Lehrerin erklärt sich das Verhalten eines Schülers mit Überforderung. Das ist Reasoning.","Sie deutet, was sie gesehen hat.","Eine Lehrerin erklärt sich das Verhalten eines Schülers mit Überforderung. Das ist Noticing.","Sie deutet schon, also <b>Reasoning</b>."],
   ["Reasoning verarbeitet, was beim Noticing wahrgenommen wurde.","Erst bemerken, dann deuten.","Noticing verarbeitet, was beim Reasoning gedeutet wurde.","Reihenfolge vertauscht: erst <b>Noticing</b>, dann Reasoning."]]},
 {id:"d1-8", ch:1, t:"Beschreiben oder erklären", links:["x1-03:1","x1-07:2"],
  rule:[["beschreiben","A hängt mit B zusammen","Wissen und Motivation"],"kommt vor",["erklären","A bedingt B","Frustration macht aggressiv"]],
  trick:"„Hängt zusammen“ oder „korreliert“: <b>beschreiben</b>. „Führt zu“, „bedingt“ oder „weil“: <b>erklären</b>.",
  pool:[
   ["Eine Korrelation ist eine Beschreibung und noch keine Erklärung.","Man weiß nicht, was Ursache und was Wirkung ist.","Eine Korrelation zeigt, was Ursache und was Wirkung ist.","Sie zeigt nur, dass zwei Dinge <b>zusammenhängen</b>."],
   ["Erklären setzt voraus, dass man die Sachverhalte beschrieben hat.","Erst beschreiben, dann erklären.","Beschreiben setzt voraus, dass man die Sachverhalte erklärt hat.","Reihenfolge vertauscht: Erst <b>beschreiben</b>, dann erklären."],
   ["„Fachwissen und Motivation hängen zusammen“ ist eine Beschreibung.","Es steht nur da, dass es einen Zusammenhang gibt.","„Fachwissen und Motivation hängen zusammen“ ist eine Erklärung.","Es fehlt, was wovon verursacht wird. Also <b>Beschreibung</b>."],
   ["„Frustration führt zu Aggression“ ist eine Erklärung.","„Führt zu“ nennt Ursache und Wirkung.","„Frustration führt zu Aggression“ ist nur eine Beschreibung.","„Führt zu“ nennt Ursache und Wirkung, also <b>Erklärung</b>."],
   ["Beim Erklären gibt man Bedingungsverhältnisse an.","Also: A bedingt B.","Beim Beschreiben gibt man Bedingungsverhältnisse an.","Das ist <b>Erklären</b>. Beschreiben nennt nur Zusammenhänge."]]}
];
const drehOf=id=>DREH.find(d=>d.id===id), drehLink=(id,j)=>DREH.find(d=>d.links.includes(id+":"+j));
/* Bild und Trick zu einem Paar */
function drehRule(D){ return `<div class="drh"><div class="drr">${D.rule.map(r=>typeof r==="string"?(r==="|"?"":`<span class="dra">${r==="≠"?"≠":r+" →"}</span>`):`<span class="drb"><b>${r[0]}</b><span>${r[1]}</span><i>${r[2]}</i></span>`).join("")}</div><p>${D.trick}</p></div>`; }
/* Aufgabe zu einer ID: normale Kreuzaufgabe oder eine frisch gemischte Runde zu einem Begriffspaar */
function kzItem(id,K){ const D=drehOf(id); if(!D) return KREUZ.find(x=>x.id===id);
  K.ds=K.ds||{}; if(!K.ds[id]){
    const P=shuffle(D.pool.map((_,i)=>i)).slice(0,cur.mx?4:5), w=P.map(()=>Math.random()<.5);
    if(w.every(x=>x===w[0])) w[Math.floor(Math.random()*w.length)]=!w[0];
    K.ds[id]={id, ch:D.ch, stem:"", dreh:D, n0:P.length, p:P.slice(), s:P.map((i,k)=>drehSeite(D,i,w[k]))}; }
  return K.ds[id]; }
const drehSeite=(D,i,w)=>w?[D.pool[i][0],true,D.pool[i][1]]:[D.pool[i][2],false,D.pool[i][3]];
/* Nach einem Fehler kommt der Zwilling am Ende noch einmal */
function drehTwin(item,j){ if(j>=item.n0||item.s.length>=item.n0+2) return; const i=item.p[j]; item.p.push(i); item.s.push(drehSeite(item.dreh,i,!item.s[j][1])); }
/* Reihenfolge: erst Paare, bei deren Klausuraussage Punkte fehlten, dann fällige, dann neue */
function drehList(n){ const S=n?null:kapSet(true), now=Date.now();
  return DREH.filter(d=>S?S.has(d.ch):d.ch===n).map((d,i)=>{ const s=kzStat(d.id), miss=d.links.some(l=>{ const k=kzStat(l.split(":")[0]); return k&&k.p<4; });
    return {d, r:(s?(kzDueAt(d.id)<=now?1:9):miss?0:2)+i/100}; }).sort((a,b)=>a.r-b.r); }
const drehToday=()=>drehList(0).filter(x=>x.r<9).slice(0,1).map(x=>({t:"k",id:x.d.id}));
const drehSafe=n=>DREH.filter(d=>(!n||d.ch===n)&&(kzStat(d.id)||{}).p===4).length;
function openDreh(id,n,back){ cur.mx=null; cur.kr={n:n||0, items:[id], i:0, j:0, ans:{}, prev:null, pts:[], sure:[], dr:true, back:back||null}; if(QC) QC.enter=false; go("kreuz"); }
/* Von einer Aussage aus üben und danach genau dort weitermachen */
function drehFrom(D){ openDreh(D.id,0,{kr:cur.kr,mx:cur.mx}); }
function drehEnd(K,backTxt,backFn){
  const it=K.ds[K.items[0]], D=it.dreh, ok=it.s.filter((s,j)=>K.last[j]===s[1]).length, all=ok===it.s.length, B=K.back,
    nx=drehList(K.n).find(x=>x.d.id!==D.id&&x.r<9);
  $("#app").innerHTML=`${B||sess?"":backTo(backTxt)}<h1>${all?"Sitzt":"Runde geschafft"}</h1>
    <div class="block"><p class="pbadge">${ok} von ${it.s.length} richtig</p><h3>${D.t}</h3>${drehRule(D)}
    <p class="small muted">${all?"Das Paar kommt später mit anderen Sätzen wieder.":"Das Paar kommt morgen mit anderen Sätzen wieder."}</p>
    <div class="row">${B?`<button class="btn" id="drB">Weiter mit der Aufgabe</button>`:nx?`<button class="btn" id="drN">Nächstes Paar</button>`:""}<button class="btn ghost" id="drA">Noch eine Runde</button>${B?"":`<button class="btn ghost" id="drO">Fertig</button>`}</div></div>`;
  bindCrumb(backFn);
  if($("#drB")) $("#drB").onclick=()=>{ cur.kr=B.kr; cur.mx=B.mx; kzNext(); renderNav(); };
  if($("#drN")) $("#drN").onclick=()=>openDreh(nx.d.id,K.n);
  $("#drA").onclick=()=>openDreh(D.id,K.n,B);
  if($("#drO")) $("#drO").onclick=backFn;
}
