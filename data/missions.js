/* Cire · Cycle 3 — Missions de la vraie vie : plusieurs compétences dans une même histoire.
   Les nombres changent à chaque partie. Chaque étape est rattachée à une compétence pour la répétition espacée. */
(function(){
const C=window.CIRE,{R,P,mel,N,choix,saisie,prenoms}=C.util;
const E=x=>N(x,2).replace(/,(\d)$/,",$10")+"\u00A0€";const c2=x=>Math.round(x*100)/100;
const hm=m=>`${Math.floor(m/60)%24} h ${String(m%60).padStart(2,"0")}`;
C.missions=[
{id:"gouter",icone:"🧁",titre:"Le goûter à 10 €",sous:"Additionner des prix, rendre la monnaie, partager",creer(){
  const art=mel([["un paquet de gâteaux",R(18,26)/10],["une brique de jus",R(9,15)/10],["des clémentines",R(15,24)/10],["une baguette",R(9,12)/10],["une tablette de chocolat",R(12,19)/10]]).slice(0,3);
  const tot=c2(art.reduce((t,a)=>t+a[1],0));const amis=P([3,4,5]);const parts=amis*R(2,3);
  return {intro:`Tu prépares le goûter de ta bande de copains avec un billet de <b>10 €</b>. Au magasin, tu prends : ${art.map(a=>`<b>${a[0]}</b> (${E(a[1])})`).join(", ")}.`,rappel:`💶 ${art.map(a=>`${a[0]} : ${E(a[1])}`).join(" · ")}`,etapes:[
  {comp:"m-addsous",et:2,q:saisie(`Combien coûte ton panier ?`,N(tot,2),`${art.map(a=>N(a[1],2)).join(" + ")} = ${N(tot,2)} €. On aligne les virgules.`,{clavier:"dec",unite:"€"})},
  {comp:"m-decimaux",et:1,q:choix(`As-tu assez avec 10 € ?`,tot<=10?"Oui":"Non",[tot<=10?"Non":"Oui"],`${E(tot)} ${tot<=10?"≤":">"} 10 €.`)},
  {comp:"m-addsous",et:2,q:saisie(`La caissière te rend la monnaie. Combien ?`,N(c2(10-tot),2),`10 − ${N(tot,2)} = ${N(c2(10-tot),2)} € (on peut compter en avançant jusqu'à 10).`,{clavier:"dec",unite:"€"})},
  {comp:"m-division",et:1,q:saisie(`Le paquet contient <b>${parts} gâteaux</b>. Vous êtes <b>${amis}</b> en comptant toi. Combien de gâteaux chacun, si tout le monde en a autant ?`,parts/amis,`${parts} ÷ ${amis} = ${parts/amis}.`)},
  {comp:"m-fractions",et:1,q:choix(`Quelle fraction du paquet as-tu mangée ?`,`1/${amis}`,[`${amis}/1`,`1/${parts}`,`${parts/amis}/${amis}`],`Le paquet est partagé en ${amis} parts égales et tu en as une : 1/${amis}.`)}]};}},
{id:"recette",icone:"🥞",titre:"Des crêpes pour toute la classe",sous:"Proportionnalité, conversions, durées",creer(){
  const k=P([2,3]);const f=P([200,250,300]),l=P([4,5])*100,o=P([3,4]);const deb=R(14,16)*60+P([0,15,30,45]);const rep=P([30,45,60]);
  return {intro:`La recette dit, pour <b>4 personnes</b> : <b>${f} g</b> de farine, <b>${l} mL</b> de lait et <b>${o} œufs</b>. Tu cuisines pour <b>${4*k} personnes</b>.`,rappel:`🥣 Pour 4 : ${f} g farine · ${l} mL lait · ${o} œufs`,etapes:[
  {comp:"m-proportionnalite",et:1,q:saisie(`Combien de farine pour ${4*k} personnes ?`,f*k,`${4*k} personnes, c'est ${k} fois plus : ${f} × ${k} = ${f*k} g.`,{unite:"g"})},
  {comp:"m-proportionnalite",et:1,q:saisie(`Et combien d'œufs ?`,o*k,`${o} × ${k} = ${o*k} œufs.`)},
  {comp:"m-masses",et:2,q:saisie(`Le lait : ${l} × ${k} = ${l*k} mL. Combien de <b>litres</b> est-ce ?`,N(l*k/1000,2),`1 L = 1 000 mL, donc ${l*k} mL = ${N(l*k/1000,2)} L.`,{clavier:"dec",unite:"L"})},
  {comp:"m-durees",et:1,q:choix(`La pâte doit reposer <b>${rep} min</b>. Tu la prépares à <b>${hm(deb)}</b>. À quelle heure peux-tu cuire ?`,hm(deb+rep),[hm(deb+rep+40),hm(deb+rep-10),`${Math.floor(deb/60)} h ${deb%60+rep}`].filter(x=>!/h (6\d|[7-9]\d)$/.test("")),`${hm(deb)} + ${rep} min = ${hm(deb+rep)}. Une heure, c'est 60 min.`)},
  {comp:"f-homophones",et:1,q:choix(`Sur la liste de courses : « Il faut acheter du lait … des œufs. »`,"et",["est"],`On peut dire « et puis » : c'est et.`)}]};}},
{id:"avion",icone:"✈️",titre:"Le voyage en avion",sous:"Horaires, durées, masses, lecture d'un tableau",creer(){
  const dep=R(7,15)*60+P([0,10,20,35,45]);const du=R(1,3)*60+P([5,15,25,40,50]);const vali=R(15,22),limite=23;const sac=R(5,9);
  const km=P([800,950,1200,1500]);
  return {intro:`Tu pars en vacances en avion avec ta famille. Le vol décolle à <b>${hm(dep)}</b> et dure <b>${Math.floor(du/60)} h ${String(du%60).padStart(2,"0")}</b>. La valise pèse <b>${vali} kg</b> et la compagnie accepte <b>${limite} kg</b> au maximum. L'avion va parcourir <b>${N(km)} km</b>.`,rappel:`🛫 Départ ${hm(dep)} · vol ${Math.floor(du/60)} h ${String(du%60).padStart(2,"0")} · valise ${vali} kg (max ${limite} kg)`,etapes:[
  {comp:"m-durees",et:2,q:choix(`À quelle heure l'avion atterrit-il ?`,hm(dep+du),[hm(dep+du+60),hm(dep+du-20),`${Math.floor((dep+du)/60)} h ${String((dep+du)%60+(((dep%60)+(du%60))>=60?40:10)).padStart(2,"0")}`],`${hm(dep)} + ${Math.floor(du/60)} h ${du%60} min : on ajoute les heures, puis les minutes (60 min = 1 h) → ${hm(dep+du)}.`)},
  {comp:"m-durees",et:1,q:saisie(`Le vol dure combien de <b>minutes</b> en tout ?`,du,`${Math.floor(du/60)} × 60 + ${du%60} = ${du} min.`,{unite:"min"})},
  {comp:"m-addsous",et:1,q:saisie(`Combien de kilos peux-tu encore ajouter dans la valise ?`,limite-vali,`${limite} − ${vali} = ${limite-vali} kg.`,{unite:"kg"})},
  {comp:"m-masses",et:1,q:saisie(`Ton sac à dos pèse <b>${sac} kg</b>. Combien de <b>grammes</b> ?`,sac*1000,`1 kg = 1 000 g → ${N(sac*1000)} g.`,{unite:"g"})},
  {comp:"m-longueurs",et:2,q:saisie(`${N(km)} km, cela fait combien de <b>mètres</b> ?`,km*1000,`1 km = 1 000 m → ${N(km*1000)} m.`,{unite:"m"})}]};}},
{id:"jardin",icone:"🌱",titre:"Le potager de l'école",sous:"Périmètre, aire, fractions, multiplication",creer(){
  const L=R(4,9),l=R(2,L-1);const prix=P([2,3,4]);const fr=P([2,4]);
  return {intro:`La classe crée un potager rectangulaire de <b>${L} m</b> de long et <b>${l} m</b> de large. Il faut une clôture tout autour, et de la terre pour toute la surface.`,rappel:`🟫 Potager : ${L} m × ${l} m`,etapes:[
  {comp:"m-longueurs",et:1,q:saisie(`Quelle longueur de clôture faut-il ?`,2*(L+l),`Périmètre = ${L} + ${l} + ${L} + ${l} = ${2*(L+l)} m.`,{unite:"m"})},
  {comp:"m-aires",et:2,q:saisie(`Quelle est l'aire du potager ?`,L*l,`Aire = ${L} × ${l} = ${L*l} m².`,{unite:"m²"})},
  {comp:"m-multiplication",et:1,q:saisie(`La clôture coûte <b>${prix} € le mètre</b>. Combien pour tout le tour ?`,2*(L+l)*prix,`${2*(L+l)} × ${prix} = ${2*(L+l)*prix} €.`,{unite:"€"})},
  {comp:"m-fractions",et:3,q:saisie(`On plante des tomates sur <b>1/${fr}</b> de la surface. Combien de m² ? (arrondi à l'unité si besoin)`,Math.round(L*l/fr),`${L*l} ÷ ${fr} = ${N(L*l/fr)}${Number.isInteger(L*l/fr)?"":" ≈ "+Math.round(L*l/fr)} m².`,{unite:"m²"})},
  {comp:"m-angles",et:1,q:choix(`Les coins du potager rectangulaire sont des angles…`,"droits",["aigus","obtus"],`Un rectangle a 4 angles droits.`)}]};}},
{id:"anniv",icone:"🎂",titre:"La fête d'anniversaire",sous:"Division, reste, multiples, durées",creer(){
  const inv=R(7,12);const bonbons=inv*R(4,7)+R(1,inv-1);const pizzas=P([3,4,5]);const debut=14*60+P([0,30]);const duree=P([150,165,180,195]);
  return {intro:`Tu fêtes ton anniversaire avec <b>${inv} invités</b>. Tu as un grand sac de <b>${bonbons} bonbons</b> et <b>${pizzas} pizzas</b> coupées en 8 parts. La fête commence à <b>${hm(debut)}</b>.`,rappel:`🎈 ${inv} invités · ${bonbons} bonbons · ${pizzas} pizzas en 8 parts`,etapes:[
  {comp:"m-division",et:2,q:saisie(`Chaque invité reçoit autant de bonbons. Combien chacun, au maximum ?`,Math.floor(bonbons/inv),`${bonbons} = ${inv} × ${Math.floor(bonbons/inv)} + ${bonbons%inv}.`)},
  {comp:"m-division",et:2,q:saisie(`Combien de bonbons restera-t-il pour toi ?`,bonbons%inv,`Le reste : ${bonbons%inv} (plus petit que ${inv}).`)},
  {comp:"m-multiplication",et:1,q:saisie(`Combien de parts de pizza en tout ?`,pizzas*8,`${pizzas} × 8 = ${pizzas*8} parts.`)},
  {comp:"m-durees",et:2,q:choix(`La fête dure <b>${Math.floor(duree/60)} h ${String(duree%60).padStart(2,"0")}</b>. À quelle heure finit-elle ?`,hm(debut+duree),[hm(debut+duree+30),hm(debut+duree-60),hm(debut+duree+15)],`${hm(debut)} + ${Math.floor(duree/60)} h ${duree%60} = ${hm(debut+duree)}.`)},
  {comp:"f-gn",et:1,q:choix(`Sur l'invitation : « Viens avec tes … préférées ! »`,"chaussures",["chaussure","chaussurent"],`« tes » est au pluriel : chaussures prend un s.`)}]};}},
{id:"rando",icone:"🥾",titre:"La randonnée",sous:"Lire une carte, distances, vitesse, décimaux",creer(){
  const e=[R(15,35)/10,R(15,35)/10,R(15,35)/10];const tot=c2(e[0]+e[1]+e[2]);const v=4;const eau=P([1.5,2]);
  return {intro:`Ta famille part en randonnée. Le chemin passe par trois étapes : <b>${N(e[0])} km</b> jusqu'au lac, <b>${N(e[1])} km</b> jusqu'à la cascade, puis <b>${N(e[2])} km</b> jusqu'au refuge. On marche à environ <b>${v} km par heure</b>.`,rappel:`🗺️ ${N(e[0])} km + ${N(e[1])} km + ${N(e[2])} km · ${v} km/h`,etapes:[
  {comp:"m-addsous",et:2,q:saisie(`Quelle est la longueur totale ?`,N(tot,1),`${N(e[0])} + ${N(e[1])} + ${N(e[2])} = ${N(tot,1)} km.`,{clavier:"dec",unite:"km"})},
  {comp:"m-decimaux",et:1,q:choix(`Quelle est l'étape la plus longue ?`,N(Math.max(...e)),[...new Set(e.map(x=>N(x)))].filter(x=>x!==N(Math.max(...e))).concat([N(Math.min(...e)/2)]),`On compare les unités, puis les dixièmes.`)},
  {comp:"m-proportionnalite",et:2,q:saisie(`En 2 heures, combien de km marche-t-on ?`,v*2,`${v} km en 1 h, donc ${v} × 2 = ${v*2} km en 2 h.`,{unite:"km"})},
  {comp:"m-masses",et:2,q:saisie(`Chacun emporte <b>${N(eau)} L</b> d'eau. Combien de <b>cL</b> ?`,eau*100,`1 L = 100 cL → ${eau*100} cL.`,{unite:"cL"})},
  {comp:"m-reperage",et:1,q:choix(`Sur la carte, le refuge est au nord du lac. Pour y aller, tu marches vers…`,"le haut de la carte",["le bas de la carte","la gauche de la carte"],`Sur une carte, le nord est en haut.`)}]};}}
];
})();
