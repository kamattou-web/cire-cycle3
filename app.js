/* Cire · Cycle 3 — application. Tout reste sur l'appareil : aucun compte, aucun serveur. */
(function(){
"use strict";
const C=window.CIRE, U=C.util;
const $=s=>document.querySelector(s);
const main=$("#principal");
const CLE="cire-c3-v1";
const JOUR=86400000;
const INTERVALLES=[1,3,7,14,30]; /* jours : J+1, J+3, J+7, J+14, J+30 (espacement CIRE) */
const PAR_SERIE=8;

/* ───────── données locales ───────── */
const defaut=()=>({profil:{prenom:"",avatar:"🦊"},xp:0,jours:[],comp:{},sessions:[],reglages:{grand:false,contraste:false,sons:true,voix:""},v:1});
let S;try{S=Object.assign(defaut(),JSON.parse(localStorage.getItem(CLE)||"{}"));}catch(e){S=defaut();}
const sauver=()=>{try{localStorage.setItem(CLE,JSON.stringify(S));}catch(e){toast("Mémoire pleine : exporte une sauvegarde depuis l'espace parent.");}};
C.profil=S.profil;
const tout=()=>C.maths.map(c=>Object.assign({m:"maths"},c)).concat(C.francais.map(c=>Object.assign({m:"fr"},c)));
const parId=id=>tout().find(c=>c.id===id);
const etat=(id,n)=>((S.comp[id]||{})[n])||null;

/* ───────── typographie française ───────── */
const typo=h=>String(h).replace(/(^|>)([^<]+)/g,(m,a,t)=>a+t
  .replace(/ ([:;!?»])/g,"\u202F$1").replace(/« /g,"«\u202F").replace(/([^\s\u202F(«>])([;!?])(?=\s|$|<)/g,"$1\u202F$2")
  .replace(/'/g,"’"));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ───────── réglages visuels ───────── */
function appliquerReglages(){document.documentElement.classList.toggle("grand",!!S.reglages.grand);document.documentElement.classList.toggle("contraste",!!S.reglages.contraste);}
appliquerReglages();

/* ───────── sons ───────── */
let AC=null;
function son(type){if(!S.reglages.sons)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const notes=type==="bon"?[660,880]:type==="fin"?[523,659,784,1047]:[220,180];notes.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,AC.currentTime+i*.09);g.gain.exponentialRampToValueAtTime(.18,AC.currentTime+i*.09+.02);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+i*.09+.22);o.connect(g).connect(AC.destination);o.start(AC.currentTime+i*.09);o.stop(AC.currentTime+i*.09+.25);});}catch(e){}}

/* ───────── lecture à voix haute ───────── */
const TTS="speechSynthesis" in window;
let voixFr=[];
function chargerVoix(){if(!TTS)return;const pref=["Amélie","Audrey","Marie","Aurélie","Thomas","Google français"];voixFr=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang));voixFr.sort((a,b)=>{const s=v=>{const i=pref.findIndex(p=>v.name.includes(p));return (i<0?50:i)-(/premium|enhanced|améliorée|natural/i.test(v.name)?20:0)-(/fr-FR/i.test(v.lang)?5:0);};return s(a)-s(b);});}
if(TTS){chargerVoix();speechSynthesis.onvoiceschanged=chargerVoix;}
const texteBrut=h=>{const d=document.createElement("div");d.innerHTML=h;d.querySelectorAll(".frac").forEach(f=>{const i=f.querySelectorAll("i");f.textContent=` ${i[0].textContent} sur ${i[1].textContent} `;});d.querySelectorAll("svg").forEach(s=>s.remove());return d.textContent.replace(/\u202F/g," ").replace(/×/g," fois ").replace(/÷/g," divisé par ").replace(/ − /g," moins ").replace(/…/g," ... ").replace(/\s+/g," ").trim();};
function parler(txt,fin){if(!TTS){toast("La lecture à voix haute n'est pas disponible sur cet appareil.");return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang="fr-FR";u.rate=.95;const v=voixFr.find(v=>v.name===S.reglages.voix)||voixFr[0];if(v)u.voice=v;if(fin)u.onend=fin;speechSynthesis.speak(u);}
function lireBlocs(blocs,depart){if(!TTS){parler("");return;}let i=depart||0;const suiv=()=>{document.querySelectorAll(".lu").forEach(e=>e.classList.remove("lu"));if(i>=blocs.length)return;const b=blocs[i++];b.classList.add("lu");b.scrollIntoView({block:"center",behavior:"smooth"});parler(texteBrut(b.innerHTML),suiv);};suiv();}
const stopLecture=()=>{if(TTS)speechSynthesis.cancel();document.querySelectorAll(".lu").forEach(e=>e.classList.remove("lu"));};

/* ───────── utilitaires ───────── */
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("vu");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("vu"),2600);}
function majXP(){$("#xp").textContent="⭐ "+S.xp;}
const auj=()=>new Date().toISOString().slice(0,10);
function marquerJour(){const d=auj();if(!S.jours.includes(d)){S.jours.push(d);S.jours=S.jours.slice(-400);}}
function serie(){let n=0;const set=new Set(S.jours);const d=new Date();if(!set.has(auj()))d.setDate(d.getDate()-1);while(set.has(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1);}return n;}
function points(id){return [1,2,3].map(n=>{const e=etat(id,n);return `<i class="${e&&e.boite>=3?"e"+n:""}" title="Étage ${n}"></i>`;}).join("");}
function aRevoir(){const now=Date.now();const l=[];for(const id in S.comp)for(const n in S.comp[id]){const e=S.comp[id][n];if(e.prochain<=now){const c=parId(id);if(c)l.push({c,n:+n,e});}}return l.sort((a,b)=>a.e.prochain-b.e.prochain);}
function lienComp(c,sous){return `<button class="ligne-comp" data-go="#/c/${c.id}"><span class="emo" aria-hidden="true">${c.icone}</span><span class="txt"><b>${typo(c.titre)}</b><small>${sous||typo(c.dom)}</small></span><span class="points" aria-label="Étages maîtrisés">${points(c.id)}</span></button>`;}

/* ───────── navigation ───────── */
function aller(h){if(location.hash===h)rendre();else location.hash=h;}
window.addEventListener("hashchange",rendre);
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b){e.preventDefault();aller(b.dataset.go);}});
$("#retour").onclick=()=>{stopLecture();if(history.length>1)history.back();else aller("#/");};
$("#btnReglages").onclick=()=>aller("#/reglages");
function cadre(titre,retour){$("#titreBarre").textContent=titre;$("#retour").hidden=!retour;document.title=(titre==="Cire"?"Cire · Cycle 3":titre+" · Cire");majXP();window.scrollTo(0,0);}

function rendre(){stopLecture();main.onclick=null;document.onkeydown=null;const h=location.hash||"#/";const p=h.slice(2).split("/");
  if(!S.profil.cree&&p[0]!=="reglages")return accueilPremier();
  switch(p[0]){case "":return accueil();case "m":return matiere(p[1]);case "c":return competence(p[1]);case "j":return jeu(p[1],p[2]);case "defi":return defi();case "photo":return photo();case "cherche":return cherche();case "parent":return parent();case "reglages":return reglages();default:return accueil();}}

/* ───────── premier lancement ───────── */
function accueilPremier(){cadre("Bienvenue",false);const av=["🦊","🐼","🦄","🐯","🐸","🐙","🦉","🐬","🌟","🚀"];
  main.innerHTML=typo(`<div class="carte"><h2>Bienvenue dans Cire 👋</h2><p>Ici, tu trouves <b>tout le programme du CM1 à la 6e</b> : des leçons courtes et des jeux. Tu choisis ce que tu veux, quand tu veux.</p>
<label for="pn">Ton prénom (il reste sur cet appareil)</label><input id="pn" type="text" autocomplete="given-name" maxlength="20" placeholder="Ton prénom">
<label>Choisis ton compagnon</label><div class="avatars" id="avs">${av.map((a,i)=>`<button aria-pressed="${i===0}" data-av="${a}" aria-label="Compagnon ${a}">${a}</button>`).join("")}</div>
<p style="margin-top:20px"><button class="gros-btn primaire" id="go">C'est parti !</button></p></div>`);
  let a=av[0];$("#avs").onclick=e=>{const b=e.target.closest("[data-av]");if(!b)return;a=b.dataset.av;document.querySelectorAll("#avs button").forEach(x=>x.setAttribute("aria-pressed",x===b));};
  $("#go").onclick=()=>{S.profil.prenom=$("#pn").value.trim().slice(0,20);S.profil.avatar=a;S.profil.cree=Date.now();C.profil=S.profil;sauver();aller("#/");};}

/* ───────── accueil ───────── */
function accueil(){cadre("Cire",false);const rv=aRevoir();const sr=serie();const nom=S.profil.prenom?`, ${esc(S.profil.prenom)}`:"";
  main.innerHTML=typo(`<div class="bonjour"><span class="av" aria-hidden="true">${S.profil.avatar}</span><div><h2 style="margin:0">Salut${nom} !</h2><div class="serie">${sr?`🔥 ${sr} jour${sr>1?"s":""} de suite`:"Une petite séance de 10 minutes ?"}</div></div></div>
<p><button class="gros-btn photo" data-go="#/photo">📷 Mes devoirs en photo</button></p>
${rv.length?`<div class="carte revoir"><h3>⏰ À revoir aujourd'hui</h3><p class="petit">Juste des suggestions : c'est le bon moment pour que ça reste dans ta tête.</p>${rv.slice(0,4).map(x=>lienComp(x.c,`Étage ${x.n} · revu il y a ${Math.max(1,Math.round((Date.now()-x.e.dernier)/JOUR))} j`)).join("")}${rv.length>4?`<p class="petit">… et ${rv.length-4} autre${rv.length-4>1?"s":""}.</p>`:""}</div>`:""}
<div class="grille2" style="margin-top:12px">
<button class="matiere m-maths" data-go="#/m/maths"><span class="emo" aria-hidden="true">📐</span><span><b>Maths</b><small>${C.maths.length} compétences</small></span></button>
<button class="matiere m-fr" data-go="#/m/fr"><span class="emo" aria-hidden="true">📚</span><span><b>Français</b><small>${C.francais.length} compétences</small></span></button>
</div>
<div class="grille2" style="margin-top:12px">
<button class="gros-btn secondaire" data-go="#/defi">🎲 Défi mélangé</button>
<button class="gros-btn secondaire" data-go="#/cherche">🔎 Chercher une leçon</button>
</div>
<p style="text-align:center;margin-top:28px"><button class="lien-btn" data-go="#/parent">Espace parent</button></p>`);}

/* ───────── matière ───────── */
function matiere(m){const L=m==="fr"?C.francais:C.maths;cadre(m==="fr"?"Français":"Maths",true);let dom="",h="";
  for(const c of L){if(c.dom!==dom){dom=c.dom;h+=`<div class="dom">${typo(dom)}</div>`;}h+=lienComp(Object.assign({m},c),c.etages.map(e=>e.c).join(" · "));}
  main.innerHTML=`<p class="petit">${typo("Chaque compétence est vue une seule fois, en entier, en trois étages : Pour démarrer, Plus loin, Expert. Les pastilles se colorent quand un étage est maîtrisé.")}</p>`+h;}

/* ───────── compétence (leçon) ───────── */
function competence(id){const c=parId(id);if(!c)return aller("#/");cadre(c.titre,true);const fr=c.m==="fr";
  const jouable=n=>fr?c.ex.some(e=>e[0]===n):true;
  main.innerHTML=typo(`<div class="${fr?"fr-lecon":""}"><p><span class="puce ${fr?"fr":""}">${fr?"Français":"Maths"} · ${c.dom}</span></p>
<h2>${c.icone} ${c.titre}</h2>
<p class="accroche lisible">${c.accroche}</p>
<div class="lecture"><button id="lire">🔊 Écouter la leçon</button><button id="stop">⏹ Stop</button></div>
<p class="petit">Touche un paragraphe pour l'écouter à partir de là.</p>
${c.etages.map((e,i)=>`<details class="carte etage n${i+1}" ${i===0?"open":""}><summary><span>${["🌱","🌿","🌳"][i]} Étage ${i+1} · ${e.t}</span><span class="petit">${e.c}</span><span class="fl">›</span></summary><div class="contenu">${e.h}</div></details>`).join("")}
<p class="retiens lisible">${c.retiens}</p>
<h3>🎮 Je m'entraîne</h3>
<div class="jouer">${[1,2,3].map(n=>jouable(n)?`<button class="gros-btn ${fr?"fr-btn":"primaire"}" data-go="#/j/${c.id}/${n}">${["🌱","🌿","🌳"][n-1]} Étage ${n}</button>`:"").join("")}<button class="gros-btn secondaire" data-go="#/j/${c.id}/0">🔀 Tout mélanger</button></div></div>`);
  const blocs=()=>{const l=[main.querySelector(".accroche")];main.querySelectorAll("details[open] .contenu").forEach(d=>d.querySelectorAll(":scope > p, :scope > ul > li, :scope > ol > li, :scope > .ex").forEach(x=>l.push(x)));l.push(main.querySelector(".retiens"));return l;};
  $("#lire").onclick=()=>lireBlocs(blocs(),0);$("#stop").onclick=stopLecture;
  main.onclick=(e=>{const b=e.target.closest(".contenu p,.contenu li,.contenu .ex,.accroche,.retiens");if(!b||e.target.closest("summary"))return;const l=blocs();const i=l.indexOf(b);if(i>=0)lireBlocs(l,i);});}

/* ───────── fabrication des questions ───────── */
function questionsPour(c,n,nb){const out=[];
  if(c.m==="maths"){for(let i=0;i<nb;i++){const g=C.jeuxMaths[U.P(c.jeux)];const et=n||U.R(1,3);let q,k=0;do{q=g(et);k++;}while(k<6&&out.some(o=>o.q===q.q));q.et=et;q.comp=c.id;out.push(q);}}
  else{const n0=n||0;let pool=U.mel(c.ex.filter(e=>!n0||e[0]===n0));if(pool.length<5)pool=pool.concat(U.mel(c.ex.filter(e=>n0&&e[0]!==n0&&Math.abs(e[0]-n0)<=1))).slice(0,Math.max(pool.length,5));
    for(let i=0;i<Math.min(nb,pool.length);i++){const e=pool[i];out.push({type:"choix",q:e[1],rep:e[2],choix:U.mel([e[2],...e[3]]),expl:e[4],et:e[0],comp:c.id});}}
  return out;}

/* ───────── jeu ───────── */
function jeu(id,nStr){const c=parId(id);if(!c)return aller("#/");const n=+nStr||0;cadre(c.titre,true);
  lancer(questionsPour(c,n,PAR_SERIE),{titre:c.titre,fin:(res)=>{enregistrer(res,n);}, rejouer:"#/j/"+id+"/"+nStr, apres:"#/c/"+id});}
function defi(){cadre("Défi mélangé",true);const vus=Object.keys(S.comp).map(parId).filter(Boolean);
  let pool=vus.length>=3?vus:tout().filter(c=>c.m==="maths").slice(0,8).concat(C.francais.slice(0,4).map(c=>Object.assign({m:"fr"},c)));
  const qs=[];pool=U.mel(pool);for(let i=0;i<10;i++){const c=pool[i%pool.length];const et=Math.max(1,Math.min(3,vus.length?bestEtage(c.id):1));qs.push(questionsPour(c,et,1)[0]);}
  lancer(qs,{titre:"Défi mélangé",fin:res=>enregistrer(res,null),rejouer:"#/defi",apres:"#/"});}
function bestEtage(id){let b=1;for(const n of [1,2,3]){const e=etat(id,n);if(e&&e.boite>=2)b=Math.min(3,n+1);}return b;}

function lancer(qs,opt){let i=0,bons=0,combo=0,maxCombo=0;const res=[];const t0=Date.now();
  const affiche=()=>{const q=qs[i];let saisi="";
    main.innerHTML=`<div class="jeu-haut"><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="${qs.length}" aria-valuenow="${i}"><span style="width:${i/qs.length*100}%"></span></div><span class="combo" aria-live="polite">${combo>=2?"🔥×"+combo:""}</span></div>
<div class="carte"><p class="petit">${i+1} / ${qs.length}${qs.some(x=>x.comp!==qs[0].comp)?" · "+typo(parId(q.comp).titre):""} <button class="lien-btn" id="ecoute" aria-label="Écouter la question" style="float:right;padding:0 0 0 8px;text-decoration:none">🔊</button></p>
<div class="question" id="qq">${typo(q.q)}</div>
${q.type==="choix"?`<div class="choix" id="ch">${q.choix.map(x=>`<button data-v="${esc(x)}">${typo(esc(x))}</button>`).join("")}</div>`:
`<div class="saisie"><div class="ecran vide" id="ecran" aria-live="polite"></div>${q.unite?`<span class="unite">${esc(q.unite)}</span>`:""}</div>
<div class="clavier" id="kb">${["7","8","9","4","5","6","1","2","3"].map(k=>`<button data-k="${k}">${k}</button>`).join("")}<button data-k="${q.clavier==="dec"?",":"⌫"}" aria-label="${q.clavier==="dec"?"virgule":"effacer"}">${q.clavier==="dec"?",":"⌫"}</button><button data-k="0">0</button><button data-k="ok" class="ok" aria-label="Valider">✓</button>${q.clavier==="dec"?`<button data-k="⌫" aria-label="effacer" style="grid-column:span 3">⌫ Effacer</button>`:""}</div>`}
<div id="fb"></div></div>`;
    $("#ecoute").onclick=()=>parler(texteBrut($("#qq").innerHTML)+(q.type==="choix"?". Réponses : "+q.choix.join(", "):""));
    const repondre=v=>{const ok=norm(v)===norm(q.rep);if(ok){bons++;combo++;maxCombo=Math.max(maxCombo,combo);son("bon");}else{combo=0;son("ko");}
      res.push({comp:q.comp,et:q.et,ok});
      $("#fb").innerHTML=typo(`<div class="retour-msg ${ok?"bon":"faux"}"><b>${ok?U.P(["Bravo !","Exact !","Bien joué !","Parfait !","Yes !"]):"Pas tout à fait…"}</b>${ok?"":`La bonne réponse : <b style="display:inline">${esc(q.rep)}${q.unite?" "+esc(q.unite):""}</b><br>`}${q.expl}</div><p style="margin-top:12px"><button class="gros-btn primaire" id="suiv">${i+1<qs.length?"Continuer →":"Voir mon score"}</button></p>`);
      $("#suiv").focus();$("#suiv").onclick=()=>{i++;if(i<qs.length)affiche();else bilan();};$("#fb").scrollIntoView({block:"nearest",behavior:"smooth"});return ok;};
    if(q.type==="choix"){$("#ch").onclick=e=>{const b=e.target.closest("button");if(!b||$("#ch").dataset.fait)return;$("#ch").dataset.fait=1;const ok=repondre(b.dataset.v);b.classList.add(ok?"bon":"faux");if(!ok)[...$("#ch").children].forEach(x=>{if(norm(x.dataset.v)===norm(q.rep))x.classList.add("bon");});};}
    else{const ec=$("#ecran");let fini=false;const maj=()=>{ec.textContent=saisi;ec.classList.toggle("vide",!saisi);};
      const touche=k=>{if(fini)return;if(k==="ok"){if(!saisi)return;fini=true;const ok=repondre(saisi);ec.classList.add(ok?"bon":"faux");return;}if(k==="⌫")saisi=saisi.slice(0,-1);else if(k===","){if(!saisi.includes(","))saisi+=(saisi?",":"0,");}else if(saisi.replace(",","").length<10)saisi+=k;maj();};
      $("#kb").onclick=e=>{const b=e.target.closest("[data-k]");if(b)touche(b.dataset.k);};
      document.onkeydown=e=>{if(!$("#kb"))return document.onkeydown=null;if(/^[0-9]$/.test(e.key))touche(e.key);else if(e.key===","||e.key===".")touche(",");else if(e.key==="Backspace")touche("⌫");else if(e.key==="Enter"){if(fini&&$("#suiv"))$("#suiv").click();else touche("ok");}};}};
  const bilan=()=>{document.onkeydown=null;const dur=Math.round((Date.now()-t0)/1000);const ratio=bons/qs.length;const et=ratio>=.875?3:ratio>=.625?2:ratio>=.375?1:0;const gain=bons*10+maxCombo*2+(et===3?20:0);
    S.xp+=gain;marquerJour();S.sessions.push({d:Date.now(),t:opt.titre,bons,nb:qs.length,dur});S.sessions=S.sessions.slice(-500);opt.fin(res);sauver();son(et>=2?"fin":"ko");if(et===3)confettis();
    main.innerHTML=typo(`<div class="carte" style="text-align:center"><div class="etoiles" aria-label="${et} étoile${et>1?"s":""} sur 3">${[1,2,3].map(k=>`<span class="${k<=et?"":"off"}">⭐</span>`).join("")}</div>
<p class="score">${bons} / ${qs.length}</p><p>${["Ce n'est pas grave : relis la leçon, puis réessaie.","Bon début ! Encore une série et ça rentre.","Très bien ! Tu y es presque.","Excellent, c'est maîtrisé !"][et]}</p>
<p class="petit">+${gain} ⭐${maxCombo>=3?` · meilleure série : ${maxCombo} d'affilée`:""} · ${Math.max(1,Math.round(dur/60))} min</p></div>
<div class="grille2"><button class="gros-btn primaire" data-go="${opt.rejouer}" id="rej">🔁 Rejouer</button><button class="gros-btn secondaire" data-go="${opt.apres}">${opt.apres==="#/"?"🏠 Accueil":"📖 Revoir la leçon"}</button></div>`);
    $("#rej").onclick=e=>{e.stopPropagation();rendre();};};
  affiche();}
const norm=v=>String(v).toLowerCase().replace(/[\s\u202F\u00A0]/g,"").replace(/\./g,",").replace(/’/g,"'").replace(/,0+$/,"").replace(/(,\d*?)0+$/,"$1").replace(/^0+(?=\d)/,"");
function confettis(){const d=document.createElement("div");d.className="confetti";d.innerHTML=Array.from({length:24},()=>`<span style="left:${Math.random()*100}%;animation-delay:${Math.random()*.5}s">${U.P(["🎉","⭐","✨","🎊","💫"])}</span>`).join("");document.body.appendChild(d);setTimeout(()=>d.remove(),2400);}

/* répétition espacée : chaque compétence × étage a sa boîte (1 à 5) */
function enregistrer(res,n){const g={};res.forEach(r=>{const k=r.comp+"|"+(n||r.et);(g[k]=g[k]||{b:0,t:0});g[k].t++;if(r.ok)g[k].b++;});
  for(const k in g){const [id,et]=k.split("|");const r=g[k].b/g[k].t;S.comp[id]=S.comp[id]||{};const e=S.comp[id][et]||{boite:0,essais:0,reussis:0};
    e.essais+=g[k].t;e.reussis+=g[k].b;e.dernier=Date.now();e.dernierRatio=r;
    if(r>=.75)e.boite=Math.min(5,e.boite+1);else if(r<.5)e.boite=Math.max(1,e.boite-1);else e.boite=Math.max(1,e.boite);
    e.prochain=Date.now()+INTERVALLES[e.boite-1]*JOUR-3600000;S.comp[id][et]=e;}}

/* ───────── photo des devoirs ───────── */
let worker=null;
function photo(){cadre("Mes devoirs en photo",true);
  main.innerHTML=typo(`<div class="carte"><h2>📷 Mes devoirs en photo</h2><p>Prends en photo ton cahier de textes ou ta leçon. Cire lit le texte et te propose la bonne leçon et les bons jeux.</p>
<p class="petit">🔒 La photo reste sur cet appareil : elle n'est jamais envoyée.</p>
<label class="gros-btn photo" for="img" style="cursor:pointer">📸 Prendre la photo</label><input id="img" type="file" accept="image/*" capture="environment" hidden>
<p style="text-align:center"><button class="lien-btn" id="galerie">ou choisir une image</button></p>
<div id="zone"></div></div>`);
  $("#galerie").onclick=()=>{const i=$("#img");i.removeAttribute("capture");i.click();i.setAttribute("capture","environment");};
  $("#img").onchange=async e=>{const f=e.target.files[0];if(!f)return;const url=URL.createObjectURL(f);
    $("#zone").innerHTML=typo(`<img class="apercu" src="${url}" alt="Ta photo"><p id="etat">Je lis ta photo…</p><div class="barre-ocr"><span id="pb"></span></div>`);
    try{const img=await reduire(url);const txt=await ocr(img,p=>{$("#pb").style.width=Math.round(p*100)+"%";});proposer(txt);}
    catch(err){console.error(err);$("#zone").innerHTML+=typo(`<p>Je n'ai pas réussi à lire la photo. Choisis la leçon toi-même :</p>`)+rechercheHTML("");brancherRecherche();}};}
function reduire(url){return new Promise((ok,ko)=>{const im=new Image();im.onload=()=>{const m=1800;const k=Math.min(1,m/Math.max(im.width,im.height));const cv=document.createElement("canvas");cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);const x=cv.getContext("2d");x.filter="grayscale(1) contrast(1.3)";x.drawImage(im,0,0,cv.width,cv.height);ok(cv);};im.onerror=ko;im.src=url;});}
function chargerScript(src){return new Promise((ok,ko)=>{if(window.Tesseract)return ok();const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s);});}
async function ocr(canvas,prog){await chargerScript("ocr/tesseract.min.js");const base=new URL("ocr/",location.href).href;
  if(!worker){worker=await Tesseract.createWorker("fra",1,{workerPath:base+"worker.min.js",corePath:base,langPath:base,gzip:false,workerBlobURL:false,logger:m=>{if(m.status==="recognizing text")prog(m.progress);}});}
  const r=await worker.recognize(canvas);return r.data.text||"";}
const sansAccent=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g," ");
function correspondances(txt){const t=" "+sansAccent(txt).replace(/[^a-z0-9²³ ]+/g," ").replace(/\s+/g," ")+" ";
  return tout().map(c=>{let sc=0;for(const k of c.cles.concat([c.titre])){const kk=sansAccent(k).replace(/[^a-z0-9²³ ]+/g," ").trim();if(kk.length<3)continue;const re=new RegExp(" "+kk.replace(/ /g,"\\s?")+"s? ","g");const m=t.match(re);if(m)sc+=m.length*(1+kk.split(" ").length*.8)*(kk.length>5?1.3:1);}return {c,sc};}).filter(x=>x.sc>0).sort((a,b)=>b.sc-a.sc);}
function proposer(txt){const m=correspondances(txt).slice(0,3);
  $("#zone").innerHTML=$("#zone").querySelector(".apercu").outerHTML+typo(m.length?`<h3>Voilà ce que je te propose</h3>${m.map((x,i)=>`<div class="carte" style="margin:8px 0">${lienComp(x.c,i===0?"⭐ Le plus probable":"Possible aussi")}<div class="grille2"><button class="gros-btn secondaire" data-go="#/c/${x.c.id}">📖 La leçon</button><button class="gros-btn ${x.c.m==="fr"?"fr-btn":"primaire"}" data-go="#/j/${x.c.id}/0">🎮 Les jeux</button></div></div>`).join("")}<p><b>Ce n'est pas ça ?</b> Choisis toi-même :</p>`:`<p>Je n'ai pas reconnu de leçon dans la photo (l'écriture à la main est parfois difficile à lire). Choisis toi-même :</p>`)
  +rechercheHTML("")+(txt.trim()?`<details style="margin-top:12px"><summary class="petit">Ce que j'ai lu sur la photo</summary><div class="texte-lu">${esc(txt.trim())}</div></details>`:"");brancherRecherche();}

/* ───────── recherche ───────── */
const rechercheHTML=v=>`<input type="search" id="q" placeholder="Ex. : fractions, imparfait, périmètre…" value="${esc(v)}" aria-label="Chercher une leçon" autocomplete="off"><div id="res"></div>`;
function brancherRecherche(){const q=$("#q"),r=$("#res");const f=()=>{const v=sansAccent(q.value.trim());const l=v?tout().filter(c=>sansAccent(c.titre+" "+c.cles.join(" ")+" "+c.dom).includes(v)):[];r.innerHTML=v?(l.length?l.map(c=>lienComp(c)).join(""):`<p class="vide-msg">${typo("Rien trouvé. Essaie un autre mot !")}</p>`):"";};q.oninput=f;f();}
function cherche(){cadre("Chercher une leçon",true);main.innerHTML=`<h2>🔎 ${typo("Chercher une leçon")}</h2>`+rechercheHTML("");brancherRecherche();$("#q").focus();}

/* ───────── espace parent ───────── */
function parent(){cadre("Espace parent",true);const a=U.R(6,9),b=U.R(6,9);
  main.innerHTML=typo(`<div class="carte"><h2>Espace parent</h2><p>Pour entrer, combien font <b>${a} × ${b}</b> ?</p><input type="text" inputmode="numeric" id="pq" aria-label="Réponse"><p><button class="gros-btn primaire" id="pok">Entrer</button></p></div>`);
  const ok=()=>{if(+$("#pq").value===a*b)tableau();else toast("Ce n'est pas la bonne réponse.");};$("#pok").onclick=ok;$("#pq").onkeydown=e=>{if(e.key==="Enter")ok();};}
function stats(){const sem=Date.now()-7*JOUR;const ss=S.sessions.filter(s=>s.d>=sem);const acq=[],frag=[];
  for(const id in S.comp){const c=parId(id);if(!c)continue;for(const n in S.comp[id]){const e=S.comp[id][n];if(e.boite>=3)acq.push(`${c.titre} (étage ${n})`);else if(e.dernierRatio<.6)frag.push(`${c.titre} (étage ${n})`);}}
  return {ss,min:Math.round(ss.reduce((t,s)=>t+s.dur,0)/60),jours:new Set(ss.map(s=>new Date(s.d).toISOString().slice(0,10))).size,acq,frag,rv:aRevoir()};}
function texteBilan(){const s=stats();const nom=S.profil.prenom||"Mon enfant";
  return `Bilan Cire – semaine du ${new Date(Date.now()-6*JOUR).toLocaleDateString("fr-FR")} au ${new Date().toLocaleDateString("fr-FR")}\n${nom} : ${s.ss.length} séance${s.ss.length>1?"s":""} sur ${s.jours} jour${s.jours>1?"s":""}, ${s.min} min au total.\nAcquis : ${s.acq.length?s.acq.join(" ; "):"rien de nouveau"}.\nFragile : ${s.frag.length?s.frag.join(" ; "):"rien à signaler"}.\nÀ revoir : ${s.rv.length?s.rv.slice(0,6).map(x=>x.c.titre+" (étage "+x.n+")").join(" ; "):"rien pour l'instant"}.\nSéances : ${s.ss.slice(-12).map(x=>`${new Date(x.d).toLocaleDateString("fr-FR",{weekday:"short",day:"numeric"})} ${x.t} ${x.bons}/${x.nb}`).join(" · ")||"aucune"}`;}
function tableau(){const s=stats();
  main.innerHTML=typo(`<h2>📊 Cette semaine</h2><div class="stat"><div><b>${s.ss.length}</b><small>séances</small></div><div><b>${s.jours}</b><small>jours actifs</small></div><div><b>${s.min}</b><small>minutes</small></div></div>
<div class="carte"><h3>✅ Acquis</h3>${s.acq.length?`<ul>${s.acq.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<p class="vide-msg">Pas encore d'étage maîtrisé (3 séries réussies, espacées dans le temps).</p>`}</div>
<div class="carte"><h3>⚠️ Fragile</h3>${s.frag.length?`<ul>${s.frag.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<p class="vide-msg">Rien à signaler.</p>`}</div>
<div class="carte"><h3>⏰ À revoir</h3>${s.rv.length?s.rv.slice(0,8).map(x=>lienComp(x.c,"Étage "+x.n)).join(""):`<p class="vide-msg">Rien pour l'instant.</p>`}</div>
<p><button class="gros-btn primaire" id="partager">📤 Partager le bilan</button></p>
<div class="carte"><h3>💾 Sauvegarde</h3><p class="petit">Les progrès sont gardés seulement sur cet appareil. Exporte-les pour les garder ou les passer sur un autre appareil.</p>
<div class="grille2"><button class="gros-btn secondaire" id="exp">⬇️ Exporter</button><label class="gros-btn secondaire" for="imp" style="cursor:pointer">⬆️ Importer</label></div><input type="file" id="imp" accept="application/json,.json" hidden>
<p style="margin-top:16px"><button class="lien-btn" id="raz" style="color:var(--ko)">Tout effacer sur cet appareil</button></p></div>
<p class="petit">${typo("Méthode : chaque compétence est enseignée une seule fois, en entier, en trois étages. Les révisions sont proposées à J+1, J+3, J+7, J+14 puis J+30 selon les réussites, sans jamais être imposées. Contenus alignés sur les programmes du cycle 3, BO n° 16 du 17 avril 2025.")}</p>`);
  $("#partager").onclick=async()=>{const t=texteBilan();if(navigator.share){try{await navigator.share({title:"Bilan Cire",text:t});return;}catch(e){if(e.name==="AbortError")return;}}try{await navigator.clipboard.writeText(t);toast("Bilan copié : colle-le dans un message.");}catch(e){prompt("Copie ce bilan :",t);}};
  $("#exp").onclick=()=>{const b=new Blob([JSON.stringify(S,null,1)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=`cire-sauvegarde-${auj()}.json`;document.body.appendChild(a);a.click();a.remove();toast("Sauvegarde exportée.");};
  $("#imp").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{const d=JSON.parse(t);if(!d||!d.comp)throw 0;S=Object.assign(defaut(),d);C.profil=S.profil;sauver();appliquerReglages();toast("Sauvegarde importée.");tableau();}).catch(()=>toast("Ce fichier n'est pas une sauvegarde Cire."));};
  $("#raz").onclick=()=>{if(confirm("Effacer tous les progrès sur cet appareil ? C'est définitif.")){localStorage.removeItem(CLE);S=defaut();C.profil=S.profil;appliquerReglages();aller("#/");}};}

/* ───────── réglages ───────── */
function reglages(){cadre("Réglages",true);const av=["🦊","🐼","🦄","🐯","🐸","🐙","🦉","🐬","🌟","🚀"];
  main.innerHTML=typo(`<div class="carte"><label for="pn">Prénom</label><input id="pn" type="text" maxlength="20" value="${esc(S.profil.prenom)}">
<label>Compagnon</label><div class="avatars" id="avs">${av.map(a=>`<button aria-pressed="${a===S.profil.avatar}" data-av="${a}" aria-label="Compagnon ${a}">${a}</button>`).join("")}</div></div>
<div class="carte"><div class="interrupteur"><label for="rg" style="margin:0">Texte plus grand</label><input type="checkbox" id="rg" ${S.reglages.grand?"checked":""}></div>
<div class="interrupteur"><label for="rc" style="margin:0">Contraste renforcé</label><input type="checkbox" id="rc" ${S.reglages.contraste?"checked":""}></div>
<div class="interrupteur"><label for="rs" style="margin:0">Sons</label><input type="checkbox" id="rs" ${S.reglages.sons?"checked":""}></div>
<label for="rv">Voix de lecture</label><select id="rv">${voixFr.length?voixFr.map(v=>`<option ${v.name===S.reglages.voix?"selected":""}>${esc(v.name)}</option>`).join(""):"<option>Voix de l'appareil</option>"}</select>
<p><button class="gros-btn secondaire" id="test">🔊 Essayer la voix</button></p>
<p class="petit">Astuce iPad : Réglages › Accessibilité › Contenu énoncé › Voix › Français, pour télécharger une voix « améliorée » plus agréable.</p></div>
<p><button class="gros-btn primaire" id="ok">Enregistrer</button></p>
<p class="petit" style="text-align:center">Cire · Cycle 3 — gratuit, sans compte, hors ligne. Aucune donnée ne quitte l'appareil.</p>`);
  let a=S.profil.avatar;$("#avs").onclick=e=>{const b=e.target.closest("[data-av]");if(!b)return;a=b.dataset.av;document.querySelectorAll("#avs button").forEach(x=>x.setAttribute("aria-pressed",x===b));};
  $("#test").onclick=()=>{S.reglages.voix=$("#rv").value;parler("Bonjour ! Je lis tes leçons à voix haute.");};
  $("#ok").onclick=()=>{S.profil.prenom=$("#pn").value.trim().slice(0,20);S.profil.avatar=a;S.profil.cree=S.profil.cree||Date.now();S.reglages.grand=$("#rg").checked;S.reglages.contraste=$("#rc").checked;S.reglages.sons=$("#rs").checked;S.reglages.voix=$("#rv").value;C.profil=S.profil;sauver();appliquerReglages();toast("C'est enregistré.");aller("#/");};}

/* ───────── démarrage ───────── */
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost")){navigator.serviceWorker.register("sw.js").catch(()=>{});}
window.addEventListener("offline",()=>toast("Hors ligne : tout continue de marcher."));
rendre();
})();
