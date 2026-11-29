/* Cire · Cycle 3 — Diagnostic des erreurs typiques.
   Chaque question peut porter des « pièges » : une mauvaise réponse précise trahit une idée fausse connue.
   On l'explique, on la note pour le bilan, et on propose tout de suite un mini-exercice de remédiation. */
(function(){
const C=window.CIRE,J=C.jeuxMaths,{R,P,mel,N,choix,saisie,prenoms,fr}=C.util;
const nrm=v=>String(v).replace(/[\s\u202F\u00A0]/g,"").replace(/\./g,",");
const hm=m=>`${Math.floor(m/60)} h ${String(m%60).padStart(2,"0")}`;
/* ajoute les pièges ; les valeurs fausses identiques à la bonne réponse sont ignorées */
const avec=(q,pieges)=>{q.pieges=pieges.filter(p=>nrm(p.v)!==nrm(q.rep));return q;};
/* addition « sans retenue » : chaque colonne tronquée à son chiffre */
const NOMF={3:"tiers",4:"quarts",5:"cinquièmes",6:"sixièmes",8:"huitièmes",10:"dixièmes"};
const sansRetenue=(a,b)=>{const s=String(a).split("").reverse(),t=String(b).split("").reverse();let r="";const L=Math.max(s.length,t.length);for(let i=0;i<L;i++){const z=+(s[i]||0)+ +(t[i]||0);r=(i===L-1?z:z%10)+r;}return +r;};
/* soustraction « le plus petit au plus grand » dans chaque colonne */
const petitDuGrand=(a,b)=>{const s=String(a).split("").reverse(),t=String(b).split("").reverse();let r="";for(let i=0;i<s.length;i++)r=Math.abs(+(s[i]||0)-+(t[i]||0))+r;return +r;};

/* ── Remédiations : petits exercices très guidés, un par idée fausse ── */
const RM={};
RM.fracDenom=()=>{const b=R(3,6),d=b*2;return choix(`Coup de pouce 🍕 Une pizza coupée en <b>${b}</b>, une autre en <b>${d}</b>. Dans laquelle la part est la plus <b>grande</b> ?`,`celle coupée en ${b}`,[`celle coupée en ${d}`,"c'est pareil"],`Moins on coupe, plus les parts sont grosses : 1/${b} > 1/${d}.`);};
RM.fracSomme=()=>{const b=P([4,5,6,8]);const a=R(1,b-2),c=R(1,b-a-1);return choix(`Coup de pouce 🍕 Tu manges ${fr(a,b)} de pizza puis ${fr(c,b)}. Quelle part en tout ?`,`${a+c}/${b}`,[`${a+c}/${2*b}`,`${a*c}/${b}`],`Les parts restent des ${NOMF[b]} : on ajoute seulement les numérateurs, ${a} + ${c} = ${a+c}.`);};
RM.fracInverse=()=>{const b=R(4,8),a=R(1,b-1);return choix(`Coup de pouce : une tablette de chocolat de <b>${b} carrés</b>, tu en manges <b>${a}</b>. Quelle fraction ?`,`${a}/${b}`,[`${b}/${a}`,`${a}/${b+a}`],`En bas, en combien on a partagé (${b}). En haut, combien on en prend (${a}).`);};
RM.decLongueur=()=>{const a=R(1,9),bc=R(11,99);const x=+(a/10).toFixed(1),y=+(bc/100).toFixed(2);const bon=x>y?N(x):N(y);return choix(`Coup de pouce 🪙 Pense en centimes : quel est le plus grand ?<br><b class="gros">${N(x)} € ou ${N(y)} €</b>`,bon,[x>y?N(y):N(x),"c'est pareil"],`${N(x)} € = ${N(a*10)} centimes, ${N(y)} € = ${bc} centimes. Le nombre de chiffres ne compte pas.`);};
RM.retenue=()=>{const u1=R(5,9),u2=R(5,9),d=R(1,7);const a=d*10+u1,b=10+u2;return saisie(`Coup de pouce ➕ Calcule <b>${a} + ${b}</b>. Les unités font ${u1} + ${u2} = ${u1+u2} : j'écris ${(u1+u2)%10} et je <b>retiens 1</b> dizaine.`,a+b,`${u1+u2} unités = 1 dizaine et ${(u1+u2)%10} unités. Avec la retenue : ${a+b}.`);};
RM.emprunt=()=>{const a=R(3,9)*10+R(0,4),b=R(1,2)*10+R(5,9);return saisie(`Coup de pouce ➖ Calcule <b>${a} − ${b}</b>. Dans les unités, ${a%10} − ${b%10}, c'est impossible : je casse une dizaine (${a%10} devient ${a%10+10}).`,a-b,`On ne retourne jamais le calcul : ${a%10+10} − ${b%10} = ${a%10+10-b%10}. Résultat : ${a-b}.`);};
RM.virgule10=()=>{const a=R(11,99)/10;return saisie(`Coup de pouce ✖️ <b>${N(a)} × 10</b> : chaque chiffre devient 10 fois plus grand, il glisse d'un rang vers la gauche (on n'« ajoute pas un zéro » à la fin).`,N(a*10,1),`${N(a)} × 10 = ${N(a*10,1)}. Ajouter un zéro donnerait ${N(a)}0, qui vaut toujours ${N(a)} !`,{clavier:"dec"});};
RM.reste=()=>{const d=R(3,6),q=R(3,8);const D=d*q+R(1,d-1);return saisie(`Coup de pouce ➗ ${D} bonbons pour ${d} enfants. Après le partage, il en reste moins que ${d} (sinon on pourrait encore en donner un chacun). Combien en reste-t-il ?`,D%d,`${d} × ${q} = ${d*q}, ${D} − ${d*q} = ${D%d}. Le reste est toujours plus petit que le diviseur.`);};
RM.conversion=()=>{const x=R(2,9);return saisie(`Coup de pouce 📏 Dans 1 m, il y a 100 cm. Dans <b>${x} m</b>, combien de cm ?`,x*100,`${x} × 100 = ${x*100} cm. Une grande unité vers une petite : le nombre devient plus grand.`,{unite:"cm"});};
RM.heure=()=>{const h=R(9,16),m=R(35,55);const du=R(10,20)+ (60-m);return choix(`Coup de pouce ⏰ Il est <b>${hm(h*60+m)}</b>. Dans <b>${60-m} min</b>, quelle heure sera-t-il ?`,hm((h+1)*60),[`${h} h ${m+60-m}`,hm(h*60+m+40)],`Une heure = 60 minutes (pas 100) : ${m} + ${60-m} = 60 → ${hm((h+1)*60)}.`);};
RM.airePerim=()=>{const L=R(3,6),l=R(2,L);return choix(`Coup de pouce 🟩 Pour poser un tapis dans une chambre de ${L} m sur ${l} m, je dois connaître…`,"l'aire",["le périmètre"],`L'aire, c'est la surface à recouvrir (${L} × ${l} = ${L*l} m²). Le périmètre, c'est le tour (pour une plinthe).`);};
RM.minutes=()=>{const h=R(1,3);return saisie(`Coup de pouce ⏱️ 1 h = 60 min. Combien de minutes dans <b>${h} h</b> ?`,h*60,`${h} × 60 = ${h*60} min (pas ${h}00).`,{unite:"min"});};
RM.alignVirgule=()=>{const a=R(2,9),b=R(1,9)/10;return saisie(`Coup de pouce 🧾 <b>${a} € + ${N(b,2)} €</b>. Écris ${a} € comme ${a},00 € et aligne les virgules.`,N(a+b,2),`${a},00 + ${N(b,2)} = ${N(a+b,2)}. On aligne les virgules, pas les derniers chiffres.`,{clavier:"dec",unite:"€"});};
C.remedes=RM;

/* ── Versions « avec diagnostic » de certains générateurs ── */
J.fracLire=(old=>n=>{const q=old(n);const [a,b]=q.rep.split("/");if(b)avec(q,[{v:`${b}/${a}`,cle:"fraction-inversee",msg:"Tu as inversé numérateur et dénominateur. En bas : en combien de parts on coupe. En haut : combien on en colorie.",remede:"fracInverse"}]);return q;})(J.fracLire);
J.fracComparer=n=>{let a,b,c,d,ex,meme;if(n<3||Math.random()<.5){meme="den";b=d=R(3,12);a=R(1,b);c=R(1,b);while(c===a)c=R(1,b);ex="Même dénominateur : on compare les numérateurs.";}else{meme="num";a=c=R(1,4);b=R(a+1,10);d=R(a+1,10);while(d===b)d=R(a+1,10);ex="Même numérateur : plus on coupe en parts nombreuses, plus chaque part est petite.";}
  const s=a/b>c/d?">":"<";const q=choix(`Quel signe ?<br><b class="gros">${fr(a,b)} … ${fr(c,d)}</b>`,s,["<",">","="],ex);
  if(meme==="num")avec(q,[{v:s==="<"?">":"<",cle:"fraction-grand-denominateur",msg:"Idée fausse classique : « plus le dénominateur est grand, plus la fraction est grande ». C'est l'inverse : plus on coupe, plus les parts sont petites.",remede:"fracDenom"}]);
  return q;};
J.fracAdd=n=>{const b=P([3,4,5,6,8,10]);const a=R(1,b-2),c=R(1,b-a-1);return avec(choix(`Calcule : <b class="gros">${fr(a,b)} + ${fr(c,b)}</b>`,`${a+c}/${b}`,[`${a+c}/${2*b}`,`${a*c}/${b}`,`${a+c+1}/${b}`],`Même dénominateur : on garde ${b} et on ajoute les numérateurs. ${a} + ${c} = ${a+c}.`),[{v:`${a+c}/${2*b}`,cle:"fraction-ajoute-denominateurs",msg:`Tu as aussi ajouté les dénominateurs. Le dénominateur dit la taille des parts : des ${NOMF[b]} plus des ${NOMF[b]}, ça reste des ${NOMF[b]}.`,remede:"fracSomme"}]);};
J.decComparer=n=>{let a,b,piege=false;if(Math.random()<.6){const e=R(0,20);a=+(e+R(1,9)/10).toFixed(1);b=+(e+R(10,99)/100).toFixed(2);if(String(Math.round(b*100)%100).length===2&&Math.round(a*10)%10*10>Math.round(b*100)%100)piege=true;}else{a=+(R(0,200)/(n===1?10:100)).toFixed(2);b=+(R(0,200)/(n===1?10:100)).toFixed(2);}
  const s=a<b?"<":(a>b?">":"=");const q=choix(`Quel signe ?<br><b class="gros">${N(a)} … ${N(b)}</b>`,s,["<",">","="],`On compare la partie entière, puis les dixièmes, puis les centièmes. Le nombre de chiffres ne compte pas.`);
  if(piege)avec(q,[{v:"<",cle:"decimal-plus-long",msg:"Tu as pensé que le nombre le plus long est le plus grand. Mais 0,5 = 0,50 : compare les dixièmes d'abord.",remede:"decLongueur"}]);return q;};
J.addEntiers=n=>{const m=[9999,99999,999999][n-1];const a=R(100,m),b=R(100,m);return avec(saisie(`Calcule : <b class="gros">${N(a)} + ${N(b)}</b>`,a+b,`J'aligne les unités et je n'oublie pas les retenues : ${N(a+b)}.`),[{v:sansRetenue(a,b),cle:"oubli-retenue",msg:"Tu as oublié une ou plusieurs retenues : quand une colonne dépasse 9, on écrit les unités et on retient la dizaine.",remede:"retenue"}]);};
J.sousEntiers=(old=>n=>{const q=old(n);const m=String(q.expl).match(/Vérification : ([\d\u202F]+) \+ ([\d\u202F]+) = ([\d\u202F]+)/);if(m){const b=+m[2].replace(/\D/g,""),a=+m[3].replace(/\D/g,"");avec(q,[{v:petitDuGrand(a,b),cle:"soustraction-inverse",msg:"Dans une colonne, tu as enlevé le petit chiffre du grand, même quand il était en bas. Il faut casser une dizaine (emprunter).",remede:"emprunt"}]);}return q;})(J.sousEntiers);
J.multPar10=(old=>n=>{const q=old(n);const m=String(q.q).match(/([\d\u202F]+,\d+) × (10|100|1\u202F000)/);if(m){const z="0".repeat(m[2].replace(/\D/g,"").length-1);avec(q,[{v:m[1].replace(/\u202F/g,"")+z,cle:"zero-apres-virgule",msg:"Ajouter des zéros à la fin d'un nombre décimal ne change pas sa valeur. Ce sont les chiffres qui glissent vers la gauche.",remede:"virgule10"}]);}return q;})(J.multPar10);
J.divEuclide=(old=>n=>{const q=old(n);const m=String(q.expl).match(/= \(([\d]+) × ([\d]+)\) \+ ([\d]+)/);if(m&&/reste/i.test(q.q)){const d=+m[1],qq=+m[2],r=+m[3];if(qq>1)avec(q,[{v:r+d,cle:"reste-trop-grand",msg:`Ton reste est égal ou plus grand que ${d} : on pouvait encore donner une part de plus à chacun.`,remede:"reste"}]);}return q;})(J.divEuclide);
J.convLongueur=(old=>n=>{const q=old(n);const m=String(q.expl).match(/^1 (\w+) = ([\d\u202F]+) (\w+), donc ([\d\u202F,]+) \w+ =/);if(m){const f=+m[2].replace(/\D/g,""),x=+m[4].replace(/\u202F/g,"").replace(",",".");if(f>=100)avec(q,[{v:N(x*f/10,2).replace(/\u202F/g,""),cle:"conversion-facteur",msg:`Il manque un rang : 1 ${m[1]} = ${N(f)} ${m[3]}. Aide-toi du tableau de conversion, un chiffre par colonne.`,remede:"conversion"},{v:N(x/f,6).replace(/\u202F/g,""),cle:"conversion-sens",msg:"Tu as divisé au lieu de multiplier : d'une grande unité vers une petite, le nombre devient plus grand.",remede:"conversion"}]);}return q;})(J.convLongueur);
J.durees=(old=>n=>{const q=old(n);if(q.type==="choix"){const m=String(q.q).match(/(\d+) h (\d+)<\/b> et dure <b>(?:(\d+) h (\d+)|(\d+) min)/);if(m){const d=+m[1]*60+ +m[2];const du=m[5]?+m[5]:+m[3]*60+ +m[4];const fm=+m[2]+du%60;if(fm>=60&&fm<100){const faux=`${+m[1]+Math.floor(du/60)} h ${String(fm).padStart(2,"0")}`;q.choix[q.choix.findIndex(c=>c!==q.rep)]=faux;avec(q,[{v:faux,cle:"heure-base-100",msg:"Une heure, c'est 60 minutes, pas 100 : au-delà de 59 min, on passe à l'heure suivante.",remede:"heure"}]);}}}return q;})(J.durees);
J.conversionsTemps=(old=>n=>{const q=old(n);const m=String(q.q).match(/^<b>(\d+) h (\d+) min<\/b>/);if(m)avec(q,[{v:+m[1]*100+ +m[2],cle:"heure-base-100",msg:"1 h = 60 min, pas 100 min.",remede:"minutes"}]);return q;})(J.conversionsTemps);
J.airePerimetre=(old=>n=>{const q=old(n);const m=String(q.q).match(/(\d+) cm sur (\d+) cm/);if(m){const L=+m[1],l=+m[2];avec(q,/aire/.test(q.q)?[{v:`${2*(L+l)} cm`,cle:"aire-perimetre",msg:"Tu as calculé le périmètre (le tour). L'aire, c'est la surface : longueur × largeur, en cm².",remede:"airePerim"}]:[{v:`${L*l} cm²`,cle:"aire-perimetre",msg:"Tu as calculé l'aire (la surface). Le périmètre, c'est la longueur du tour.",remede:"airePerim"}]);}return q;})(J.airePerimetre);
J.addDec=(old=>n=>{const q=old(n);const m=String(q.q).match(/([\d\u202F]+,\d+)\s?(?:\u00A0)?€.*?([\d\u202F]+,\d+)/);if(m&&/\+|paie/.test(q.q)){const a=m[1].replace(/\u202F/g,""),b=m[2].replace(/\u202F/g,"");const [ae,ad]=a.split(","),[be,bd]=b.split(",");if(ad.length!==bd.length){const v=(+(ae+ad)+ +(be+bd));avec(q,[{v:String(v),cle:"virgule-non-alignee",msg:"Il faut aligner les virgules (et compléter par des zéros), pas les derniers chiffres.",remede:"alignVirgule"}]);}}return q;})(J.addDec);
/* le jeu fracAdd rejoint la compétence des fractions */
const cf=C.maths.find(c=>c.id==="m-fractions");if(cf&&!cf.jeux.includes("fracAdd"))cf.jeux.push("fracAdd");

/* ── Français (et autres matières à QCM) : règles de diagnostic sur la réponse choisie ── */
const paire=(x,y)=>(ch,rep)=>(ch===x&&rep===y)||(ch===y&&rep===x);
const H=(x,y,msg)=>({test:paire(x,y),cle:`homophone ${x}/${y}`,msg});
const fin=s=>s.toLowerCase().replace(/[.!?]$/,"");
C.diagQCM=[
  H("a","à","a ou à ? Si tu peux dire « avait », c'est le verbe avoir : a. Sinon, à (avec accent)."),
  H("et","est","et ou est ? Si tu peux dire « était », c'est est. Si tu peux dire « et puis », c'est et."),
  H("son","sont","son ou sont ? « sont » se remplace par « étaient » ; « son » par « mon »."),
  H("on","ont","on ou ont ? « ont » se remplace par « avaient » ; « on » par « il »."),
  H("ces","ses","ces ou ses ? « ses » veut dire « les siens » ; « ces » montre (ces livres-là)."),
  H("ce","se","ce ou se ? « se » va avec un verbe (il se lave) ; « ce » va avec un nom ou « ce que »."),
  H("ou","où","ou ou où ? « ou » se remplace par « ou bien » ; « où » parle d'un lieu ou d'un moment."),
  H("la","là","la ou là ? « là » indique un lieu (ici) ; « la » va devant un nom."),
  H("c'est","s'est","c'est ou s'est ? « s'est » va avec un verbe : il s'est lavé (il se lave). « c'est » = cela est."),
  H("peu","peut","peu ou peut ? « peut » se remplace par « pouvait »."),
  H("mes","mais","mes ou mais ? « mais » se remplace par « pourtant »."),
  {test:(ch,rep)=>/é(e?s?)$/.test(fin(rep))&&fin(ch)===fin(rep).replace(/é(e?s?)$/,"er")||/er$/.test(fin(rep))&&fin(ch)===fin(rep).replace(/er$/,"é"),cle:"é ou er",msg:"-é ou -er ? Remplace par « vendre / vendu » : si « vendu » marche, écris -é ; si « vendre » marche, écris -er."},
  {test:(ch,rep)=>{const a=fin(ch),b=fin(rep);return a!==b&&a.replace(/(ent|es|s|x|e|t)$/,"")===b.replace(/(ent|es|s|x|e|t)$/,"")&&/^[a-zàâçéèêëîïôûùüÿœ]+$/.test(a+b);},cle:"accord (terminaison)",msg:"La bonne base, mais pas la bonne terminaison : cherche le mot qui commande (le sujet ou le nom chef du groupe) et vérifie s'il est au pluriel ou au féminin."},
  {test:(ch,rep)=>/ai$/.test(fin(rep))&&fin(ch)===fin(rep)+"s"||/ais$/.test(fin(rep))&&fin(ch)===fin(rep).slice(0,-1),cle:"passé simple ou imparfait",msg:"-ai ou -ais ? Pour les verbes en -er, à la 1re personne, le passé simple finit par -ai (je chantai), l'imparfait par -ais (je chantais)."},
];
C.diagnostiquerQCM=(choisi,rep)=>{const a=String(choisi).trim(),b=String(rep).trim();for(const d of C.diagQCM){try{if(d.test(a,b))return d;}catch(e){}}return null;};
})();
