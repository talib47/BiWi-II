/* Prüft den Bewerter der offenen Aufgaben:  node tools/bewerten-test.js [id „Antwort“]
   Musterlösung = volle Punkte · Musterlösung einer anderen Aufgabe = fast nichts · Anzahl der Kriterien stimmt. */
const fs=require("fs"),path=require("path"),vm=require("vm"),d=path.join(__dirname,"..","src"); let KURZ=[];
for(const f of fs.readdirSync(d).filter(f=>/^(exam|content\d*)\.js$/.test(f))){ const t=fs.readFileSync(path.join(d,f),"utf8"), re=/KURZ(\.push\(|=\[)/g; let m;
  while((m=re.exec(t))){ let i=m.index+m[0].length,n=1,j=i,q=null; for(;j<t.length&&n>0;j++){ const c=t[j]; if(q){ if(c==="\\") j++; else if(c===q) q=null; } else if("\"`'".includes(c)) q=c; else if("([".includes(c)) n++; else if(")]".includes(c)) n--; } KURZ.push(...eval("["+t.slice(i,j-1)+"]")); } }
const X=vm.createContext({esc:s=>s,solHTML:s=>s}); vm.runInContext(fs.readFileSync(path.join(d,"bewerten.js"),"utf8")+";this.B=bewerte;this.R=RUBRIK;this.P=bwPkt;this.EX=bwBeispiel;",X);
module.exports={KURZ,X};
if(require.main===module){
  const [,,id,txt]=process.argv; if(id){ const x=KURZ.find(k=>k.id===id), b=X.B(x,txt); console.log(X.P(b.crit.map(c=>c.v),x.pts)+"/"+x.pts); b.crit.forEach((c,j)=>console.log(c.v,x.k[j],"| fehlt:",c.fehlt.join("; "),"| lay:",c.lay.join("; "),c.err||"")); console.log(b.sents.map(s=>s.st+": "+txt.slice(s.a,s.b)).join("\n")); process.exit(); }
  let bad=0; for(const x of KURZ){ const r=X.R[x.id]; if(!r||r.k.length!==x.k.length){ console.log("FEHLT/ANZAHL",x.id,r&&r.k.length,x.k.length); bad++; continue; }
    const b=X.B(x,x.m); b.crit.forEach((c,j)=>{ if(c.v<1){ bad++; console.log(x.id,j,c.v,x.k[j],"| fehlt:",c.fehlt.join("; "),"| lay:",c.lay.join("; "),c.err||""); } }); if(b.err.length){ bad++; console.log(x.id,"Fehlalarm:",b.err.map(e=>e.msg)); }
    for(const y of KURZ) if(y!==x){ const c=X.B(x,y.m), p=X.P(c.crit.map(c=>c.v),x.pts)/x.pts; if(p>=.4) console.log("  fremde Antwort zählt zu viel:",x.id,"<-",y.id,p.toFixed(2)); } }
  console.log(KURZ.length+" Aufgaben, "+bad+" Abweichungen"); process.exitCode=bad?1:0; }
