/* Générateurs d'exercices de mathématiques : des questions toujours nouvelles, toujours justes.
   Chaque générateur reçoit l'étage (1, 2, 3) et renvoie une question :
   {type:"choix"|"saisie", q, choix?, rep, expl, clavier?:"num"} */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[Math.floor(Math.random()*a.length)];
const mel=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
/* nombre en français : espace fine insécable entre classes, virgule décimale */
const N=(x,d)=>{ if(d!==undefined) x=+x.toFixed(d); const s=String(+(+x).toFixed(6)).split(".");
  const e=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,"\u202F"); return s[1]?e+","+s[1]:e; };
const E=x=>N(x,2).replace(/,(\d)$/,",$10")+"\u00A0€";
const choix=(q,bonne,fausses,expl)=>{const f=[...new Set(fausses.map(String))].filter(v=>v!==String(bonne)).slice(0,3);return {type:"choix",q,choix:mel([String(bonne),...f]),rep:String(bonne),expl};};
const saisie=(q,rep,expl,o={})=>({type:"saisie",q,rep:String(rep),expl,clavier:o.clavier||"num",unite:o.unite||""});
const prenoms=()=>{const p=(window.CIRE&&CIRE.profil&&CIRE.profil.prenom)||"";return P(p?[p,p,"Inès","Noah","Lina","Sami","Jade","Malik"]:["Inès","Noah","Lina","Sami","Jade","Malik"]);};

const J={};
/* ── Grands nombres ── */
J.entiersComparer=n=>{const max=[999999,999999999,9999999999][n-1];const a=R(1000,max);let b=a+P([-1,1])*R(1,Math.max(10,Math.floor(a/ R(5,50))));if(b<0)b=a+7;
  const s=a<b?"<":(a>b?">":"=");return choix(`Quel signe mettre ?<br><b class="gros">${N(a)} … ${N(b)}</b>`,s,["<",">","="],`On compare classe par classe en partant de la gauche : ${N(a)} ${s} ${N(b)}.`);};
J.entiersValeur=n=>{const noms=["unités","dizaines","centaines","unités de mille","dizaines de mille","centaines de mille","unités de million","dizaines de million","centaines de million"];
  const nb=R([100000,10000000,100000000][n-1],[999999,99999999,999999999][n-1]);const s=String(nb);const k=R(0,Math.min(s.length-1,n===1?5:8));const ch=s[s.length-1-k];
  return choix(`Dans <b class="gros">${N(nb)}</b>, quel est le chiffre des <b>${noms[k]}</b> ?`,ch,mel("0123456789".split("").filter(c=>c!==ch)).slice(0,3),`On compte les rangs depuis la droite : le chiffre des ${noms[k]} est ${ch}.`);};
J.entiersDecomposer=n=>{const m=R(1,9),c=R(0,9),d=R(0,9),u=R(1,9);if(n===1){const nb=m*1000+c*100+d*10+u;
  return saisie(`Écris le nombre :<br><b>${m} × 1 000 + ${c} × 100 + ${d} × 10 + ${u}</b>`,nb,`${m} milliers, ${c} centaines, ${d} dizaines, ${u} unités : ${N(nb)}.`);}
  if(n===2){const mi=R(1,99),k=R(100,999);const nb=mi*1000000+k*1000;return saisie(`Écris en chiffres :<br><b>${mi} millions ${k} mille</b>`,nb,`${mi} millions = ${N(mi*1000000)} ; plus ${N(k*1000)} → ${N(nb)}.`);}
  const nb=R(1000,9999);const ce=Math.floor(nb/100);return saisie(`Combien y a-t-il de <b>centaines</b> en tout dans ${N(nb)} ?`,ce,`Le chiffre des centaines est ${String(nb).slice(-3,-2)}, mais le <b>nombre</b> de centaines est ${ce}.`);};
J.entiersArrondir=n=>{if(n<3){const a=R(1000,99999);const lo=Math.floor(a/1000)*1000;return choix(`Entre quels milliers se trouve <b>${N(a)}</b> ?`,`${N(lo)} et ${N(lo+1000)}`,[`${N(lo-1000)} et ${N(lo)}`,`${N(lo+1000)} et ${N(lo+2000)}`,`${N(Math.floor(a/100)*100)} et ${N(Math.floor(a/100)*100+100)}`],`${N(lo)} < ${N(a)} < ${N(lo+1000)}.`);}
  const a=R(10000,999999);const r=Math.round(a/1000)*1000;return saisie(`Arrondis <b>${N(a)}</b> au millier le plus proche.`,r,`On regarde les centaines : ${String(a).slice(-3,-2)} ${+String(a).slice(-3,-2)>=5?"≥ 5 → on arrondit au-dessus":"< 5 → on arrondit en dessous"} : ${N(r)}.`);};
/* ── Fractions ── */
const fr=(a,b)=>`<span class="frac"><i>${+a>=1000?N(+a):a}</i><i>${+b>=1000?N(+b):b}</i></span>`;
J.fracLire=n=>{const b=R(2,n===1?8:12),a=R(1,b-1);const pizza=svgParts(a,b);const noms={2:"demi",3:"tiers",4:"quart",5:"cinquième",6:"sixième",7:"septième",8:"huitième",9:"neuvième",10:"dixième",11:"onzième",12:"douzième"};
  return choix(`${pizza}Quelle fraction de la pizza est colorée ?`,`${a}/${b}`,[`${b}/${a}`,`${a}/${b+1}`,`${b-a}/${b}`,`${a+1}/${b}`],`On a coupé en ${b} parts égales (dénominateur) et on en a colorié ${a} (numérateur).`);};
J.fracUnite=n=>{if(n===1){const b=R(2,10);return choix(`Combien de ${fr(1,b)} faut-il pour faire une unité entière ?`,b,[b-1,b+1,2*b],`${b}/${b} = 1 : il faut ${b} parts.`);}
  const b=R(2,8);let a=R(b+1,3*b);if(a%b===0)a++;const e=Math.floor(a/b),r=a%b;const rep=r?`${e} + ${r}/${b}`:`${e}`;
  return choix(`Écris ${fr(a,b)} sous la forme « entier + fraction plus petite que 1 ».`,rep,[`${e+1} + ${r}/${b}`,`${r} + ${e}/${b}`,`${e} + ${b}/${a}`],`${a} = ${e} × ${b} + ${r}, donc ${a}/${b} = ${rep}.`);};
J.fracComparer=n=>{let a,b,c,d,ex;if(n<3||Math.random()<.5){b=d=R(3,12);a=R(1,b);c=R(1,b);while(c===a)c=R(1,b);ex="Même dénominateur : on compare les numérateurs.";}else{a=c=R(1,4);b=R(a+1,10);d=R(a+1,10);while(d===b)d=R(a+1,10);ex="Même numérateur : plus on coupe en parts nombreuses, plus chaque part est petite.";}
  const s=a/b>c/d?">":"<";return choix(`Quel signe ?<br><b class="gros">${fr(a,b)} … ${fr(c,d)}</b>`,s,["<",">","="],ex);};
J.fracQuantite=n=>{const b=P([2,3,4,5,10]),a=n===3?R(1,b-1):1;const q=b*R(2,12);const rep=q/b*a;
  return saisie(`Combien font ${fr(a,b)} de <b>${q} €</b> ?`,rep,`${q} ÷ ${b} = ${q/b}${a>1?`, puis × ${a} = ${rep}`:""}. Réponse : ${rep} €.`,{unite:"€"});};
function svgParts(a,b){let s='<svg viewBox="-55 -55 110 110" class="pizza" aria-hidden="true">';for(let i=0;i<b;i++){const t1=2*Math.PI*i/b-Math.PI/2,t2=2*Math.PI*(i+1)/b-Math.PI/2;const x1=50*Math.cos(t1),y1=50*Math.sin(t1),x2=50*Math.cos(t2),y2=50*Math.sin(t2);
  s+=`<path d="M0 0 L${x1.toFixed(2)} ${y1.toFixed(2)} A50 50 0 ${b===1?1:0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${i<a?'#F4A43A':'#FFF4E0'}" stroke="#8A5A1F" stroke-width="1.5"/>`;}return s+"</svg>";}
/* ── Décimaux ── */
J.decComparer=n=>{let a,b;if(Math.random()<.5){const e=R(0,20);a=+(e+R(1,9)/10).toFixed(1);b=+(e+R(10,99)/100).toFixed(2);}else{a=+(R(0,200)/ (n===1?10:100)).toFixed(2);b=+(R(0,200)/(n===1?10:100)).toFixed(2);}
  const s=a<b?"<":(a>b?">":"=");return choix(`Quel signe ?<br><b class="gros">${N(a)} … ${N(b)}</b>`,s,["<",">","="],`On compare la partie entière, puis les dixièmes, puis les centièmes. Le nombre de chiffres ne compte pas.`);};
J.decValeur=n=>{const noms=["dixièmes","centièmes","millièmes"];const k=R(0,n===1?1:2);const x=(R(1,99)+R(100,999)/1000+(Math.random()<0?0:0)).toFixed(3).replace(/0$/,"7");const ch=x.split(".")[1][k];
  return choix(`Dans <b class="gros">${N(+x)}</b>${+x.split(".")[1][2]?"":""}, quel est le chiffre des <b>${noms[k]}</b> ?`,ch,mel("0123456789".split("").filter(c=>c!==ch)).slice(0,3),`Après la virgule : dixièmes, puis centièmes, puis millièmes.`);};
J.decFraction=n=>{const d=n===1?P([10,100]):P([10,100,1000]);const a=R(1,d*3-1);const v=a/d;
  return choix(`${fr(a,d)} = ?`,N(v),[N(a/(d*10)),N(a/(d/10)||a*10),N(v+1)],`${a}/${d} = ${N(v)} : ${d===10?"dixièmes":d===100?"centièmes":"millièmes"}.`);};
J.decArrondir=n=>{const x=+(R(100,9999)/100).toFixed(2);const r=Math.round(x*10)/10;if(n<3){const e=Math.round(x);return saisie(`Arrondis <b>${N(x)}</b> à l'unité la plus proche.`,e,`On regarde le chiffre des dixièmes : ${String(x.toFixed(2)).split(".")[1][0]} → ${N(e)}.`);}
  return saisie(`Arrondis <b>${N(x)}</b> au dixième.`,N(r),`On regarde les centièmes : ${x.toFixed(2).slice(-1)} ${+x.toFixed(2).slice(-1)>=5?"≥ 5, on arrondit au-dessus":"< 5, on garde"} → ${N(r)}.`,{clavier:"dec"});};
/* ── Addition, soustraction ── */
J.addEntiers=n=>{const m=[9999,99999,999999][n-1];const a=R(100,m),b=R(100,m);return saisie(`Calcule : <b class="gros">${N(a)} + ${N(b)}</b>`,a+b,`J'aligne les unités et je n'oublie pas les retenues : ${N(a+b)}.`);};
J.sousEntiers=n=>{const m=[9999,99999,999999][n-1];let a=R(1000,m),b=R(100,a-1);const pr=prenoms();
  if(Math.random()<.5)return saisie(`${pr} a <b>${N(a)} points</b> dans son jeu et en dépense <b>${N(b)}</b> pour débloquer un costume. Combien de points reste-t-il ?`,a-b,`On enlève : ${N(a)} − ${N(b)} = ${N(a-b)}. Vérification : ${N(a-b)} + ${N(b)} = ${N(a)}.`);
  return saisie(`Calcule : <b class="gros">${N(a)} − ${N(b)}</b>`,a-b,`Vérification : ${N(a-b)} + ${N(b)} = ${N(a)}.`);};
J.addDec=n=>{const a=R(100,9999)/100,b=R(10,999)/100;const pr=prenoms();
  if(n===1){const x=R(1,20)+P([0,.5,.2,.8]),y=R(1,15)+P([0,.5,.3,.9]);return saisie(`${pr} achète un livre à <b>${E(x)}</b> et un stylo à <b>${E(y)}</b>. Combien faut-il payer ?`,N(x+y,2),`J'aligne les virgules : ${E(x)} + ${E(y)} = ${E(x+y)}.`,{clavier:"dec",unite:"€"});}
  if(Math.random()<.5)return saisie(`Calcule : <b class="gros">${N(a)} + ${N(b)}</b>`,N(a+b,2),`On aligne les virgules : ${N(a+b,2)}.`,{clavier:"dec"});
  const g=Math.max(a,b),p=Math.min(a,b);return saisie(`Calcule : <b class="gros">${N(g)} − ${N(p)}</b>`,N(g-p,2),`On aligne les virgules (on peut ajouter des zéros) : ${N(g-p,2)}.`,{clavier:"dec"});};
J.mentalAdd=n=>{const a=R(21,89),b=P([9,19,29,11,21,38,49,99]);if(Math.random()<.5)return saisie(`Calcul mental ⚡ <b class="gros">${a} + ${b}</b>`,a+b,`Astuce : ${b} = ${Math.round(b/10)*10} ${b<Math.round(b/10)*10?"− "+(Math.round(b/10)*10-b):"+ "+(b-Math.round(b/10)*10)}. Donc ${a+b}.`);
  const g=a+R(40,120);return saisie(`Calcul mental ⚡ <b class="gros">${g} − ${b}</b>`,g-b,`Astuce : j'enlève ${Math.round(b/10)*10} puis j'ajuste : ${g-b}.`);};
/* ── Multiplication ── */
J.tables=n=>{const a=R(2,9),b=R(2,n===1?9:10);return saisie(`Table ⚡ <b class="gros">${a} × ${b}</b>`,a*b,`${a} × ${b} = ${a*b}.`);};
J.multPar10=n=>{const f=P([10,100,1000]);if(n===1){const a=R(2,999);return saisie(`<b class="gros">${N(a)} × ${N(f)}</b>`,a*f,`× ${N(f)} : chaque chiffre prend une valeur ${N(f)} fois plus grande → ${N(a*f)}.`);}
  const a=R(11,9999)/100;if(Math.random()<.5)return saisie(`<b class="gros">${N(a)} × ${N(f)}</b>`,N(a*f,2),`Chaque chiffre glisse de ${String(f).length-1} rang${String(f).length>2?"s":""} vers la gauche : ${N(a*f,2)}.`,{clavier:"dec"});
  return saisie(`<b class="gros">${N(a)} ÷ ${N(f)}</b>`,N(a/f,5),`Chaque chiffre glisse de ${String(f).length-1} rang${String(f).length>2?"s":""} vers la droite : ${N(a/f,5)}.`,{clavier:"dec"});};
J.multPosee=n=>{const a=R(n===1?12:102,n===1?99:999),b=R(n===1?3:12,n===1?9:99);const pr=prenoms();
  if(Math.random()<.4){const c=R(12,48),p=R(3,25);return saisie(`${pr} range ses cartes dans <b>${p} pochettes</b> de <b>${c} cartes</b>. Combien de cartes en tout ?`,c*p,`${p} × ${c} = ${N(c*p)} cartes.`);}
  return saisie(`Calcule : <b class="gros">${N(a)} × ${b}</b>`,a*b,`${N(a)} × ${b} = ${N(a*b)}.`);};
J.multDec=n=>{if(n<3){const a=R(11,99)/10,b=R(2,9);return saisie(`<b class="gros">${N(a)} × ${b}</b>`,N(a*b,2),`On calcule ${Math.round(a*10)} × ${b} = ${Math.round(a*10)*b}, puis on remet la virgule : ${N(a*b,2)}.`,{clavier:"dec"});}
  const a=R(11,99)/10,b=R(1,9)/10;return saisie(`<b class="gros">${N(a)} × ${N(b)}</b>`,N(a*b,2),`${Math.round(a*10)} × ${Math.round(b*10)} = ${Math.round(a*10)*Math.round(b*10)}, et 2 chiffres après la virgule : ${N(a*b,2)}.`,{clavier:"dec"});};
/* ── Division ── */
J.divEuclide=n=>{const d=n===1?R(2,9):R(11,35);const q=R(n===1?3:4,n===1?99:40);const r=R(0,d-1);const D=d*q+r;const pr=prenoms();
  const k=P(["q","r"]);const intro=Math.random()<.5?`${pr} partage <b>${N(D)} billes</b> entre <b>${d} amis</b>, chacun le même nombre.`:`Division : <b class="gros">${N(D)} ÷ ${d}</b>`;
  return saisie(`${intro}<br>Quel est le <b>${k==="q"?"quotient":"reste"}</b>${intro.includes("billes")?(k==="q"?" (billes par ami)":" (billes en trop)"):""} ?`,k==="q"?q:r,`${N(D)} = (${d} × ${q}) + ${r}. Quotient ${q}, reste ${r} (plus petit que ${d}).`);};
J.divTables=n=>{const a=R(2,9),b=R(2,9);return saisie(`⚡ <b class="gros">${a*b} ÷ ${a}</b>`,b,`Je cherche dans la table de ${a} : ${a} × ${b} = ${a*b}.`);};
J.divPar10=n=>{if(n<3){const f=P([10,100]);const q=R(2,99);return saisie(`<b class="gros">${N(q*f)} ÷ ${f}</b>`,q,`${N(q*f)} ÷ ${f} = ${q}.`);}
  const d=P([2,4,5,8]);const q=R(1,40)+P([.25,.5,.75,.2,.4,.6,.8,.125]);const D=+(q*d).toFixed(3);if(Number.isInteger(D)&&!Number.isInteger(q))return saisie(`Division décimale : <b class="gros">${N(D)} ÷ ${d}</b>`,N(q,3),`On continue après la virgule en ajoutant des zéros : ${N(q,3)}.`,{clavier:"dec"});
  return saisie(`<b class="gros">${N(D)} ÷ ${d}</b>`,N(D/d,4),`${N(D)} ÷ ${d} = ${N(D/d,4)}.`,{clavier:"dec"});};
J.criteres=n=>{const k=n===1?P([2,5,10]):n===2?P([2,5,10,3]):P([3,9,4]);const x=Math.random()<.5?k*R(11,333):k*R(11,333)+R(1,k-1);const ok=x%k===0;
  const ex={2:"il finit par 0, 2, 4, 6 ou 8",5:"il finit par 0 ou 5",10:"il finit par 0",3:"la somme de ses chiffres est dans la table de 3",9:"la somme de ses chiffres est dans la table de 9",4:"ses deux derniers chiffres forment un multiple de 4"}[k];
  const som=String(x).split("").reduce((s,c)=>s+ +c,0);return choix(`<b class="gros">${N(x)}</b> est-il divisible par <b>${k}</b> ?`,ok?"Oui":"Non",[ok?"Non":"Oui"],`Divisible par ${k} s’${ex.slice(3)}.${k===3||k===9?` Ici : ${som}.`:""} Donc ${ok?"oui":"non"}.`);};
J.multiplesTrouver=n=>{const k=R(3,9);const bon=k*R(3,12);const f=[bon+1,bon+k-1>bon?bon+1+ (k>3?2:1):bon+2,bon-1].map(x=>x%k===0?x+1:x);return choix(`Lequel est un <b>multiple de ${k}</b> ?`,bon,f,`${bon} = ${k} × ${bon/k}.`);};
/* ── Problèmes ── */
J.problemes=n=>{const pr=prenoms();const T=[
 ()=>{const p=R(3,8),c=P([0.95,1.1,1.2,1.3,1.15]);return saisie(`${pr} achète <b>${p} croissants</b> à <b>${E(c)}</b> pièce. Combien faut-il payer ?`,N(p*c,2),`Plusieurs fois le même prix → multiplication : ${p} × ${E(c)} = ${E(p*c)}.`,{clavier:"dec",unite:"€"});},
 ()=>{const t=R(20,50),d=R(5,t-5);return saisie(`Le car part avec <b>${t} élèves</b>. Au premier arrêt, <b>${d}</b> descendent. Combien en reste-t-il ?`,t-d,`On enlève → soustraction : ${t} − ${d} = ${t-d} élèves.`);},
 ()=>{const e=R(3,8),q=R(4,12);const tot=e*q;return saisie(`<b>${tot} cartes</b> sont partagées entre <b>${e} joueurs</b>. Combien chacun en reçoit-il ?`,q,`Partage en parts égales → division : ${tot} ÷ ${e} = ${q}.`);},
 ()=>{const a=R(120,450),b=R(50,300);return saisie(`Au match, il y a <b>${a} supporters</b> d'un côté et <b>${b}</b> de l'autre. Combien en tout ?`,a+b,`On réunit → addition : ${a} + ${b} = ${a+b}.`);},
 ()=>{const c=R(2,4),pc=R(2,5)+.5,s=R(1,3)+.2;return saisie(`${pr} achète <b>${c} cahiers</b> à <b>${E(pc)}</b> et un stylo à <b>${E(s)}</b>. Combien faut-il payer en tout ?`,N(c*pc+s,2),`Étape 1 : ${c} × ${E(pc)} = ${E(c*pc)}. Étape 2 : + ${E(s)} = ${E(c*pc+s)}.`,{clavier:"dec",unite:"€"});},
 ()=>{const ag=R(9,11),diff=R(25,32);return saisie(`${pr} a <b>${ag} ans</b>. Sa maman a <b>${diff} ans de plus</b>. Quel âge a sa maman ?`,ag+diff,`« De plus » → addition : ${ag} + ${diff} = ${ag+diff} ans.`);},
 ()=>{const m=R(2,3),prix=R(5,12),r=R(1,9),b=m*prix+r;return saisie(`${pr} a <b>${b} €</b>. ${pr} achète <b>${m} places de cinéma</b> au même prix. Il reste <b>${r} €</b>. Combien coûte une place ?`,prix,`Dépense : ${b} − ${r} = ${b-r} €, pour ${m} places : ${b-r} ÷ ${m} = ${prix} €.`,{unite:"€"});}];
 return P(n===1?T.slice(0,4).concat(T[5]):T)();};
/* ── Proportionnalité ── */
J.propRecette=n=>{const p=P([2,4,6]),k=P([2,3]);const f=p*R(20,60);return saisie(`Une recette de crêpes pour <b>${p} personnes</b> demande <b>${f} g de farine</b>. Combien en faut-il pour <b>${p*k} personnes</b> ?`,f*k,`${p*k} personnes, c'est ${k} fois plus : ${f} × ${k} = ${f*k} g.`,{unite:"g"});};
J.propUnite=n=>{const u=R(6,18)/10*(n===3?1.5:1),q=R(3,6);let q2=R(2,9);if(q2===q)q2=q+R(1,3);const uu=+u.toFixed(2);return saisie(`<b>${q} croissants</b> coûtent <b>${E(uu*q)}</b>. Combien coûtent <b>${q2} croissants</b> ?`,N(uu*q2,2),`Prix d'un croissant : ${E(uu*q)} ÷ ${q} = ${E(uu)}. Puis × ${q2} = ${E(uu*q2)}.`,{clavier:"dec",unite:"€"});};
J.pourcentages=n=>{const p=n<3?P([50,25,10,75]):P([20,30,15,5,40]);const x=P([20,40,60,80,100,120,200,36,48]);const r=x*p/100;
  return saisie(`Combien font <b>${p} %</b> de <b>${x} €</b> ?`,N(r,2),p===50?`50 % = la moitié : ${N(r)} €.`:p===25?`25 % = le quart : ${N(r)} €.`:p===10?`10 % = le dixième : ${N(r)} €.`:`${x} × ${p} ÷ 100 = ${N(r)} €.`,{clavier:"dec",unite:"€"});};
/* ── Données ── */
J.donnees=n=>{const jours=["lun.","mar.","mer.","jeu.","ven."];const v=jours.map(()=>R(1,9));let s='<svg viewBox="0 0 220 130" class="graph" role="img" aria-label="Diagramme en barres">';v.forEach((x,i)=>{s+=`<rect x="${20+i*40}" y="${110-x*10}" width="26" height="${x*10}" rx="3" fill="#5B8DEF"/><text x="${33+i*40}" y="124" text-anchor="middle" font-size="10">${jours[i]}</text><text x="${33+i*40}" y="${105-x*10}" text-anchor="middle" font-size="10" font-weight="700">${x}</text>`;});s+="</svg>";
  const t=R(0,2);if(t===0){const m=Math.max(...v);const j=jours[v.indexOf(m)];return choix(`${s}Livres empruntés à la bibliothèque. Quel jour en a-t-on emprunté le plus ?`,j,jours.filter(x=>x!==j),`La barre la plus haute est celle du ${j} (${m}).`);}
  if(t===1){const tot=v.reduce((a,b)=>a+b,0);return saisie(`${s}Combien de livres ont été empruntés <b>en tout</b> cette semaine ?`,tot,`${v.join(" + ")} = ${tot}.`);}
  const i=R(0,3),JL=["lundi","mardi","mercredi","jeudi","vendredi"],a=v[i+1],b=v[i];if(a===b)return saisie(`${s}Combien de livres ont été empruntés le <b>${JL[i]}</b> ?`,b,`La barre du ${JL[i]} monte jusqu’à ${b}.`);const plus=a>b;return saisie(`${s}Combien de livres de ${plus?"plus":"moins"} le ${JL[i+1]} que le ${JL[i]} ?`,Math.abs(a-b),`${Math.max(a,b)} − ${Math.min(a,b)} = ${Math.abs(a-b)}.`);};
/* ── Grandeurs ── */
J.convLongueur=n=>{const U=["km","hm","dam","m","dm","cm","mm"];const pairs=n===1?[["km","m",1000],["m","cm",100],["cm","mm",10],["m","mm",1000]]:[["km","m",1000],["m","cm",100],["dm","cm",10],["m","mm",1000],["km","cm",100000]];
  const [a,b,f]=P(pairs);if(Math.random()<.5||n===1){const x=n===1?R(2,9):R(11,99)/10;return saisie(`${N(x)} ${a} = ? ${b}`,N(x*f,2),`1 ${a} = ${N(f)} ${b}, donc ${N(x)} ${a} = ${N(x*f,2)} ${b}.`,{clavier:"dec",unite:b});}
  const x=R(2,99)*f/ P([1,10]);return saisie(`${N(x)} ${b} = ? ${a}`,N(x/f,3),`On divise par ${N(f)} : ${N(x/f,3)} ${a}.`,{clavier:"dec",unite:a});};
J.perimetre=n=>{const t=n===1?0:R(0,2);if(t===0){const c=[R(2,9),R(2,9),R(2,9),R(2,9)].slice(0,R(3,4));return saisie(`Un polygone a des côtés de <b>${c.join(" cm, ")} cm</b>. Quel est son périmètre ?`,c.reduce((a,b)=>a+b,0),`On additionne les côtés : ${c.join(" + ")} = ${c.reduce((a,b)=>a+b,0)} cm.`,{unite:"cm"});}
  if(t===1||n===2){const L=R(4,15),l=R(2,L-1);return saisie(`Un jardin rectangulaire mesure <b>${L} m</b> sur <b>${l} m</b>. Quelle longueur de clôture pour en faire le tour ?`,2*(L+l),`2 × (${L} + ${l}) = ${2*(L+l)} m.`,{unite:"m"});}
  const r=R(2,10);return saisie(`Longueur d'un cercle de rayon <b>${r} cm</b> (π ≈ 3,14) ?`,N(2*3.14*r,2),`2 × 3,14 × ${r} = ${N(2*3.14*r,2)} cm.`,{clavier:"dec",unite:"cm"});};
J.convMasse=n=>{const [a,b,f]=P(n===1?[["kg","g",1000],["t","kg",1000]]:[["kg","g",1000],["g","mg",1000],["t","kg",1000],["kg","g",1000]]);const x=n===1?R(2,9):R(11,99)/10;
  return saisie(`${N(x)} ${a} = ? ${b}`,N(x*f,2),`1 ${a} = ${N(f)} ${b} → ${N(x*f,2)} ${b}.`,{clavier:"dec",unite:b});};
J.convContenance=n=>{const [a,b,f]=P([["L","cL",100],["L","mL",1000],["L","dL",10],["dL","cL",10]]);if(n===3&&Math.random()<.5){const x=R(1,9);return saisie(`${x} dm³ = ? L`,x,`1 dm³ = 1 L.`,{unite:"L"});}
  if(Math.random()<.5){const x=n===1?R(1,5):R(11,49)/10;return saisie(`${N(x)} ${a} = ? ${b}`,N(x*f,2),`1 ${a} = ${N(f)} ${b} → ${N(x*f,2)} ${b}.`,{clavier:"dec",unite:b});}
  const x=R(1,9)*f/P([1,2,4]);return saisie(`${N(x)} ${b} = ? ${a}`,N(x/f,3),`On divise par ${N(f)} : ${N(x/f,3)} ${a}.`,{clavier:"dec",unite:a});};
const hm=m=>`${Math.floor(m/60)} h ${String(m%60).padStart(2,"0")}`;
J.durees=n=>{const d=R(8*60,18*60);const du=n===1?R(1,9)*5+P([0,60]):R(25,150);if(Math.random()<.5)return choix(`Le film commence à <b>${hm(d)}</b> et dure <b>${du>=60?Math.floor(du/60)+" h "+String(du%60).padStart(2,"0"):du+" min"}</b>. À quelle heure finit-il ?`,hm(d+du),[hm(d+du+10),hm(d+du-10),hm(d+du+60)],`On avance par étapes jusqu'à l'heure ronde : fin à ${hm(d+du)}.`);
  const f=d+du;return saisie(`L'entraînement commence à <b>${hm(d)}</b> et finit à <b>${hm(f)}</b>. Combien de <b>minutes</b> dure-t-il ?`,du,`De ${hm(d)} à ${hm(f)} : ${du} min${du>=60?` (${Math.floor(du/60)} h ${du%60} min)`:""}.`,{unite:"min"});};
J.conversionsTemps=n=>{if(n<3){const h=R(1,4),m=R(0,59);return saisie(`<b>${h} h ${m} min</b> = combien de minutes ?`,h*60+m,`${h} × 60 + ${m} = ${h*60+m} min.`,{unite:"min"});}
  const x=P([1.5,2.5,0.25,0.75,3.5,1.25]);return choix(`<b>${N(x)} h</b> = ?`,`${Math.floor(x)} h ${x%1*60} min`,[`${Math.floor(x)} h ${Math.round(x%1*100)} min`,`${Math.floor(x)+1} h`,`${Math.floor(x)} h ${x%1*60+10} min`],`${N(x%1)} h = ${N(x%1)} × 60 min = ${x%1*60} min.`);};
J.aireRect=n=>{if(n===1){const L=R(2,6),l=R(2,5);let g=`<svg viewBox="0 0 ${L*20+4} ${l*20+4}" class="grille" aria-hidden="true">`;for(let i=0;i<L;i++)for(let j=0;j<l;j++)g+=`<rect x="${2+i*20}" y="${2+j*20}" width="20" height="20" fill="#CDE9D2" stroke="#2E7D4F"/>`;g+="</svg>";return saisie(`${g}Combien de carreaux recouvrent ce rectangle ?`,L*l,`${l} rangées de ${L} carreaux : ${L} × ${l} = ${L*l}.`);}
  if(n===2||Math.random()<.5){const L=R(3,15),l=R(2,L);return saisie(`Aire d'un rectangle de <b>${L} cm</b> sur <b>${l} cm</b> ?`,L*l,`${L} × ${l} = ${L*l} cm².`,{unite:"cm²"});}
  const b=R(2,12)*2,h=R(2,10);return saisie(`Aire d'un triangle de base <b>${b} cm</b> et de hauteur <b>${h} cm</b> ?`,b*h/2,`${b} × ${h} ÷ 2 = ${b*h/2} cm².`,{unite:"cm²"});};
J.airePerimetre=n=>{const L=R(3,9),l=R(2,L);const aire=Math.random()<.5;const ex=`Aire = ${L} × ${l} = ${L*l} cm² (une surface). Périmètre = 2 × (${L} + ${l}) = ${2*(L+l)} cm (un tour).`;return aire?choix(`${L===l?`Un carré mesure ${L} cm de côté`:`Un rectangle mesure ${L} cm sur ${l} cm`}. Que vaut <b>son aire</b> ?`,`${L*l} cm²`,[`${2*(L+l)} cm`,`${L*l} cm`,`${L+l} cm²`],ex):choix(`${L===l?`Un carré mesure ${L} cm de côté`:`Un rectangle mesure ${L} cm sur ${l} cm`}. Que vaut <b>son périmètre</b> ?`,`${2*(L+l)} cm`,[`${L*l} cm²`,`${L+l} cm`,`${2*(L+l)} cm²`],ex);};
J.angles=n=>{const T=[["l'angle formé par les aiguilles à 3 h","droit"],["le coin d'une feuille","droit"],["un angle plus petit qu'un angle droit","aigu"],["un angle plus grand qu'un angle droit mais plus petit qu'un angle plat","obtus"],["l'angle des aiguilles à 1 h","aigu"],["l'angle des aiguilles à 5 h","obtus"]];
  if(n===3){const a=R(5,175);const t=a<90?"aigu":a>90?"obtus":"droit";return choix(`Un angle de <b>${a}°</b> est…`,t,["aigu","obtus","droit","plat"],`Aigu : moins de 90°. Obtus : entre 90° et 180°.`);}
  const [q,r]=P(T);return choix(`Comment s'appelle ${q} ?`,r,["aigu","obtus","droit"],`Droit = comme le coin d'une feuille. Aigu : plus petit. Obtus : plus grand.`);};
J.volumes=n=>{const L=R(2,6),l=R(2,5),h=R(2,4);return saisie(n<3?`Une boîte contient <b>${L} cubes</b> en longueur, <b>${l}</b> en largeur et <b>${h}</b> étages. Combien de cubes en tout ?`:`Volume d'un pavé de ${L} cm × ${l} cm × ${h} cm ?`,L*l*h,`${L} × ${l} × ${h} = ${L*l*h}${n<3?" cubes":" cm³"}.`,{unite:n<3?"":"cm³"});};
J.notations=n=>{const T=[["[AB]","le segment d'extrémités A et B"],["(AB)","la droite passant par A et B"],["[AB)","la demi-droite d'origine A passant par B"],["AB","la longueur du segment [AB]"]];const k=n===1?R(0,1):R(0,3);const [s,d]=T[k];return choix(`Que désigne <b class="gros">${s}</b> ?`,d,T.filter((x,i)=>i!==k).map(x=>x[1]),`${s} : ${d}.`);};
J.droites=n=>{const T=[["Deux droites qui se coupent en formant un angle droit sont…","perpendiculaires"],["Deux droites qui ne se coupent jamais sont…","parallèles"],["Les rails d'un train sont…","parallèles"],["La marge et une ligne du cahier sont…","perpendiculaires"]];
  if(n===3&&Math.random()<.6)return choix(`Si (d1) ⊥ (d3) et (d2) ⊥ (d3), alors (d1) et (d2) sont…`,"parallèles",["perpendiculaires","sécantes"],`Deux droites perpendiculaires à une même troisième sont parallèles.`);
  const [q,r]=P(T);return choix(q,r,["parallèles","perpendiculaires"],`Perpendiculaires : angle droit. Parallèles : jamais de rencontre.`);};
J.polygones=n=>{const T=n===1?[["4 côtés égaux et 4 angles droits","carré"],["4 angles droits, mais des côtés pas tous égaux","rectangle"],["4 côtés égaux, mais pas d'angle droit","losange"],["3 côtés","triangle"]]:[["4 côtés égaux et 4 angles droits","carré"],["un triangle qui a seulement deux côtés égaux","triangle isocèle"],["un triangle avec trois côtés égaux","triangle équilatéral"],["un triangle avec un angle droit","triangle rectangle"],["4 côtés égaux, mais pas d'angle droit","losange"],["4 angles droits, des côtés opposés égaux mais pas tous égaux","rectangle"]];
  const [q,r]=P(T);return choix(`Comment s'appelle la figure : <b>${q}</b> ?`,r,T.map(x=>x[1]).concat(["parallélogramme","pentagone"]),`Le ${r} : ${q}.`);};
J.cercle=n=>{if(Math.random()<.5){const r=R(2,15);return saisie(`Un cercle a un rayon de <b>${r} cm</b>. Quel est son diamètre ?`,2*r,`Diamètre = 2 × rayon = ${2*r} cm.`,{unite:"cm"});}const d=R(2,15)*2;return saisie(`Un cercle a un diamètre de <b>${d} cm</b>. Quel est son rayon ?`,d/2,`Rayon = diamètre ÷ 2 = ${d/2} cm.`,{unite:"cm"});};
J.symetrie=n=>{const T=[["carré",4],["rectangle",2],["triangle équilatéral",3],["losange",2]];const [f,k]=P(T);if(n===1){const L=P(["A","H","M","T","O","X","V","U","W"]);const no=P(["F","G","J","L","N","P","R","S","Z"]);return choix(`Quelle lettre a un <b>axe de symétrie</b> ?`,L,[no,P(["F","G","J","L"]).replace(no,"Q"),"R"],`En pliant la lettre ${L} sur son axe, les deux moitiés se superposent.`);}
  if(n===3&&Math.random()<.5)return choix(`La symétrie axiale conserve…`,"les longueurs, les angles et les aires",["seulement les longueurs","rien du tout","seulement la position"],`Une figure et sa symétrique sont superposables : mêmes longueurs, angles et aires.`);
  return saisie(`Combien d'axes de symétrie a un <b>${f}</b> ?`,k,`Le ${f} a ${k} axes de symétrie.`);};
J.solides=n=>{const T=[["faces","cube",6],["arêtes","cube",12],["sommets","cube",8],["faces","pavé droit",6],["arêtes","pavé droit",12],["sommets","pavé droit",8]];const [e,s,k]=P(T);if(n>1&&Math.random()<.4){const O=[["une canette","cylindre"],["un dé","cube"],["un ballon","boule"],["un cornet de glace","cône"],["une boîte à chaussures","pavé droit"]];const [o,r]=P(O);return choix(`${o[0].toUpperCase()+o.slice(1)} a la forme d'…`,r,O.map(x=>x[1]),`${o} : ${r}.`);}
  return saisie(`Combien ${/^[aeiou]/.test(e)?"d’":"de "}<b>${e}</b> a un <b>${s}</b> ?`,k,`Cube et pavé droit : 6 faces, 12 arêtes, 8 sommets.`);};
J.reperage=n=>{const L="ABCDE";const x=R(0,3),y=R(1,3);const dx=R(1,4-x),dy=R(1,5-y);const nx=x+dx,ny=y+dy;const bon=`${L[nx]}${ny}`;const f=[`${L[x]}${ny}`,`${L[nx]}${y}`,`${L[x]}${y+dx<=5?y+dx:y}`,`${L[Math.max(0,x-dx)]}${ny}`].filter(v=>v!==bon);
  return choix(`Le robot est en <b>${L[x]}${y}</b>. Il avance de <b>${dx} case${dx>1?"s":""} vers la droite</b> puis de <b>${dy} case${dy>1?"s":""} vers le haut</b> (les lettres vont vers la droite, les chiffres vers le haut). Où arrive-t-il ?`,bon,f,`La lettre change quand on va à droite, le chiffre quand on monte : ${bon}.`);};
CIRE.jeuxMaths=J; CIRE.util={R,P,mel,N,choix,saisie,prenoms,fr};
})();
