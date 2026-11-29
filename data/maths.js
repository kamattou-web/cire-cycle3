/* Cire · Cycle 3 — Mathématiques
   Une compétence = une seule leçon, vue en entier du CM1 à la 6e, en trois étages.
   Étage 1 « Pour démarrer » (repère CM1), étage 2 « Plus loin » (repère CM2), étage 3 « Expert » (repère 6e).
   Référence : programmes de français et de mathématiques du cycle 3, BO n° 16 du 17 avril 2025 (Éduscol). */
window.CIRE = window.CIRE || {};
CIRE.maths = [
/* ───────────── NOMBRES ET CALCULS ───────────── */
{ id:"m-entiers", dom:"Nombres et calculs", icone:"🔢", titre:"Les grands nombres entiers",
  cles:["nombre entier","chiffre","unités","dizaines","centaines","mille","milliers","million","millions","milliard","classe","décomposer","décomposition","comparer","ranger","croissant","décroissant","écrire en lettres","numération","encadrer","valeur du chiffre","rang"],
  accroche:"Combien d'habitants dans ta ville ? Combien de kilomètres jusqu'à la Lune (384 400 km) ? Pour lire ces nombres, il suffit de connaître une seule règle.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Un nombre s'écrit avec <b>10 chiffres</b> : 0, 1, 2… 9. La <b>place</b> du chiffre donne sa valeur.</p>
<p>On range les chiffres par <b>paquets de trois</b>, de droite à gauche : la <b>classe des unités</b>, puis la <b>classe des mille</b>.</p>
<div class="ex">527 304 → <b>527</b> mille <b>304</b><br>Le 5 vaut 5 centaines de mille, soit 500 000.</div>
<p>On laisse un <b>petit espace</b> entre les classes : 527 304, pas 527304.</p>
<p><b>Comparer</b> : celui qui a le plus de chiffres est le plus grand. S'ils en ont autant, on compare chiffre par chiffre en partant de la gauche.</p>
<div class="ex">48 900 &lt; 51 200, car 4 dizaines de mille &lt; 5 dizaines de mille.</div>`},
  {t:"Plus loin", c:"CM2", h:`<p>Après les mille viennent les <b>millions</b>, puis les <b>milliards</b>. Chaque classe a toujours trois rangs : centaines, dizaines, unités.</p>
<div class="ex">2 <b>045</b> 300 000 → 2 milliards 45 millions 300 mille</div>
<p><b>Décomposer</b> : 3 207 = 3 × 1 000 + 2 × 100 + 7.</p>
<p><b>Chiffre ou nombre ?</b> Dans 3 207, le <b>chiffre</b> des centaines est 2, mais le <b>nombre</b> de centaines est 32.</p>`},
  {t:"Expert", c:"6e", h:`<p><b>Encadrer</b> un nombre : 47 380 est entre 47 000 et 48 000 (encadrement au millier).</p>
<p><b>Arrondir</b> : on garde le nombre le plus proche. 47 380 arrondi au millier → 47 000 (car 380 &lt; 500).</p>
<p>Écrire en lettres : <b>vingt</b> et <b>cent</b> prennent un « s » quand ils sont multipliés et terminent le nombre (quatre-vingts, deux cents), <b>mille</b> ne prend jamais de « s ». On met des traits d'union partout (règle de 1990) : deux-cent-quatre-vingts.</p>`}],
  retiens:"Je lis un nombre classe par classe, de gauche à droite : milliards, millions, mille, unités.",
  jeux:["entiersComparer","entiersValeur","entiersDecomposer","entiersArrondir"] },

{ id:"m-fractions", dom:"Nombres et calculs", icone:"🍕", titre:"Les fractions",
  cles:["fraction","fractions","numérateur","dénominateur","demi","tiers","quart","partage","part","droite graduée","fraction décimale","dixième","centième","égale","simplifier","quotient","fraction d'une quantité"],
  accroche:"Une pizza coupée en 8, tu en manges 3 parts : tu as mangé 3/8 de la pizza. Les fractions, c'est l'art du partage juste.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Une fraction dit <b>en combien de parts égales</b> on coupe, et <b>combien de parts</b> on prend.</p>
<div class="ex"><span class="frac"><i>3</i><i>8</i></span> → le <b>dénominateur</b> 8 : on coupe en 8 parts égales.<br>Le <b>numérateur</b> 3 : on prend 3 parts.</div>
<p>On lit : un demi (1/2), un tiers (1/3), un quart (1/4), trois cinquièmes (3/5)…</p>
<p>Quand le numérateur est <b>égal</b> au dénominateur, on a l'unité entière : 4/4 = 1.</p>
<p>Sur une <b>droite graduée</b>, on partage chaque unité en parts égales pour placer la fraction.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Une fraction peut être <b>plus grande que 1</b> : 7/4 = 4/4 + 3/4 = 1 + 3/4.</p>
<p>Les <b>fractions décimales</b> ont pour dénominateur 10, 100, 1 000 : 3/10 = trois dixièmes = 0,3.</p>
<p>Comparer avec le <b>même dénominateur</b> : on compare les numérateurs. 5/8 &gt; 3/8.</p>`},
  {t:"Expert", c:"6e", h:`<p>Une fraction est un <b>quotient</b> : 3/4, c'est le nombre qui multiplié par 4 donne 3, soit 3 ÷ 4 = 0,75.</p>
<p><b>Fractions égales</b> : on multiplie ou on divise le haut et le bas par le même nombre. 2/3 = 4/6 = 6/9.</p>
<p><b>Fraction d'une quantité</b> : 3/4 de 20 € = (20 ÷ 4) × 3 = 15 €.</p>
<p>Même numérateur : plus on coupe en parts nombreuses, plus chaque part est petite. 1/8 &lt; 1/5.</p>`}],
  retiens:"En bas, en combien de parts égales on coupe. En haut, combien de parts on prend.",
  jeux:["fracLire","fracUnite","fracComparer","fracQuantite"] },

{ id:"m-decimaux", dom:"Nombres et calculs", icone:"🪙", titre:"Les nombres décimaux",
  cles:["nombre décimal","décimaux","virgule","dixième","dixièmes","centième","centièmes","millième","millièmes","partie entière","partie décimale","intercaler","arrondir","comparer des décimaux"],
  accroche:"2,50 € pour un pain au chocolat, 1,45 m pour ta taille : la virgule sépare les unités entières des petits morceaux.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Un nombre décimal a une <b>partie entière</b> et une <b>partie décimale</b>, séparées par la virgule.</p>
<div class="ex">12,<b>7</b>5 → 12 unités, <b>7 dixièmes</b>, 5 centièmes</div>
<p>1 unité = 10 dixièmes = 100 centièmes. Donc 0,1 = 1/10 et 0,01 = 1/100.</p>
<p>Avec l'argent : 3,45 € = 3 € et 45 centimes, car 1 centime est un centième d'euro.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>On ajoute les <b>millièmes</b> : 0,001 = 1/1 000.</p>
<p><b>Comparer</b> : on compare d'abord les parties entières, puis les dixièmes, puis les centièmes…</p>
<div class="ex">Piège : 2,8 &gt; 2,75, car 8 dixièmes &gt; 7 dixièmes. Le nombre de chiffres ne compte pas !</div>
<p>On peut ajouter des zéros à droite sans changer le nombre : 2,8 = 2,80.</p>`},
  {t:"Expert", c:"6e", h:`<p>On va jusqu'aux <b>dix-millièmes</b> (0,0001).</p>
<p><b>Intercaler</b> : entre 3,4 et 3,5 il y a 3,45 (et une infinité d'autres nombres).</p>
<p><b>Arrondir</b> au dixième : 7,36 → 7,4 (car 6 centièmes ≥ 5) ; 7,32 → 7,3.</p>`}],
  retiens:"Je compare les décimaux rang par rang, jamais à la longueur.",
  jeux:["decComparer","decValeur","decFraction","decArrondir"] },

{ id:"m-addsous", dom:"Nombres et calculs", icone:"➕", titre:"Addition et soustraction",
  cles:["addition","additionner","somme","soustraction","soustraire","différence","retenue","poser","opération posée","calcul posé","plus","moins","total","reste"],
  accroche:"Tu as 50 € et tu achètes un jeu à 34 € : il te reste combien ? La soustraction répond.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Le résultat d'une addition est une <b>somme</b>, celui d'une soustraction une <b>différence</b>.</p>
<p>Pour poser, on aligne <b>les unités sous les unités</b>, les dizaines sous les dizaines…</p>
<p>On commence par la <b>droite</b>. Si on dépasse 9, on écrit les unités et on garde la <b>retenue</b>.</p>
<p><b>Vérifier</b> une soustraction : 50 − 34 = 16, car 16 + 34 = 50.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Avec des <b>décimaux</b>, on aligne les <b>virgules</b> les unes sous les autres.</p>
<div class="ex">  12,5<br>+ 3,75<br>= 16,25 (on peut écrire 12,50)</div>
<p>En calcul mental, on peut décomposer : 47 + 38 = 47 + 40 − 2 = 85.</p>`},
  {t:"Expert", c:"6e", h:`<p>L'ordre ne change pas une somme : 17 + 45 + 3 = 17 + 3 + 45 = 65. On regroupe ce qui fait des nombres ronds.</p>
<p>Une soustraction ne change pas si on ajoute le même nombre aux deux termes : 82 − 29 = 83 − 30 = 53.</p>
<p>Avant de calculer, on estime un <b>ordre de grandeur</b> : 398 + 205 ≈ 400 + 200 = 600.</p>`}],
  retiens:"J'aligne les unités (ou les virgules) et je commence par la droite.",
  jeux:["addEntiers","sousEntiers","addDec","mentalAdd"] },

{ id:"m-multiplication", dom:"Nombres et calculs", icone:"✖️", titre:"La multiplication",
  cles:["multiplication","multiplier","produit","table","tables de multiplication","fois","multiplier par 10","par 100","par 1000","poser une multiplication","double","triple"],
  accroche:"6 paquets de 8 cartes : au lieu de compter 8 + 8 + 8 + 8 + 8 + 8, on calcule 6 × 8 = 48.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Multiplier, c'est ajouter plusieurs fois le même nombre. Le résultat s'appelle le <b>produit</b>.</p>
<p>Les <b>tables</b> de 2 à 9 se savent par cœur : c'est la clé de tout le reste.</p>
<p>× 10 : chaque chiffre prend une valeur 10 fois plus grande. 37 × 10 = 370 ; 37 × 100 = 3 700.</p>
<p>Poser 243 × 26 : on calcule 243 × 6, puis 243 × 20 (on décale d'un rang), et on additionne.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Décimal × entier : on calcule sans la virgule, puis on la remet. 2,4 × 3 = 7,2.</p>
<p>× 10, 100, 1 000 avec un décimal : 3,25 × 10 = 32,5 ; 3,25 × 100 = 325.</p>
<p>L'ordre ne change pas le produit : 4 × 7 × 25 = 4 × 25 × 7 = 700.</p>`},
  {t:"Expert", c:"6e", h:`<p>Décimal × décimal : on multiplie sans les virgules, puis le résultat a <b>autant de chiffres après la virgule</b> que les deux nombres réunis.</p>
<div class="ex">1,5 × 0,4 → 15 × 4 = 60 → 2 chiffres après la virgule → 0,60 = 0,6</div>
<p>× 0,1 revient à ÷ 10 : 45 × 0,1 = 4,5.</p>
<p>Distributivité : 12 × 15 = 12 × 10 + 12 × 5 = 180.</p>`}],
  retiens:"Je sais mes tables par cœur, et × 10 fait glisser chaque chiffre d'un rang vers la gauche.",
  jeux:["tables","multPar10","multPosee","multDec"] },

{ id:"m-division", dom:"Nombres et calculs", icone:"➗", titre:"La division",
  cles:["division","diviser","quotient","reste","dividende","diviseur","division euclidienne","partager","combien de fois","diviser par 10","potence"],
  accroche:"35 bonbons pour 4 amis : chacun en a 8 et il en reste 3. Tu viens de faire une division.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Diviser, c'est <b>partager</b> en parts égales, ou chercher <b>combien de fois</b> un nombre entre dans un autre.</p>
<div class="ex">35 = (4 × 8) + 3<br>dividende 35, diviseur 4, <b>quotient</b> 8, <b>reste</b> 3</div>
<p>Le reste est toujours <b>plus petit que le diviseur</b>.</p>
<p>On pose la division (la potence) avec un diviseur à <b>un chiffre</b>, en s'aidant des tables.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>On divise par un nombre à <b>deux chiffres</b> : on estime avec les tables. 847 ÷ 23 : 23 × 3 = 69, 23 × 4 = 92 trop grand…</p>
<p>÷ 10, 100 : 4 500 ÷ 100 = 45.</p>
<p>On vérifie toujours : (diviseur × quotient) + reste = dividende.</p>`},
  {t:"Expert", c:"6e", h:`<p>On peut <b>continuer après la virgule</b> : 7 ÷ 4 = 1,75. On ajoute des zéros au dividende (7,00).</p>
<p>Décimal ÷ entier : 9,6 ÷ 3 = 3,2.</p>
<p>÷ 10 avec un décimal : 45,3 ÷ 10 = 4,53.</p>
<p><b>Critères</b> : un nombre est divisible par 2 s'il finit par 0, 2, 4, 6, 8 ; par 5 s'il finit par 0 ou 5 ; par 3 si la somme de ses chiffres est dans la table de 3 ; par 9 si elle est dans la table de 9.</p>`}],
  retiens:"Dividende = diviseur × quotient + reste, et le reste est plus petit que le diviseur.",
  jeux:["divEuclide","divTables","divPar10","criteres"] },

{ id:"m-multiples", dom:"Nombres et calculs", icone:"🧮", titre:"Multiples et diviseurs",
  cles:["multiple","multiples","diviseur","diviseurs","divisible","critère de divisibilité","nombre pair","nombre impair","table de"],
  accroche:"Des œufs vendus par boîtes de 6 : tu peux en acheter 6, 12, 18… jamais 10. Ce sont les multiples de 6.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Les <b>multiples</b> de 4 sont 0, 4, 8, 12, 16… : on les obtient en multipliant 4 par n'importe quel nombre entier, même au-delà de la table.</p>
<p>Un nombre <b>pair</b> est un multiple de 2 : il finit par 0, 2, 4, 6 ou 8.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Si 24 est un multiple de 6, alors 6 est un <b>diviseur</b> de 24 : la division tombe juste (reste 0).</p>
<p>Multiples de 5 : finissent par 0 ou 5. Multiples de 10 : finissent par 0.</p>`},
  {t:"Expert", c:"6e", h:`<p>Divisible par 3 : la somme des chiffres est un multiple de 3 (123 → 1 + 2 + 3 = 6 ✓).</p>
<p>Divisible par 9 : la somme des chiffres est un multiple de 9 (729 → 18 ✓).</p>
<p>Divisible par 4 : le nombre formé par les deux derniers chiffres est un multiple de 4 (316 → 16 ✓).</p>`}],
  retiens:"a est multiple de b ⇔ b est diviseur de a ⇔ a ÷ b tombe juste.",
  jeux:["criteres","multiplesTrouver"] },

{ id:"m-problemes", dom:"Nombres et calculs", icone:"🕵️", titre:"Résoudre un problème",
  cles:["problème","problèmes","énoncé","question","données","étapes","calcul","réponse","phrase réponse","résoudre","situation"],
  accroche:"Un problème, c'est une enquête : des indices (les données), une question, et un raisonnement pour arriver à la réponse.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<ol><li><b>Je lis</b> l'énoncé deux fois. Je me fais un film ou un schéma.</li><li><b>Je trouve la question</b> : qu'est-ce qu'on me demande ?</li><li><b>Je trie les données</b> utiles (attention aux pièges inutiles).</li><li><b>Je choisis l'opération</b> : réunir → +, enlever ou écart → −, plusieurs fois la même chose → ×, partager → ÷.</li><li><b>J'écris une phrase réponse</b> avec l'unité.</li></ol>`},
  {t:"Plus loin", c:"CM2", h:`<p>Problèmes <b>à étapes</b> : on cherche d'abord une question intermédiaire.</p>
<div class="ex">3 cahiers à 2,50 € et un stylo à 1,20 €. Combien en tout ?<br>Étape 1 : 3 × 2,50 = 7,50 €. Étape 2 : 7,50 + 1,20 = 8,70 €.</div>`},
  {t:"Expert", c:"6e", h:`<p>Avant de répondre, je <b>vérifie que c'est vraisemblable</b> : un élève ne mesure pas 15 m, un trajet à vélo ne dure pas 3 secondes.</p>
<p>J'écris tous les calculs dans une seule expression quand c'est possible : 3 × 2,50 + 1,20 (la multiplication se fait avant l'addition).</p>`}],
  retiens:"Je lis, je trouve la question, je trie, je calcule, je réponds par une phrase avec l'unité.",
  jeux:["problemes"] },

{ id:"m-proportionnalite", dom:"Nombres et calculs", icone:"🧁", titre:"La proportionnalité",
  cles:["proportionnalité","proportionnel","tableau de proportionnalité","recette","pourcentage","pourcentages","échelle","coefficient","prix au kilo","règle de trois","pour cent"],
  accroche:"Une recette de crêpes pour 4 demande 250 g de farine. Pour 8, il en faut le double : 500 g. C'est de la proportionnalité.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Deux grandeurs sont <b>proportionnelles</b> quand, si l'une est multipliée par 2, 3, 10…, l'autre l'est aussi.</p>
<div class="ex">1 baguette → 1,10 €<br>3 baguettes → 3,30 €</div>
<p>On peut aussi <b>additionner</b> : le prix de 5 baguettes = prix de 2 + prix de 3.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>On passe par l'<b>unité</b> : 4 croissants coûtent 4,80 €, donc 1 croissant coûte 1,20 €, donc 7 croissants coûtent 8,40 €.</p>
<p>Pourcentages simples : 50 % = la moitié, 25 % = le quart, 10 % = le dixième.</p>`},
  {t:"Expert", c:"6e", h:`<p>Dans un tableau de proportionnalité, on passe d'une ligne à l'autre en multipliant toujours par le même <b>coefficient</b>.</p>
<p>Appliquer un pourcentage : 20 % de 45 € = 45 × 20 ÷ 100 = 9 €.</p>
<p><b>Échelle</b> 1/100 000 : 1 cm sur la carte = 100 000 cm = 1 km en vrai.</p>`}],
  retiens:"Si l'un double, l'autre double. Je peux passer par l'unité.",
  jeux:["propRecette","propUnite","pourcentages"] },

{ id:"m-donnees", dom:"Nombres et calculs", icone:"📊", titre:"Tableaux et graphiques",
  cles:["tableau","graphique","diagramme","diagramme en barres","courbe","lire un tableau","données","axe","légende","diagramme circulaire"],
  accroche:"La météo de la semaine, les scores d'un match, le classement d'une course : les tableaux et graphiques racontent une histoire en un coup d'œil.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Pour <b>lire un tableau</b>, on croise une ligne et une colonne.</p><p>Pour un <b>diagramme en barres</b>, on lit le titre, puis ce que montrent les deux axes, puis la hauteur des barres.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>On peut <b>construire</b> un tableau ou un diagramme à partir d'une liste de données. On choisit une graduation adaptée.</p>`},
  {t:"Expert", c:"6e", h:`<p>Une <b>courbe</b> montre une évolution dans le temps (température heure par heure). Un <b>diagramme circulaire</b> montre des parts d'un tout.</p><p>On sait lire, mais aussi <b>interpréter</b> : quand est-ce que ça monte le plus vite ?</p>`}],
  retiens:"Titre, axes, unités, puis seulement les valeurs.",
  jeux:["donnees"] },

/* ───────────── GRANDEURS ET MESURES ───────────── */
{ id:"m-longueurs", dom:"Grandeurs et mesures", icone:"📏", titre:"Longueurs et périmètre",
  cles:["longueur","longueurs","mètre","centimètre","millimètre","kilomètre","décimètre","convertir","conversion","périmètre","tour","contour","mesurer","règle","cercle","rayon","diamètre"],
  accroche:"Combien de ruban pour faire le tour d'un cadre ? C'est son périmètre.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>L'unité principale est le <b>mètre</b> (m).</p>
<div class="ex">km · hm · dam · <b>m</b> · dm · cm · mm<br>chaque unité vaut <b>10 fois</b> la suivante</div>
<p>1 km = 1 000 m ; 1 m = 100 cm ; 1 cm = 10 mm.</p>
<p>Le <b>périmètre</b>, c'est la longueur du tour d'une figure : on additionne les côtés.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Formules : périmètre du <b>carré</b> = 4 × côté ; du <b>rectangle</b> = 2 × (longueur + largeur).</p>
<p>Convertir avec un tableau : 3,5 m = 350 cm.</p>
<p>On calcule toujours avec des longueurs <b>dans la même unité</b>.</p>`},
  {t:"Expert", c:"6e", h:`<p>Longueur d'un <b>cercle</b> = 2 × π × rayon, ou π × diamètre (π ≈ 3,14).</p>
<div class="ex">Cercle de rayon 5 cm : 2 × 3,14 × 5 ≈ 31,4 cm</div>
<p>Ne pas confondre périmètre (une longueur, en cm) et aire (une surface, en cm²).</p>`}],
  retiens:"Le périmètre, c'est le tour. Même unité partout avant de calculer.",
  jeux:["convLongueur","perimetre"] },

{ id:"m-masses", dom:"Grandeurs et mesures", icone:"⚖️", titre:"Masses et contenances",
  cles:["masse","masses","gramme","kilogramme","kilo","tonne","milligramme","contenance","litre","centilitre","millilitre","décilitre","peser","balance","capacité"],
  accroche:"Un paquet de farine de 1 kg, une bouteille de 1,5 L : les masses et les contenances sont partout dans la cuisine.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Les <b>masses</b> se mesurent en grammes (g) : 1 kg = 1 000 g ; 1 tonne = 1 000 kg.</p>
<p>Les <b>contenances</b> se mesurent en litres (L) : 1 L = 10 dL = 100 cL = 1 000 mL.</p>`},
  {t:"Plus loin", c:"CM2", h:`<div class="ex">kg · hg · dag · <b>g</b> · dg · cg · mg</div><p>On convertit avec le tableau, comme pour les longueurs : 2,5 kg = 2 500 g ; 75 cL = 0,75 L.</p>`},
  {t:"Expert", c:"6e", h:`<p>Lien avec les volumes : <b>1 L = 1 dm³</b> (un cube de 10 cm de côté contient un litre).</p><p>On choisit l'unité adaptée : on pèse une fourmi en mg, un camion en tonnes.</p>`}],
  retiens:"1 kg = 1 000 g ; 1 L = 100 cL = 1 000 mL.",
  jeux:["convMasse","convContenance"] },

{ id:"m-durees", dom:"Grandeurs et mesures", icone:"⏰", titre:"Heures et durées",
  cles:["heure","heures","minute","minutes","seconde","secondes","durée","durées","horaire","jour","semaine","siècle","calendrier","début","fin","combien de temps","horloge"],
  accroche:"Le film commence à 14 h 35 et dure 1 h 40 : à quelle heure finit-il ? Les durées ne se calculent pas comme les autres nombres.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>1 h = <b>60</b> min ; 1 min = <b>60</b> s ; 1 jour = 24 h.</p>
<p>Ne pas confondre un <b>horaire</b> (quelle heure il est) et une <b>durée</b> (combien de temps ça dure).</p>
<p>Pour trouver une heure de fin, on avance par étapes : 14 h 35 + 25 min = 15 h, puis + 1 h 15 = 16 h 15.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Calculer une durée : de 9 h 50 à 11 h 20 → 10 min jusqu'à 10 h, puis 1 h 20 → <b>1 h 30</b>.</p><p>1 siècle = 100 ans ; 1 an = 365 jours (366 les années bissextiles).</p>`},
  {t:"Expert", c:"6e", h:`<p>Convertir : 2,5 h = 2 h 30 min (0,5 h = la moitié de 60 min). Attention : 1,30 h n'est <b>pas</b> 1 h 30.</p><p>135 min = 2 h 15 min (135 = 2 × 60 + 15).</p>`}],
  retiens:"Une heure, c'est 60 minutes, pas 100. J'avance par étapes jusqu'à l'heure ronde.",
  jeux:["durees","conversionsTemps"] },

{ id:"m-aires", dom:"Grandeurs et mesures", icone:"🟩", titre:"Les aires",
  cles:["aire","aires","surface","centimètre carré","mètre carré","cm²","m²","km²","paver","quadrillage","formule de l'aire","aire du rectangle","aire du triangle","disque"],
  accroche:"Combien de carreaux pour couvrir le sol de ta chambre ? C'est son aire.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>L'<b>aire</b> mesure la place qu'occupe une surface.</p>
<p>On peut comparer deux surfaces en comptant combien de carreaux identiques les recouvrent.</p>
<p>Deux figures différentes peuvent avoir la <b>même aire</b> et des périmètres différents.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Unités : le <b>cm²</b> est un carré de 1 cm de côté, le <b>m²</b> un carré de 1 m de côté.</p>
<p>Aire du <b>rectangle</b> = longueur × largeur ; du <b>carré</b> = côté × côté.</p>
<div class="ex">Rectangle de 6 cm sur 4 cm : 6 × 4 = 24 cm²</div>`},
  {t:"Expert", c:"6e", h:`<p>Aire du <b>triangle</b> = base × hauteur ÷ 2.</p>
<p>Aire du <b>disque</b> = π × rayon × rayon.</p>
<p>Conversions : 1 m² = 100 dm² = 10 000 cm² (chaque unité vaut <b>100</b> fois la suivante).</p>`}],
  retiens:"L'aire, c'est la surface (en cm²). Rectangle : longueur × largeur.",
  jeux:["aireRect","airePerimetre"] },

{ id:"m-angles", dom:"Grandeurs et mesures", icone:"📐", titre:"Les angles",
  cles:["angle","angles","angle droit","angle aigu","angle obtus","équerre","rapporteur","degré","degrés","sommet","côtés de l'angle","gabarit"],
  accroche:"Le coin d'une feuille, les aiguilles d'une horloge à 3 h : ce sont des angles droits.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Un angle est formé par deux côtés qui partent d'un même point, le <b>sommet</b>.</p>
<p>On reconnaît un <b>angle droit</b> avec l'équerre.</p>
<p>La taille d'un angle ne dépend pas de la longueur de ses côtés.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Un angle <b>aigu</b> est plus petit qu'un angle droit ; un angle <b>obtus</b> est plus grand.</p><p>On peut reproduire un angle avec un gabarit.</p>`},
  {t:"Expert", c:"6e", h:`<p>On mesure les angles en <b>degrés</b> avec un <b>rapporteur</b> : angle droit = 90°, angle plat = 180°.</p><p>Aigu : entre 0° et 90°. Obtus : entre 90° et 180°.</p><p>On place le centre du rapporteur sur le sommet et le zéro sur un côté.</p>`}],
  retiens:"Droit = 90°, aigu plus petit, obtus plus grand.",
  jeux:["angles"] },

{ id:"m-volumes", dom:"Grandeurs et mesures", icone:"🧊", titre:"Les volumes",
  cles:["volume","volumes","cube","pavé","centimètre cube","cm³","dm³","m³","pavé droit","remplir"],
  accroche:"Combien de petits cubes pour remplir une boîte ? C'est son volume.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Le <b>volume</b> mesure la place qu'occupe un objet dans l'espace. On compare deux boîtes en comptant les cubes qui les remplissent.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Une boîte de 4 cubes de long, 3 de large, 2 de haut contient 4 × 3 × 2 = <b>24 cubes</b>.</p>`},
  {t:"Expert", c:"6e", h:`<p>Volume du <b>pavé droit</b> = longueur × largeur × hauteur (en cm³ si les longueurs sont en cm).</p><p>1 dm³ = 1 L ; 1 cm³ = 1 mL.</p>`}],
  retiens:"Volume du pavé : longueur × largeur × hauteur.",
  jeux:["volumes"] },

/* ───────────── ESPACE ET GÉOMÉTRIE ───────────── */
{ id:"m-vocabulaire", dom:"Espace et géométrie", icone:"✏️", titre:"Points, droites, segments",
  cles:["point","droite","segment","demi-droite","milieu","aligné","alignés","appartient","notation","tracer","longueur d'un segment"],
  accroche:"Une droite ne s'arrête jamais ; un segment, si. Tout le reste de la géométrie se construit avec ces mots-là.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Un <b>point</b> se nomme par une lettre majuscule : A.</p><p>Un <b>segment</b> [AB] a deux extrémités. Une <b>droite</b> (AB) est illimitée des deux côtés.</p><p>Des points <b>alignés</b> sont sur une même droite.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Le <b>milieu</b> d'un segment est le point du segment à égale distance des deux extrémités.</p>`},
  {t:"Expert", c:"6e", h:`<p>Une <b>demi-droite</b> [Ax) a une origine A et part à l'infini d'un côté.</p><p>Notations : AB (sans crochets) = la longueur du segment [AB]. A ∈ (d) : A appartient à la droite (d).</p>`}],
  retiens:"[AB] segment, (AB) droite, [AB) demi-droite, AB longueur.",
  jeux:["notations"] },

{ id:"m-droites", dom:"Espace et géométrie", icone:"⛙", titre:"Droites perpendiculaires et parallèles",
  cles:["perpendiculaire","perpendiculaires","parallèle","parallèles","équerre","se coupent","angle droit","sécantes"],
  accroche:"Les lignes d'un cahier sont parallèles ; la marge les coupe à angle droit : elle leur est perpendiculaire.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Deux droites <b>perpendiculaires</b> se coupent en formant un angle droit.</p><p>Deux droites <b>parallèles</b> ne se coupent jamais : l'écart entre elles reste le même.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>On trace une perpendiculaire avec l'<b>équerre</b>, une parallèle avec la règle et l'équerre (en traçant deux perpendiculaires).</p>`},
  {t:"Expert", c:"6e", h:`<p>Notations : (d) ⊥ (d') ; (d) // (d').</p><p>Si deux droites sont perpendiculaires à une même troisième, elles sont <b>parallèles</b> entre elles.</p><p>La distance d'un point à une droite se mesure sur la perpendiculaire.</p>`}],
  retiens:"Perpendiculaires : angle droit. Parallèles : jamais de rencontre.",
  jeux:["droites"] },

{ id:"m-polygones", dom:"Espace et géométrie", icone:"🔷", titre:"Triangles et quadrilatères",
  cles:["polygone","polygones","triangle","quadrilatère","carré","rectangle","losange","parallélogramme","triangle rectangle","triangle isocèle","triangle équilatéral","sommet","côté","diagonale","côtés"],
  accroche:"Un panneau « cédez le passage » est un triangle, une fenêtre un rectangle. Chaque figure a sa carte d'identité.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Un <b>polygone</b> est une figure fermée à côtés droits. Triangle : 3 côtés. Quadrilatère : 4 côtés.</p>
<ul><li><b>Carré</b> : 4 côtés égaux, 4 angles droits.</li><li><b>Rectangle</b> : 4 angles droits, côtés opposés égaux.</li><li><b>Losange</b> : 4 côtés égaux.</li></ul>`},
  {t:"Plus loin", c:"CM2", h:`<ul><li>Triangle <b>rectangle</b> : un angle droit.</li><li>Triangle <b>isocèle</b> : deux côtés égaux.</li><li>Triangle <b>équilatéral</b> : trois côtés égaux.</li></ul><p>Un carré est à la fois un rectangle et un losange.</p>`},
  {t:"Expert", c:"6e", h:`<p>Les <b>diagonales</b> : celles du rectangle ont même longueur ; celles du losange sont perpendiculaires ; celles du carré, les deux. Dans le <b>parallélogramme</b>, elles se coupent en leur milieu.</p><p>On sait construire ces figures avec règle, équerre et compas à partir d'un programme de construction.</p>`}],
  retiens:"Je reconnais une figure à ses côtés et à ses angles.",
  jeux:["polygones"] },

{ id:"m-cercle", dom:"Espace et géométrie", icone:"⭕", titre:"Le cercle",
  cles:["cercle","compas","centre","rayon","diamètre","disque","corde","arc"],
  accroche:"Tous les points d'un cercle sont à la même distance du centre. C'est pour ça qu'une roue tourne sans à-coups.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>On trace un cercle au <b>compas</b>. Le <b>centre</b> est la pointe, le <b>rayon</b> est l'écart du compas.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Le <b>diamètre</b> passe par le centre : il vaut <b>2 fois le rayon</b>.</p>`},
  {t:"Expert", c:"6e", h:`<p>Le cercle est l'ensemble des points situés à la même distance du centre. Le <b>disque</b> est la surface à l'intérieur.</p><p>Une <b>corde</b> relie deux points du cercle ; un <b>arc</b> est une portion du cercle.</p>`}],
  retiens:"Diamètre = 2 × rayon.",
  jeux:["cercle"] },

{ id:"m-symetrie", dom:"Espace et géométrie", icone:"🦋", titre:"La symétrie axiale",
  cles:["symétrie","symétrique","axe de symétrie","pliage","figure symétrique","médiatrice","miroir"],
  accroche:"Un papillon, un cœur découpé dans une feuille pliée : les deux moitiés se superposent par pliage.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Une figure a un <b>axe de symétrie</b> si, en la pliant le long de cet axe, les deux parties se superposent.</p><p>Sur quadrillage, on complète une figure en comptant les carreaux de chaque côté de l'axe.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Un carré a 4 axes de symétrie, un rectangle 2, un cercle une infinité.</p>`},
  {t:"Expert", c:"6e", h:`<p>La symétrie <b>conserve</b> les longueurs, les angles et les aires.</p><p>Le symétrique d'un point A est A' tel que l'axe soit la <b>médiatrice</b> de [AA'] (perpendiculaire en son milieu). On le construit à l'équerre ou au compas.</p>`}],
  retiens:"Plier sur l'axe : les deux parties se superposent.",
  jeux:["symetrie"] },

{ id:"m-solides", dom:"Espace et géométrie", icone:"🎲", titre:"Les solides",
  cles:["solide","solides","cube","pavé droit","prisme","pyramide","cylindre","cône","boule","sphère","face","faces","arête","arêtes","sommet","patron"],
  accroche:"Un dé est un cube, une boîte à chaussures un pavé droit, une canette un cylindre.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Un solide a des <b>faces</b>, des <b>arêtes</b> (où deux faces se rencontrent) et des <b>sommets</b>.</p><p>Le <b>cube</b> : 6 faces carrées, 12 arêtes, 8 sommets.</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>Le <b>pavé droit</b> : 6 faces rectangulaires, 12 arêtes, 8 sommets. On connaît aussi le prisme, la pyramide, le cylindre, le cône, la boule.</p><p>Un <b>patron</b> est la figure qu'on plie pour fabriquer le solide.</p>`},
  {t:"Expert", c:"6e", h:`<p>On reconnaît et on trace le patron d'un cube et d'un pavé droit, et on représente un pavé en perspective (les arêtes cachées en pointillés).</p>`}],
  retiens:"Cube et pavé : 6 faces, 12 arêtes, 8 sommets.",
  jeux:["solides"] },

{ id:"m-reperage", dom:"Espace et géométrie", icone:"🗺️", titre:"Se repérer et programmer un trajet",
  cles:["repérage","se repérer","plan","quadrillage","coordonnées","case","déplacement","programme","algorithme","scratch","carte","case départ"],
  accroche:"Aller de chez toi à l'école sur un plan, guider un robot case par case : c'est se repérer.",
  etages:[
  {t:"Pour démarrer", c:"CM1", h:`<p>Sur un quadrillage, une case se repère par une <b>lettre</b> et un <b>chiffre</b> (B3), comme à la bataille navale.</p><p>On décrit un trajet avec des instructions : avancer de 2, tourner à droite…</p>`},
  {t:"Plus loin", c:"CM2", h:`<p>On lit un plan avec sa légende, et on écrit un <b>programme</b> de déplacement (par exemple dans Scratch).</p>`},
  {t:"Expert", c:"6e", h:`<p>On utilise des boucles (répéter 4 fois : avancer 50, tourner de 90°) pour tracer une figure, et on se repère avec une échelle.</p>`}],
  retiens:"Lettre + chiffre pour une case, instructions précises pour un trajet.",
  jeux:["reperage"] }
];
