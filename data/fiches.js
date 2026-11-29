/* Fiches de révision : une par leçon, tirées des leçons relues. */
window.CIRE=window.CIRE||{};
CIRE.fiches={
"m-entiers": {
"def": [
[
"Chiffre",
"Un des 10 signes : 0, 1, 2… 9. Sa place (son rang) donne sa valeur."
],
[
"Classe",
"Un paquet de trois chiffres : unités, mille, millions, milliards."
]
],
"regles": [
"On range les chiffres par paquets de trois, de droite à gauche, avec un petit espace : 527 304.",
"Chaque classe a trois rangs : centaines, dizaines, unités.",
"Comparer : celui qui a **le plus de chiffres** est le plus grand ; sinon on compare chiffre par chiffre **en partant de la gauche**.",
"Décomposer : 3 207 = 3 × 1 000 + 2 × 100 + 7.",
"Arrondir : on garde le nombre le plus proche. 47 380 → 47 000 au millier (380 < 500).",
"Vingt et cent prennent un « s » s'ils sont multipliés et terminent le nombre (quatre-vingts) ; mille, jamais."
],
"methode": {
"titre": "Pour lire un grand nombre",
"etapes": [
"Je fais des paquets de trois chiffres en partant de la droite.",
"Je nomme chaque classe : milliards, millions, mille, unités.",
"Je lis classe par classe, de gauche à droite."
]
},
"piege": "Chiffre ou nombre ? Dans 3 207, le **chiffre** des centaines est 2, mais le **nombre** de centaines est 32.",
"exemple": {
"enonce": "Lis 2 045 300 000.",
"solution": [
"Classes : 2 | 045 | 300 | 000.",
"On lit : **2 milliards 45 millions 300 mille**."
]
}
},
"m-fractions": {
"def": [
[
"Dénominateur",
"Le nombre du bas : en combien de parts égales on coupe."
],
[
"Numérateur",
"Le nombre du haut : combien de parts on prend."
]
],
"regles": [
"Les parts doivent être **égales**.",
"Numérateur = dénominateur : c'est l'unité entière, 4/4 = 1.",
"Une fraction peut dépasser 1 : 7/4 = 4/4 + 3/4 = 1 + 3/4.",
"Fraction décimale : 3/10 = trois dixièmes = 0,3.",
"Fractions égales : on multiplie ou on divise le haut et le bas par le même nombre. 2/3 = 4/6 = 6/9.",
"Une fraction est un quotient : 3/4 = 3 ÷ 4 = 0,75."
],
"methode": {
"titre": "Pour prendre une fraction d'une quantité",
"etapes": [
"Je divise la quantité par le dénominateur.",
"Je multiplie le résultat par le numérateur."
]
},
"piege": "Avec le même numérateur, plus on coupe en parts nombreuses, plus chaque part est **petite** : 1/8 < 1/5, même si 8 > 5.",
"exemple": {
"enonce": "Combien font 3/4 de 20 € ?",
"solution": [
"20 ÷ 4 = 5.",
"5 × 3 = 15.",
"3/4 de 20 € = **15 €**."
]
}
},
"m-decimaux": {
"def": [
[
"Nombre décimal",
"Un nombre avec une partie entière et une partie décimale, séparées par la virgule."
]
],
"regles": [
"Après la virgule : dixièmes, centièmes, millièmes, dix-millièmes.",
"1 unité = 10 dixièmes = 100 centièmes : 0,1 = 1/10 ; 0,01 = 1/100 ; 0,001 = 1/1 000.",
"On peut ajouter des zéros à droite sans changer le nombre : 2,8 = 2,80.",
"Entre 3,4 et 3,5, il y a 3,45 (et une infinité d'autres nombres).",
"3,45 € = 3 € et 45 centimes (1 centime = un centième d'euro)."
],
"methode": {
"titre": "Pour comparer deux décimaux",
"etapes": [
"Je compare les parties entières.",
"Si elles sont égales, je compare les dixièmes.",
"Puis les centièmes, et ainsi de suite."
]
},
"piege": "Le nombre de chiffres ne compte pas ! 2,8 > 2,75, car 8 dixièmes > 7 dixièmes.",
"exemple": {
"enonce": "Arrondis 7,36 et 7,32 au dixième.",
"solution": [
"7,36 : 6 centièmes ≥ 5, donc **7,4**.",
"7,32 : 2 centièmes < 5, donc **7,3**."
]
}
},
"m-addsous": {
"def": [
[
"Somme",
"Le résultat d'une addition."
],
[
"Différence",
"Le résultat d'une soustraction."
]
],
"regles": [
"On aligne les unités sous les unités (ou **les virgules** sous les virgules).",
"On commence par la droite et on n'oublie pas les **retenues**.",
"L'ordre ne change pas une somme : 17 + 45 + 3 = 17 + 3 + 45 = 65.",
"Une soustraction ne change pas si on ajoute le même nombre aux deux termes : 82 − 29 = 83 − 30 = 53.",
"On estime d'abord : 398 + 205 ≈ 400 + 200 = 600."
],
"methode": {
"titre": "Pour vérifier une soustraction",
"etapes": [
"Je calcule : 50 − 34 = 16.",
"J'ajoute le résultat au nombre enlevé : 16 + 34 = 50.",
"Je retrouve le premier nombre : c'est juste."
]
},
"piege": "Avec des décimaux, on aligne les **virgules**, pas les derniers chiffres : 12,5 se pose comme 12,50 au-dessus de 3,75.",
"exemple": {
"enonce": "Calcule 12,5 + 3,75.",
"solution": [
"J'aligne les virgules : 12,50 + 3,75.",
"Résultat : **16,25**."
]
}
},
"m-multiplication": {
"def": [
[
"Produit",
"Le résultat d'une multiplication."
]
],
"regles": [
"Multiplier, c'est ajouter plusieurs fois le même nombre : 6 × 8 = 48.",
"Les tables de 2 à 9 se savent **par cœur**.",
"× 10 : chaque chiffre glisse d'un rang vers la gauche. 37 × 10 = 370 ; 3,25 × 100 = 325.",
"× 0,1 revient à ÷ 10 : 45 × 0,1 = 4,5.",
"L'ordre ne change pas le produit : 4 × 7 × 25 = 4 × 25 × 7 = 700.",
"Distributivité : 12 × 15 = 12 × 10 + 12 × 5 = 180."
],
"methode": {
"titre": "Pour poser 243 × 26",
"etapes": [
"Je calcule 243 × 6 = 1 458.",
"Je calcule 243 × 20 = 4 860 (je décale d'un rang).",
"J'additionne : 1 458 + 4 860 = 6 318."
]
},
"piege": "Décimal × décimal : le résultat a autant de chiffres après la virgule que **les deux nombres réunis**, pas qu'un seul.",
"exemple": {
"enonce": "Calcule 1,5 × 0,4.",
"solution": [
"Sans les virgules : 15 × 4 = 60.",
"1 + 1 = 2 chiffres après la virgule : 0,60.",
"1,5 × 0,4 = **0,6**."
]
}
},
"m-division": {
"def": [
[
"Diviser",
"Partager en parts égales, ou chercher combien de fois un nombre entre dans un autre."
]
],
"regles": [
"Dividende = diviseur × quotient + reste.",
"Le reste est **toujours plus petit que le diviseur**.",
"÷ 10, 100 : 4 500 ÷ 100 = 45 ; 45,3 ÷ 10 = 4,53.",
"On peut continuer après la virgule en ajoutant des zéros : 7 ÷ 4 = 1,75.",
"Divisible par 2 : finit par 0, 2, 4, 6, 8 ; par 5 : finit par 0 ou 5 ; par 3 (ou 9) : la somme des chiffres est dans la table de 3 (ou 9)."
],
"methode": {
"titre": "Pour diviser par un nombre à deux chiffres",
"etapes": [
"J'estime avec les tables : 23 × 3 = 69, 23 × 4 = 92 trop grand.",
"Je pose la division et je descends les chiffres un par un.",
"Je vérifie : (diviseur × quotient) + reste = dividende."
]
},
"piege": "Si le reste est plus grand que le diviseur, le quotient est trop petit : on peut encore mettre une part de plus.",
"exemple": {
"enonce": "35 bonbons pour 4 amis : combien chacun, et combien en reste-t-il ?",
"solution": [
"35 = (4 × 8) + 3.",
"Quotient 8, reste 3 (et 3 < 4).",
"Chacun a **8 bonbons**, il en reste **3**."
]
}
},
"m-multiples": {
"def": [
[
"Multiple",
"Les multiples de 4 sont 0, 4, 8, 12, 16… : 4 multiplié par un nombre entier."
],
[
"Diviseur",
"6 est un diviseur de 24 : 24 ÷ 6 tombe juste (reste 0)."
]
],
"regles": [
"a est multiple de b ⇔ b est diviseur de a ⇔ a ÷ b tombe juste.",
"Pair = multiple de 2 : finit par 0, 2, 4, 6 ou 8.",
"Multiples de 5 : finissent par 0 ou 5. Multiples de 10 : par 0.",
"Divisible par 3 (ou 9) : la somme des chiffres est un multiple de 3 (ou 9).",
"Divisible par 4 : les deux derniers chiffres forment un multiple de 4 (316 → 16 ✓)."
],
"methode": {
"titre": "Pour tester si un nombre est divisible par 3 ou 9",
"etapes": [
"J'additionne ses chiffres.",
"Je regarde si cette somme est dans la table de 3 (ou de 9)."
]
},
"piege": "Les multiples ne s'arrêtent pas à la table : 48, 100… sont aussi des multiples de 4. Et 0 est un multiple de 4.",
"exemple": {
"enonce": "729 est-il divisible par 9 ?",
"solution": [
"7 + 2 + 9 = 18.",
"18 est dans la table de 9.",
"Oui, **729 est divisible par 9**."
]
}
},
"m-problemes": {
"def": [
[
"Données",
"Les indices de l'énoncé ; certaines sont inutiles."
]
],
"regles": [
"Réunir → + ; enlever ou écart → − ; plusieurs fois la même chose → × ; partager → ÷.",
"Problème à étapes : on cherche d'abord une **question intermédiaire**.",
"Je vérifie que la réponse est vraisemblable : un élève ne mesure pas 15 m.",
"Dans 3 × 2,50 + 1,20, la multiplication se fait **avant** l'addition."
],
"methode": {
"titre": "Pour résoudre un problème",
"etapes": [
"Je lis l'énoncé deux fois et je fais un schéma.",
"Je trouve la question.",
"Je trie les données utiles.",
"Je choisis l'opération et je calcule.",
"J'écris une phrase réponse **avec l'unité**."
]
},
"piege": "Utiliser tous les nombres de l'énoncé : certaines données sont des pièges inutiles. On trie d'abord.",
"exemple": {
"enonce": "3 cahiers à 2,50 € et un stylo à 1,20 €. Combien en tout ?",
"solution": [
"Étape 1 : 3 × 2,50 = 7,50 €.",
"Étape 2 : 7,50 + 1,20 = 8,70 €.",
"Je paie **8,70 €** en tout."
]
}
},
"m-proportionnalite": {
"def": [
[
"Proportionnelles",
"Deux grandeurs telles que si l'une est multipliée par 2, 3, 10…, l'autre l'est aussi."
]
],
"regles": [
"Si l'un double, l'autre double : 1 baguette → 1,10 € ; 3 baguettes → 3,30 €.",
"On peut additionner : prix de 5 = prix de 2 + prix de 3.",
"Dans un tableau, on passe d'une ligne à l'autre en multipliant par **le même coefficient**.",
"50 % = la moitié, 25 % = le quart, 10 % = le dixième. 20 % de 45 € = 45 × 20 ÷ 100 = 9 €.",
"Échelle 1/100 000 : 1 cm sur la carte = 100 000 cm = 1 km en vrai."
],
"methode": {
"titre": "Pour passer par l'unité",
"etapes": [
"Je cherche le prix d'un : je divise.",
"Je multiplie par la quantité demandée."
]
},
"piege": "Tout n'est pas proportionnel : on vérifie que si l'un est multiplié par 2, l'autre l'est **aussi** avant d'utiliser ces méthodes.",
"exemple": {
"enonce": "4 croissants coûtent 4,80 €. Combien coûtent 7 croissants ?",
"solution": [
"1 croissant : 4,80 ÷ 4 = 1,20 €.",
"7 croissants : 7 × 1,20 = 8,40 €.",
"7 croissants coûtent **8,40 €**."
]
}
},
"m-donnees": {
"def": [
[
"Courbe",
"Montre une évolution dans le temps (température heure par heure)."
],
[
"Diagramme circulaire",
"Montre des parts d'un tout."
]
],
"regles": [
"Tableau : on croise **une ligne et une colonne**.",
"Diagramme en barres : titre, puis les deux axes, puis la hauteur des barres.",
"Pour construire un diagramme, on choisit une graduation adaptée.",
"On lit, mais on interprète aussi : quand est-ce que ça monte le plus vite ?"
],
"methode": {
"titre": "Pour lire un graphique",
"etapes": [
"Je lis le titre.",
"Je regarde les axes (ou les colonnes) et l'unité.",
"Puis seulement je lis la valeur."
]
},
"piege": "Lire une valeur sans regarder l'axe ni l'unité : on se trompe de sens. Titre, axes, unités d'abord !",
"exemple": {
"enonce": "Une courbe donne la température heure par heure. Que cherche-t-on pour savoir quand ça monte le plus vite ?",
"solution": [
"Je lis le titre et les axes : les heures en bas, les degrés à gauche.",
"Je cherche l'endroit où la courbe **monte le plus fort**."
]
}
},
"m-longueurs": {
"def": [
[
"Périmètre",
"La longueur du tour d'une figure."
]
],
"regles": [
"km · hm · dam · m · dm · cm · mm : chaque unité vaut **10 fois** la suivante.",
"1 km = 1 000 m ; 1 m = 100 cm ; 1 cm = 10 mm.",
"Carré : 4 × côté. Rectangle : 2 × (longueur + largeur).",
"Longueur d'un cercle = 2 × π × rayon, ou π × diamètre (π ≈ 3,14).",
"On calcule avec des longueurs **dans la même unité** : 3,5 m = 350 cm."
],
"methode": {
"titre": "Pour calculer un périmètre",
"etapes": [
"Je mets toutes les longueurs dans la même unité.",
"J'additionne tous les côtés (ou j'utilise la formule).",
"J'écris l'unité de longueur."
]
},
"piege": "Ne pas confondre périmètre (une longueur, en cm) et aire (une surface, en cm^{2}).",
"exemple": {
"enonce": "Quelle est la longueur d'un cercle de rayon 5 cm ?",
"solution": [
"2 × π × rayon ≈ 2 × 3,14 × 5.",
"≈ **31,4 cm**."
]
}
},
"m-masses": {
"def": [
[
"Masse",
"Se mesure en grammes (g)."
],
[
"Contenance",
"Se mesure en litres (L)."
]
],
"regles": [
"1 kg = 1 000 g ; 1 tonne = 1 000 kg.",
"1 L = 10 dL = 100 cL = 1 000 mL.",
"kg · hg · dag · g · dg · cg · mg : on convertit avec le tableau, comme les longueurs.",
"1 L = 1 dm^{3} : un cube de 10 cm de côté contient un litre.",
"On choisit l'unité adaptée : une fourmi en mg, un camion en tonnes."
],
"methode": {
"titre": "Pour convertir avec le tableau",
"etapes": [
"J'écris le nombre en plaçant le chiffre des unités sous son unité.",
"Je déplace la virgule jusqu'à l'unité voulue, en ajoutant des zéros si besoin."
]
},
"piege": "De la grande unité vers la petite, le nombre **grandit** : 2,5 kg = 2 500 g, pas 0,0025 g.",
"exemple": {
"enonce": "Convertis 2,5 kg en g et 75 cL en L.",
"solution": [
"2,5 kg = **2 500 g**.",
"75 cL = **0,75 L**."
]
}
},
"m-durees": {
"def": [
[
"Horaire",
"Quelle heure il est."
],
[
"Durée",
"Combien de temps ça dure."
]
],
"regles": [
"1 h = **60 min** (pas 100) ; 1 min = 60 s ; 1 jour = 24 h.",
"1 siècle = 100 ans ; 1 an = 365 jours (366 les années bissextiles).",
"2,5 h = 2 h 30 min (0,5 h = la moitié de 60 min).",
"135 min = 2 h 15 min, car 135 = 2 × 60 + 15."
],
"methode": {
"titre": "Pour calculer une durée",
"etapes": [
"J'avance jusqu'à l'heure ronde.",
"Puis j'ajoute le reste.",
"J'additionne les morceaux."
]
},
"piege": "1,30 h n'est pas 1 h 30 : une heure compte 60 minutes, pas 100.",
"exemple": {
"enonce": "Le film commence à 14 h 35 et dure 1 h 40. À quelle heure finit-il ?",
"solution": [
"14 h 35 + 25 min = 15 h.",
"Il reste 1 h 40 − 25 min = 1 h 15.",
"15 h + 1 h 15 = **16 h 15**."
]
}
},
"m-aires": {
"def": [
[
"Aire",
"La place qu'occupe une surface."
]
],
"regles": [
"Le cm^{2} est un carré de 1 cm de côté ; le m^{2}, un carré de 1 m de côté.",
"Rectangle : longueur × largeur. Carré : côté × côté.",
"Triangle : base × hauteur ÷ 2. Disque : π × rayon × rayon.",
"1 m^{2} = 100 dm^{2} = 10 000 cm^{2} : chaque unité vaut **100 fois** la suivante.",
"Deux figures peuvent avoir la même aire et des périmètres différents."
],
"methode": {
"titre": "Pour calculer l'aire d'un rectangle",
"etapes": [
"Je mets longueur et largeur dans la même unité.",
"Je multiplie longueur × largeur.",
"J'écris le résultat en unité d'aire (cm^{2}, m^{2})."
]
},
"piege": "Confondre aire et périmètre : l'aire se mesure en cm^{2} ou m^{2}, le périmètre en cm ou m.",
"exemple": {
"enonce": "Quelle est l'aire d'un rectangle de 6 cm sur 4 cm ?",
"solution": [
"6 × 4 = 24.",
"Aire = **24 cm^{2}**."
]
}
},
"m-angles": {
"def": [
[
"Angle",
"Formé par deux côtés qui partent d'un même point, le sommet."
],
[
"Aigu / obtus",
"Aigu : entre 0° et 90°. Obtus : entre 90° et 180°."
]
],
"regles": [
"Angle droit = **90°** (coin de feuille), vérifié avec l'équerre.",
"Angle plat = 180°.",
"On mesure les angles en degrés avec un rapporteur.",
"On peut reproduire un angle avec un gabarit."
],
"methode": {
"titre": "Pour mesurer un angle au rapporteur",
"etapes": [
"Je place le centre du rapporteur sur le sommet.",
"Je place le zéro sur un côté.",
"Je lis la mesure sur l'autre côté."
]
},
"piege": "La taille d'un angle **ne dépend pas** de la longueur de ses côtés : des côtés plus longs ne font pas un angle plus grand.",
"exemple": {
"enonce": "Un angle mesure 120°. Est-il aigu, droit ou obtus ?",
"solution": [
"120° est entre 90° et 180°.",
"C'est un angle **obtus**."
]
}
},
"m-volumes": {
"def": [
[
"Volume",
"La place qu'occupe un objet dans l'espace."
]
],
"regles": [
"On compare deux boîtes en comptant les cubes qui les remplissent.",
"Pavé droit : **longueur × largeur × hauteur**.",
"En cm^{3} si les longueurs sont en cm.",
"1 dm^{3} = 1 L ; 1 cm^{3} = 1 mL."
],
"methode": {
"titre": "Pour calculer le volume d'un pavé",
"etapes": [
"Je mets les trois longueurs dans la même unité.",
"Je multiplie longueur × largeur × hauteur.",
"J'écris l'unité de volume (cm^{3}…)."
]
},
"piege": "Le volume, c'est la place **à l'intérieur** : il faut multiplier les trois dimensions, pas seulement deux.",
"exemple": {
"enonce": "Une boîte fait 4 cubes de long, 3 de large, 2 de haut. Combien de cubes ?",
"solution": [
"4 × 3 × 2 = 24.",
"Elle contient **24 cubes**."
]
}
},
"m-vocabulaire": {
"def": [
[
"Segment [AB]",
"Il a deux extrémités, A et B."
],
[
"Droite (AB)",
"Elle est illimitée des deux côtés."
],
[
"Demi-droite [Ax)",
"Elle a une origine A et part à l'infini d'un côté."
],
[
"Milieu",
"Le point du segment à égale distance des deux extrémités."
]
],
"regles": [
"Un point se nomme par une lettre majuscule : A.",
"Des points alignés sont sur une même droite.",
"AB sans crochets = la **longueur** du segment [AB].",
"A ∈ (d) : A appartient à la droite (d)."
],
"methode": {
"titre": "Pour bien noter",
"etapes": [
"Ça s'arrête des deux côtés : crochets [AB].",
"Ça ne s'arrête jamais : parenthèses (AB).",
"Une longueur : AB tout seul."
]
},
"piege": "Écrire (AB) pour un segment : les parenthèses désignent une droite, qui ne s'arrête jamais.",
"exemple": {
"enonce": "Le segment [AB] mesure 6 cm. Comment l'écrire ?",
"solution": [
"On parle de sa longueur, donc sans crochets.",
"**AB = 6 cm**."
]
}
},
"m-droites": {
"def": [
[
"Perpendiculaires",
"Deux droites qui se coupent en formant un angle droit : (d) ⊥ (d')."
],
[
"Parallèles",
"Deux droites qui ne se coupent jamais, l'écart reste le même : (d) // (d')."
]
],
"regles": [
"On trace une perpendiculaire avec l'équerre.",
"On trace une parallèle avec la règle et l'équerre, en traçant deux perpendiculaires.",
"Deux droites perpendiculaires à une même troisième sont **parallèles** entre elles.",
"La distance d'un point à une droite se mesure **sur la perpendiculaire**."
],
"methode": {
"titre": "Pour tracer une parallèle à (d)",
"etapes": [
"Je trace avec l'équerre une perpendiculaire à (d).",
"Je trace une perpendiculaire à cette nouvelle droite.",
"Elle est parallèle à (d)."
]
},
"piege": "Mesurer la distance d'un point à une droite en biais : il faut la mesurer sur la perpendiculaire.",
"exemple": {
"enonce": "(d1) ⊥ (d) et (d2) ⊥ (d). Que dire de (d1) et (d2) ?",
"solution": [
"Elles sont perpendiculaires à la même droite (d).",
"Donc **(d1) // (d2)**."
]
}
},
"m-polygones": {
"def": [
[
"Polygone",
"Une figure fermée à côtés droits."
],
[
"Quadrilatère",
"Un polygone à 4 côtés."
]
],
"regles": [
"Carré : 4 côtés égaux, 4 angles droits. Rectangle : 4 angles droits, côtés opposés égaux. Losange : 4 côtés égaux.",
"Triangle rectangle : un angle droit ; isocèle : deux côtés égaux ; équilatéral : trois côtés égaux.",
"Diagonales : même longueur dans le rectangle, perpendiculaires dans le losange, les deux dans le carré.",
"Dans le parallélogramme, les diagonales se coupent en leur milieu."
],
"methode": {
"titre": "Pour reconnaître une figure",
"etapes": [
"Je compte les côtés.",
"Je compare leurs longueurs.",
"Je cherche les angles droits avec l'équerre."
]
},
"piege": "Un carré n'est pas « autre chose » qu'un rectangle : il est **à la fois** un rectangle et un losange.",
"exemple": {
"enonce": "Un quadrilatère a 4 côtés égaux et 4 angles droits. Qu'est-ce ?",
"solution": [
"4 côtés égaux : c'est un losange.",
"4 angles droits : c'est un rectangle.",
"Les deux : c'est un **carré**."
]
}
},
"m-cercle": {
"def": [
[
"Cercle",
"L'ensemble des points situés à la même distance du centre."
],
[
"Disque",
"La surface à l'intérieur du cercle."
],
[
"Corde / arc",
"Une corde relie deux points du cercle ; un arc est une portion du cercle."
]
],
"regles": [
"On trace un cercle au compas : la pointe est le centre, l'écart est le rayon.",
"Le rayon va du centre au cercle.",
"Le diamètre passe par le centre : **diamètre = 2 × rayon**."
],
"methode": {
"titre": "Pour tracer un cercle de rayon donné",
"etapes": [
"J'écarte le compas de la longueur du rayon sur la règle.",
"Je pique la pointe sur le centre.",
"Je tourne sans changer l'écart."
]
},
"piege": "Écarter le compas de la longueur du **diamètre** : l'écart du compas, c'est le rayon.",
"exemple": {
"enonce": "Un cercle a un rayon de 4 cm. Quel est son diamètre ?",
"solution": [
"Diamètre = 2 × 4.",
"Diamètre = **8 cm**."
]
}
},
"m-symetrie": {
"def": [
[
"Axe de symétrie",
"Si on plie la figure le long de cet axe, les deux parties se superposent."
]
],
"regles": [
"Un carré a 4 axes de symétrie, un rectangle 2, un cercle une infinité.",
"La symétrie conserve les **longueurs, les angles et les aires**.",
"Le symétrique de A est A' : l'axe est la médiatrice de [AA'] (perpendiculaire en son milieu)."
],
"methode": {
"titre": "Pour compléter une figure sur quadrillage",
"etapes": [
"Je prends un point de la figure.",
"Je compte les carreaux jusqu'à l'axe.",
"Je compte autant de carreaux de l'autre côté et je place le point.",
"Je relie les points."
]
},
"piege": "Ne confonds pas les nombres d'axes : le carré en a **4**, le rectangle seulement **2**, le cercle une infinité.",
"exemple": {
"enonce": "A est à 3 carreaux à gauche d'un axe vertical. Où est A' ?",
"solution": [
"Sur la même ligne, perpendiculaire à l'axe.",
"A' est à **3 carreaux à droite** de l'axe."
]
}
},
"m-solides": {
"def": [
[
"Arête",
"Là où deux faces se rencontrent."
],
[
"Patron",
"La figure qu'on plie pour fabriquer le solide."
]
],
"regles": [
"Un solide a des faces, des arêtes et des sommets.",
"Cube : 6 faces **carrées**, 12 arêtes, 8 sommets.",
"Pavé droit : 6 faces **rectangulaires**, 12 arêtes, 8 sommets.",
"Autres solides : prisme, pyramide, cylindre, cône, boule.",
"En perspective, les arêtes cachées sont en pointillés."
],
"methode": {
"titre": "Pour décrire un solide",
"etapes": [
"Je compte ses faces et je regarde leur forme.",
"Je compte ses arêtes.",
"Je compte ses sommets."
]
},
"piege": "Cube et pavé ont le même nombre de faces, d'arêtes et de sommets : ce qui les distingue, c'est la forme des faces (carrées ou rectangulaires).",
"exemple": {
"enonce": "Une boîte à chaussures : quel solide ? Combien de faces, arêtes, sommets ?",
"solution": [
"C'est un **pavé droit**.",
"6 faces, 12 arêtes, 8 sommets."
]
}
},
"m-reperage": {
"def": [
[
"Repérer une case",
"Une lettre et un chiffre (B3), comme à la bataille navale."
]
],
"regles": [
"On décrit un trajet avec des instructions précises : avancer de 2, tourner à droite…",
"On part toujours d'un point de départ.",
"On lit un plan avec sa légende, et on se repère avec une échelle.",
"On écrit un programme de déplacement (par exemple dans Scratch), avec des boucles."
],
"methode": {
"titre": "Pour guider un robot",
"etapes": [
"Je repère la case de départ et celle d'arrivée.",
"J'écris les déplacements un par un : avancer, tourner.",
"Je vérifie en suivant mes instructions."
]
},
"piege": "Oublier le point de départ ou écrire « tourne » sans dire à droite ou à gauche : les instructions doivent être précises.",
"exemple": {
"enonce": "Quel programme trace un carré ?",
"solution": [
"Répéter 4 fois : avancer 50, tourner de 90°.",
"On obtient **un carré** de côté 50."
]
}
},
"f-classes": {
"def": [
[
"Nom",
"Désigne une personne, un animal, une chose, une idée (chat, Paris, joie)."
],
[
"Verbe",
"Se conjugue : il change avec le temps."
],
[
"Adjectif",
"Précise le nom (un chat **noir**)."
],
[
"Pronom",
"Remplace un nom (il, elle, nous)."
]
],
"regles": [
"Le **déterminant** se place devant le nom : le, une, des, mon, ce.",
"Un nom propre prend une majuscule.",
"**Adverbe** : invariable, il précise un verbe, un adjectif ou un adverbe (vite, très, souvent).",
"**Préposition** : petit mot invariable qui relie (à, de, dans, pour, avec, sur, sans).",
"**Conjonctions de coordination** : mais, ou, et, donc, or, ni, car.",
"Déterminants : articles (le, un, du), possessifs (mon, ton, son), démonstratifs (ce, cette, ces)."
],
"methode": {
"titre": "Pour savoir si un mot est un verbe conjugué",
"etapes": [
"Je change le temps de la phrase (hier…, demain…).",
"Si le mot change, c'est un verbe conjugué."
]
},
"piege": "Un mot n'a pas toujours la même nature : « le dîner » est un nom, mais dans « nous allons dîner », c'est un verbe. Je regarde son métier dans la phrase.",
"exemple": {
"enonce": "Quelle est la nature de « fort » dans « il parle fort » et dans « un vent fort » ?",
"solution": [
"« Il parle fort » : fort précise le verbe, c'est un **adverbe**.",
"« Un vent fort » : fort précise le nom, c'est un **adjectif**."
]
}
},
"f-phrase": {
"def": [
[
"Proposition",
"Partie de phrase construite autour d'un verbe conjugué."
],
[
"Phrase complexe",
"Phrase qui a plusieurs verbes conjugués."
]
],
"regles": [
"Une phrase a un sens, commence par une **majuscule** et finit par un **point** (. ? ! …).",
"Déclarative : informe (.). Interrogative : pose une question (?).",
"Impérative : ordre ou conseil (. ou !). Exclamative : émotion (!).",
"Forme négative : ne… pas, ne… jamais, ne… plus, ne… rien.",
"Propositions **juxtaposées** (virgule, point-virgule), **coordonnées** (mais, ou, et, donc, or, ni, car) ou **subordonnées** (qui, que, quand, parce que…)."
],
"methode": {
"titre": "Pour compter les propositions",
"etapes": [
"Je cherche les verbes conjugués.",
"Je les compte : 1 verbe conjugué = 1 proposition.",
"1 seul verbe : phrase simple. Plusieurs : phrase complexe."
]
},
"piege": "Le point change le sens : « Tu viens. » informe, « Tu viens ? » pose une question, « Tu viens ! » exprime une émotion.",
"exemple": {
"enonce": "Combien de propositions dans « Je mange et je pars. » ?",
"solution": [
"Verbes conjugués : mange, pars.",
"2 verbes conjugués, donc **2 propositions** : [Je mange] [et je pars.]",
"Elles sont coordonnées par « et »."
]
}
},
"f-sujet": {
"def": [
[
"Sujet",
"Ce dont on parle dans la phrase. Le verbe s'accorde avec lui."
]
],
"regles": [
"Le sujet peut être un nom, un groupe nominal ou un pronom.",
"Le verbe s'accorde avec son sujet : il chante / ils chantent.",
"Deux sujets au singulier = verbe au **pluriel** : « Lina et Sami arrivent. »",
"Le sujet peut être loin du verbe, ou **inversé** après lui : « Dans la cour jouent les enfants. »"
],
"methode": {
"titre": "Pour trouver le sujet",
"etapes": [
"J'encadre avec « c'est… qui » : « Ce sont les oiseaux qui chantent. »",
"Ce que j'ai encadré est le sujet.",
"J'accorde le verbe avec lui."
]
},
"piege": "« Il les regarde » : le sujet est « il », pas « les ». Le verbe reste au **singulier**.",
"exemple": {
"enonce": "Accorde : « Les enfants de ma classe (jouer). »",
"solution": [
"C'est… qui ? Ce sont **les enfants** qui jouent (pas « ma classe »).",
"Sujet au pluriel, donc : « Les enfants de ma classe **jouent**. »"
]
}
},
"f-complements": {
"def": [
[
"COD",
"Complément d'objet direct, sans préposition (manger quoi ? une pomme)."
],
[
"COI",
"Complément d'objet indirect, introduit par une préposition (parler à qui ? à sa sœur)."
],
[
"Attribut du sujet",
"Après un verbe d'état, il donne une qualité du sujet."
]
],
"regles": [
"Le **complément du verbe** fait partie du groupe verbal : on ne peut pas le déplacer.",
"Le **complément de phrase** (circonstanciel) peut être déplacé ou supprimé. Il dit où, quand, comment.",
"Verbes d'état : être, paraître, sembler, devenir, demeurer, rester.",
"L'attribut s'accorde avec le sujet : « Elles sont contentes. »"
],
"methode": {
"titre": "Pour reconnaître un complément",
"etapes": [
"J'essaie de le déplacer ou de le supprimer.",
"Oui → complément de phrase.",
"Non → complément du verbe."
]
},
"piege": "« Ma sœur est gymnaste » : « gymnaste » n'est pas un COD. Après un verbe d'état, c'est un **attribut du sujet**.",
"exemple": {
"enonce": "Dans « Le matin, Lina mange une pomme. », classe les compléments.",
"solution": [
"« Le matin » se déplace ou se supprime : **complément de phrase** (quand).",
"« une pomme » ne se déplace pas : **complément du verbe**, COD (mange quoi ?)."
]
}
},
"f-gn": {
"def": [
[
"Nom noyau",
"Le nom principal du groupe nominal."
],
[
"Épithète",
"Adjectif collé au nom."
]
],
"regles": [
"Groupe nominal = déterminant + nom noyau + parfois des adjectifs.",
"Tout le groupe s'accorde avec le nom en **genre** (masculin/féminin) et en **nombre** (singulier/pluriel).",
"un arbre vert → des arbres verts ; une maison blanche → des maisons blanches.",
"On enrichit le nom avec un **complément du nom** (de, à, en : une robe en soie) ou une **proposition relative** (le livre que je lis)."
],
"methode": {
"titre": "Pour accorder un groupe nominal",
"etapes": [
"Je trouve le nom noyau.",
"Je regarde son genre et son nombre.",
"J'accorde le déterminant et les adjectifs avec lui."
]
},
"piege": "Ne pas accorder avec le mot le plus proche : dans « des pots de confiture vides », ce sont les **pots** qui sont vides.",
"exemple": {
"enonce": "Accorde : « des pots de confiture (vide) ».",
"solution": [
"Nom noyau : pots (masculin pluriel).",
"Les pots sont vides : « des pots de confiture **vides** »."
]
}
},
"f-verbe": {
"def": [
[
"Infinitif",
"Le nom du verbe, pas conjugué : chanter, finir, prendre."
],
[
"Auxiliaires",
"Être et avoir : ils aident à former les temps composés."
]
],
"regles": [
"Verbe conjugué = **radical + terminaison** : chant | ons.",
"**1er groupe** : infinitif en -er (sauf aller).",
"**2e groupe** : en -ir avec « nous …issons » (nous finissons).",
"**3e groupe** : tous les autres (aller, prendre, venir, voir…).",
"6 personnes : je, tu, il/elle/on, nous, vous, ils/elles.",
"Temps simple : un mot (je chante). Temps composé : auxiliaire + participe passé (j'ai chanté)."
],
"methode": {
"titre": "Pour trouver le groupe d'un verbe",
"etapes": [
"Je dis « il faut… » pour trouver l'infinitif.",
"En -er : 1er groupe (sauf aller).",
"En -ir avec « nous …issons » : 2e groupe. Sinon : 3e groupe."
]
},
"piege": "« Aller » finit par -er mais n'est **pas** du 1er groupe : il est du 3e groupe.",
"exemple": {
"enonce": "De quel groupe sont finir et prendre ?",
"solution": [
"Finir : nous finissons → **2e groupe**.",
"Prendre : ni -er ni -issons → **3e groupe**."
]
}
},
"f-present": {
"def": [],
"regles": [
"Le présent dit ce qui se passe maintenant et ce qui est toujours vrai.",
"**1er groupe** : -e, -es, -e, -ons, -ez, -ent (je chante).",
"**2e groupe** : -is, -is, -it, -issons, -issez, -issent (je finis).",
"Être : je suis, tu es, il est, nous sommes, vous êtes, ils sont.",
"Avoir : j'ai, tu as, il a, nous avons, vous avez, ils ont. Aller : je vais, tu vas, il va, nous allons, vous allez, ils vont.",
"Faire : je fais, nous faisons, vous faites, ils font ; dire : vous dites ; venir : ils viennent."
],
"methode": {
"titre": "Pour conjuguer un verbe en -er au présent",
"etapes": [
"Je trouve le radical : chant(er).",
"J'ajoute -e, -es, -e, -ons, -ez, -ent.",
"En -cer, -ger, je garde le son : nous commençons, nous mangeons."
]
},
"piege": "Appeler, jeter doublent la consonne : j'appelle, je jette. Mais acheter prend un accent : j'achète.",
"exemple": {
"enonce": "Conjugue manger et finir avec « nous ».",
"solution": [
"Manger : -ger garde le e pour le son → nous **mangeons**.",
"Finir (2e groupe) → nous **finissons**."
]
}
},
"f-imparfait": {
"def": [],
"regles": [
"Terminaisons pour **tous** les verbes : -ais, -ais, -ait, -ions, -iez, -aient.",
"Le radical est celui de « nous » au présent.",
"Être : j'étais. Avoir : j'avais.",
"On l'utilise pour **décrire** (« Il faisait beau »), pour une **habitude** (« Je partais tôt ») et pour une action longue interrompue par une autre."
],
"methode": {
"titre": "Pour conjuguer à l'imparfait",
"etapes": [
"Je conjugue avec « nous » au présent : nous prenons.",
"Je garde le radical : pren-.",
"J'ajoute la terminaison : je prenais."
]
},
"piege": "Ne pas oublier le i du radical : nous **criions**, vous **criiez** (cri- + -ions).",
"exemple": {
"enonce": "Conjugue finir et manger à l'imparfait (je, nous).",
"solution": [
"Nous finissons → je **finissais**, nous **finissions**.",
"Manger : je **mangeais** (e pour le son), mais nous **mangions**."
]
}
},
"f-futur": {
"def": [
[
"Futur antérieur",
"« J'aurai fini » : action terminée avant une autre dans le futur."
]
],
"regles": [
"Terminaisons pour tous les verbes : -rai, -ras, -ra, -rons, -rez, -ront.",
"1er et 2e groupes : on garde l'**infinitif entier** (je chanterai, je finirai).",
"Par cœur : je serai, j'aurai, j'irai, je ferai, je viendrai, je pourrai, je verrai, je voudrai.",
"Verbes en -ier, -uer, -ouer : garder le e muet (je crierai, je jouerai).",
"Verbes en -re : on enlève le e (prendre → je prendrai)."
],
"methode": {
"titre": "Pour choisir entre futur et conditionnel",
"etapes": [
"Je remplace « je » par « nous ».",
"Nous chanterons → futur : je chanterai.",
"Nous chanterions → conditionnel : je chanterais."
]
},
"piege": "Je chanterai (futur) et je chanterais (conditionnel) se prononcent pareil. Je vérifie avec « nous ».",
"exemple": {
"enonce": "Conjugue au futur avec « je » : jouer, prendre.",
"solution": [
"Jouer : je garde le e → je **jouerai**.",
"Prendre : j'enlève le e → je **prendrai**."
]
}
},
"f-passe-compose": {
"def": [
[
"Passé composé",
"Auxiliaire être ou avoir au présent + participe passé."
]
],
"regles": [
"Participes : 1er groupe en -é (chanté), 2e groupe en -i (fini), 3e groupe variés (pris, fait, dit, venu, vu, été, eu).",
"La plupart des verbes prennent **avoir**.",
"Avec **être** : aller, venir, partir, arriver, entrer, sortir, monter, descendre, naître, mourir, rester, tomber.",
"Avec être, le participe s'accorde avec le **sujet** : elle est partie.",
"Avec avoir, il s'accorde avec le COD placé **avant** : les fleurs que j'ai cueillies."
],
"methode": {
"titre": "Pour trouver la fin d'un participe",
"etapes": [
"Je mets le participe au féminin.",
"J'écoute la dernière lettre : pris → prise (s).",
"fait → faite (t)."
]
},
"piege": "Avec être, il faut accorder : « ils sont **venus** », pas « ils sont venu ».",
"exemple": {
"enonce": "Écris au passé composé : « Elle (partir). »",
"solution": [
"Partir prend l'auxiliaire être : elle est.",
"Accord avec le sujet féminin : elle est **partie**."
]
}
},
"f-passe-simple": {
"def": [],
"regles": [
"C'est le temps des contes : il raconte les actions qui font avancer l'histoire.",
"Verbes en -er : il chanta, ils chantèrent. 2e groupe : il finit, ils finirent.",
"Être : il fut, ils furent. Avoir : il eut, ils eurent. Faire : il fit, ils firent.",
"Prendre : il prit, ils prirent. Venir : il vint, ils vinrent. Aller : il alla, ils allèrent.",
"Toutes personnes, -er : -ai, -as, -a, -âmes, -âtes, -èrent. Autres : -is, -is, -it, -îmes, -îtes, -irent, ou -us… (je fus)."
],
"methode": {
"titre": "Pour écrire un récit au passé",
"etapes": [
"J'utilise l'imparfait pour le **décor**.",
"J'utilise le passé simple pour les **actions**."
]
},
"piege": "Je chantai (passé simple) n'est pas je chantais (imparfait).",
"exemple": {
"enonce": "Mets au passé simple : « Le prince (monter) sur son cheval et (partir). »",
"solution": [
"Monter, verbe en -er : il **monta**.",
"Partir : il **partit**.",
"« Le prince monta sur son cheval et partit. »"
]
}
},
"f-autres-temps": {
"def": [
[
"Impératif",
"Donne un ordre ou un conseil, sans sujet, à 3 personnes."
],
[
"Plus-que-parfait",
"Auxiliaire à l'imparfait + participe passé : action passée avant une autre."
],
[
"Conditionnel présent",
"Radical du futur + terminaisons de l'imparfait."
]
],
"regles": [
"Impératif : chante, chantons, chantez. Être : sois, soyons, soyez. Avoir : aie, ayons, ayez.",
"Plus-que-parfait : j'avais fini, il était parti.",
"Conditionnel : je chanterais, nous chanterions. Souhait, politesse, condition : « Je voudrais un verre d'eau. »"
],
"methode": {
"titre": "Pour écrire une phrase avec « si »",
"etapes": [
"Après « si », je mets l'imparfait.",
"Dans l'autre partie, je mets le conditionnel."
]
},
"piege": "Pas de s à « chante » à l'impératif (verbes en -er). Et jamais de conditionnel juste après le « si » de condition.",
"exemple": {
"enonce": "Complète : « Si j'(avoir) le temps, je (venir). »",
"solution": [
"Après si : imparfait → j'**avais**.",
"Puis conditionnel → je **viendrais**.",
"« Si j'avais le temps, je viendrais. »"
]
}
},
"f-homophones": {
"def": [
[
"Homophones",
"Mots qui se prononcent pareil mais n'ont pas le même sens."
]
],
"regles": [
"a/à : **a** = avait. et/est : **est** = était. son/sont : **sont** = étaient.",
"on/ont : **ont** = avaient ; **on** = il.",
"ou = ou bien ; où = lieu ou temps. ses = les siens ; ces = ceux-là. mais = pourtant.",
"se devant un verbe (il se lave) ; ce devant un nom (ce livre) ou = cela.",
"s'est devant un participe ; c'est = cela est. l'a = l'avait ; là = ici. peut = pouvait.",
"Devant un verbe, **leur** ne prend jamais de s (je leur parle)."
],
"methode": {
"titre": "Pour choisir le bon homophone",
"etapes": [
"Je remplace par l'imparfait : avait, était, étaient, avaient.",
"Si ça marche, c'est le verbe.",
"Sinon, c'est l'autre mot."
]
},
"piege": "« Il à un vélo » est faux : je peux dire « il avait un vélo », donc on écrit **a**.",
"exemple": {
"enonce": "Complète avec a ou à : « Il ... un vélo. Il va ... l'école. »",
"solution": [
"« Il avait un vélo » marche : Il **a** un vélo.",
"« Il va avait l'école » ne marche pas : Il va **à** l'école."
]
}
},
"f-pluriels": {
"def": [],
"regles": [
"En général, on ajoute **-s**. Les noms en -s, -x, -z ne changent pas (des nez).",
"-eau, -au, -eu → **-x** : des bateaux, des cheveux (sauf bleus, pneus).",
"-al → **-aux** : des chevaux (sauf bals, carnavals, festivals).",
"-ou → -ous, sauf **7 noms** en -oux : bijou, caillou, chou, genou, hibou, joujou, pou.",
"-ail → -ails, sauf bail, corail, émail, soupirail, travail, vantail, vitrail → -aux.",
"Féminins : léger → légère ; -eux → -euse ; neuf → neuve ; -el → -elle ; -en → -enne."
],
"methode": {
"titre": "Pour écrire un pluriel",
"etapes": [
"Je regarde la fin du nom.",
"J'applique la règle (-al → -aux, -eau → -eaux…).",
"Je vérifie si le nom est dans les exceptions."
]
},
"piege": "Une couleur qui vient d'un nom reste invariable : « des yeux **marron** » (sauf rose, mauve, pourpre, fauve…).",
"exemple": {
"enonce": "Mets au pluriel : un cheval, un festival, un bijou.",
"solution": [
"-al → -aux : des **chevaux**.",
"Festival est une exception : des **festivals**.",
"Bijou fait partie des 7 : des **bijoux**."
]
}
},
"f-sons": {
"def": [],
"regles": [
"**m** devant m, b, p : tambour, emporter, impossible (sauf bonbon, bonbonnière, embonpoint, néanmoins).",
"**g** devant e, i, y fait « je » ; « gue » s'écrit gu (guitare) ; « je » devant a, o s'écrit ge (pigeon).",
"**c** devant e, i fait « s » ; devant a, o, u on écrit ç (garçon).",
"**s** entre deux voyelles fait « z » (rose) ; pour « s », on double (poisson).",
"Mots invariables par cœur : beaucoup, toujours, jamais, souvent, longtemps, aujourd'hui, maintenant, parce que, pendant, depuis…"
],
"methode": {
"titre": "Pour trouver une lettre finale muette",
"etapes": [
"Je cherche un mot de la même famille.",
"J'écoute la lettre qu'on entend : grand → grande, grandeur ; lait → laitier."
]
},
"piege": "Après une préposition (à, de, pour, sans) ou un autre verbe, le verbe en -er est à l'**infinitif** : « Je vais manger ». Astuce : je remplace par « mordre ».",
"exemple": {
"enonce": "« Je vais mang... » : -er ou -é ?",
"solution": [
"Je remplace : « Je vais mordre » (pas « mordu »).",
"C'est l'infinitif : « Je vais **manger** »."
]
}
},
"f-formation": {
"def": [
[
"Radical",
"Partie commune aux mots d'une famille ; il porte le sens."
],
[
"Préfixe",
"Se place avant le radical (refaire)."
],
[
"Suffixe",
"Se place après le radical (jardinier)."
]
],
"regles": [
"Une famille partage un radical : dent, dentiste, dentifrice.",
"Préfixes : in-/im-/dé- (le contraire), re- (de nouveau), pré- (avant), sur- (au-dessus).",
"Suffixes : -eur/-euse (celui qui fait), -able (qu'on peut), -ette (petit).",
"Radicaux latins ou grecs : aqua (eau) → aquarium ; bio (vie) → biologie ; graph (écrire) → autographe."
],
"methode": {
"titre": "Pour comprendre un mot inconnu",
"etapes": [
"Je cherche le radical.",
"Je repère le préfixe et le suffixe.",
"J'assemble les sens."
]
},
"piege": "Le préfixe est **avant** le radical, le suffixe **après** : ne pas les confondre.",
"exemple": {
"enonce": "Que veut dire « impossible » ?",
"solution": [
"Préfixe im- : le contraire.",
"Radical : possible.",
"Impossible = **pas possible**."
]
}
},
"f-sens": {
"def": [
[
"Synonymes",
"Mots de sens proche (content, joyeux)."
],
[
"Antonymes",
"Mots de sens contraire (grand, petit)."
],
[
"Champ lexical",
"Mots d'un texte liés à un même thème (mer : vague, sable, marée)."
]
],
"regles": [
"Le dictionnaire range les mots par ordre alphabétique et donne leur nature et leurs sens.",
"Un mot peut avoir plusieurs sens : on choisit celui qui va avec la phrase.",
"Sens **propre** (le premier sens) / sens **figuré** (une image).",
"Mot générique : fruit (pour pomme, poire…).",
"Niveaux de langue : familier (un bouquin), courant (un livre), soutenu (un ouvrage)."
],
"methode": {
"titre": "Pour trouver le bon sens d'un mot",
"etapes": [
"Je lis la phrase entière.",
"Je regarde les sens dans le dictionnaire.",
"Je choisis celui qui va avec la phrase."
]
},
"piege": "Un sens figuré n'est pas à prendre au pied de la lettre : « avoir un chat dans la gorge » ne parle pas d'un animal.",
"exemple": {
"enonce": "Quel sens a « feuille » dans « une feuille de papier » et « une feuille d'arbre » ?",
"solution": [
"Le même mot a deux sens.",
"La phrase dit lequel : feuille **de papier** ou feuille **d'arbre**."
]
}
},
"f-comprendre": {
"def": [
[
"Inférence",
"Comprendre ce qui n'est pas écrit."
],
[
"Narrateur",
"Celui qui raconte (l'auteur, lui, écrit)."
]
],
"regles": [
"Je repère **qui, où, quand, quoi**.",
"L'auteur ne dit pas tout : il laisse des indices.",
"Je reconnais le genre : conte, fable, poème, théâtre, documentaire.",
"Je repère le point de vue et les intentions des personnages."
],
"methode": {
"titre": "Pour bien comprendre un texte",
"etapes": [
"Je lis le titre et j'imagine de quoi ça parle.",
"Je repère qui, où, quand, quoi.",
"Je me fais un film dans ma tête.",
"Si je ne comprends pas, je relis la phrase d'avant."
]
},
"piege": "L'auteur et le narrateur, ce n'est pas pareil : l'auteur **écrit**, le narrateur **raconte**.",
"exemple": {
"enonce": "« Lina rentra trempée et secoua son parapluie. » Quel temps faisait-il ?",
"solution": [
"Ce n'est pas écrit, je cherche les indices : trempée, parapluie.",
"J'en déduis : **il pleuvait**."
]
}
},
"f-ecrire": {
"def": [
[
"Paragraphe",
"Une idée. On va à la ligne à chaque nouvelle idée."
]
],
"regles": [
"Un bon texte : plan, brouillon, relecture.",
"Plan : début, milieu, fin.",
"Mots de liaison : d'abord, ensuite, puis, enfin.",
"J'évite les répétitions avec des pronoms (il, elle) et des synonymes."
],
"methode": {
"titre": "Pour écrire un texte",
"etapes": [
"Je réfléchis : qui ? quoi ? où ? quand ?",
"Je fais un plan : début, milieu, fin.",
"J'écris mon brouillon avec des mots de liaison.",
"Je relis : majuscules, points, accords."
]
},
"piege": "Relire une seule fois ne suffit pas : une fois pour le sens, une fois pour les verbes et les sujets, une fois pour les accords dans les groupes nominaux.",
"exemple": {
"enonce": "Comment éviter de répéter « Lina » dans « Lina arrive. Lina pose son sac. » ?",
"solution": [
"J'utilise un pronom.",
"« Lina arrive. **Elle** pose son sac. »"
]
}
},
"s-matiere": {
"def": [
[
"Solide",
"A une forme propre (un glaçon)."
],
[
"Liquide",
"Prend la forme du récipient ; surface plane et horizontale."
],
[
"Gaz",
"Occupe tout l'espace, souvent invisible (vapeur d'eau)."
],
[
"Mélange homogène",
"On ne distingue plus les constituants (eau sucrée)."
]
],
"regles": [
"L'eau gèle à **0 °C** et bout à **100 °C** (au niveau de la mer).",
"Fusion (solide → liquide), solidification (liquide → solide), vaporisation (liquide → gaz), condensation (gaz → liquide).",
"Mélange hétérogène : eau et sable. Le sel et le sucre se dissolvent dans l'eau.",
"L'air : surtout du diazote (environ 78 %) et du dioxygène (environ 21 %)."
],
"methode": {
"titre": "Pour séparer un mélange",
"etapes": [
"Décantation : je laisse reposer.",
"Filtration : j'utilise un filtre (filtre à café).",
"Évaporation : pour récupérer le sel."
]
},
"piege": "Quand l'eau change d'état, le **volume** peut changer, mais la **masse** se conserve.",
"exemple": {
"enonce": "On fait fondre 100 g de glace. Quelle masse d'eau obtient-on ?",
"solution": [
"Fusion : solide → liquide.",
"La masse se conserve : on obtient **100 g** d'eau."
]
}
},
"s-energie": {
"def": [
[
"Source renouvelable",
"Source qui ne s'épuise pas : Soleil, vent, eau, bois si on replante."
],
[
"Trajectoire",
"Chemin d'un objet en mouvement : droite, courbe, circulaire."
]
],
"regles": [
"Il faut de l'énergie pour bouger, chauffer, éclairer.",
"Non renouvelables : pétrole, charbon, gaz, uranium.",
"Circuit simple : une pile, des fils, une lampe. La lampe brille seulement si le circuit est **fermé**.",
"On ne crée pas d'énergie : on la **transforme** (éolienne : vent → électricité ; lampe : électricité → lumière et chaleur).",
"Signaux : lumineux (feu tricolore), sonores (sonnerie), électriques (téléphone)."
],
"methode": {
"titre": "Pour décrire une conversion d'énergie",
"etapes": [
"Je repère l'énergie qui entre.",
"Je repère ce qui sort.",
"J'écris : énergie du vent → électricité."
]
},
"piege": "Le bois n'est renouvelable que **si on replante**.",
"exemple": {
"enonce": "Un vélo roule à 15 km/h. Quelle distance parcourt-il en une heure ?",
"solution": [
"15 km/h veut dire 15 km en une heure.",
"Il parcourt **15 km**."
]
}
},
"s-vivant": {
"def": [
[
"Être vivant",
"Il naît, se nourrit, grandit, se reproduit et meurt."
],
[
"Vertébrés",
"Animaux qui ont un squelette intérieur."
],
[
"Attributs",
"Ce que possède un animal : poils, plumes, écailles, mamelles…"
]
],
"regles": [
"On classe selon ce que les êtres **possèdent**, pas ce qu'ils font.",
"Groupes emboîtés : parmi les vertébrés, poils → mammifères, plumes → oiseaux.",
"Les insectes ont 6 pattes ; les araignées 8 : ce ne sont pas des insectes.",
"Tous les êtres vivants sont faits de **cellules**, visibles au microscope.",
"Les fossiles montrent des espèces disparues (dinosaures). Les espèces actuelles ont des ancêtres communs."
],
"methode": {
"titre": "Pour classer un animal",
"etapes": [
"Je liste ce qu'il possède.",
"Je cherche le groupe qui partage cet attribut.",
"Je range dans le groupe le plus précis."
]
},
"piege": "Voler ne fait pas un oiseau : on regarde ce que l'animal **a**, pas ce qu'il **fait**.",
"exemple": {
"enonce": "La chauve-souris vole. Est-ce un oiseau ?",
"solution": [
"Elle a des poils et allaite ses petits.",
"Ce n'est pas un oiseau : c'est un **mammifère**."
]
}
},
"s-corps": {
"def": [
[
"Articulation",
"Endroit où le corps plie, là où les muscles font bouger les os (coude, genou)."
],
[
"Nutriments",
"Ce que deviennent les aliments après la digestion ; ils passent dans le sang."
],
[
"Puberté",
"Période (entre 8 et 14 ans environ) où le corps grandit vite et se transforme, chacun à son rythme."
]
],
"regles": [
"Pour bouger, les **muscles tirent sur les os** au niveau des articulations.",
"Une alimentation **équilibrée** mélange les familles : fruits et légumes, féculents, produits laitiers, viande-poisson-œufs, peu de sucre et de gras. On boit de l'eau.",
"Digestion : bouche → œsophage → estomac → intestins.",
"Les **poumons** prennent le dioxygène de l'air ; le **cœur** envoie le sang dans tout le corps.",
"Le sommeil et l'activité physique sont indispensables."
],
"methode": {
"titre": "Pour composer un repas équilibré",
"etapes": [
"Je prends des fruits ou des légumes.",
"J'ajoute un féculent et un produit laitier.",
"J'ajoute de la viande, du poisson ou des œufs.",
"Je limite le sucre et le gras, et je bois de l'eau."
]
},
"piege": "Croire que tous les microbes rendent malade : la plupart sont **inoffensifs**. On se protège des autres en se lavant les mains, avec les vaccins et l'hygiène.",
"exemple": {
"enonce": "Comment le bras peut-il plier au coude ?",
"solution": [
"Le coude est une **articulation**.",
"Un muscle **tire** sur un os du bras.",
"L'os bouge au niveau du coude : le bras se plie."
]
}
},
"s-environnement": {
"def": [
[
"Chaîne alimentaire",
"Elle montre qui mange qui."
],
[
"Producteurs",
"Les végétaux : ils fabriquent leur matière grâce à la lumière."
],
[
"Décomposeurs",
"Vers de terre, champignons : ils recyclent les feuilles mortes en sels minéraux."
],
[
"Écosystème",
"Un milieu + les êtres vivants qui y vivent."
]
],
"regles": [
"La flèche veut dire **« est mangé par »** : herbe → lapin → renard.",
"Les plantes ont besoin d'eau, de lumière, d'air et de sels minéraux pour pousser.",
"Une graine germe avec de l'eau, de l'air et une température favorable.",
"Les animaux sont des **consommateurs**. Plusieurs chaînes reliées forment un **réseau alimentaire**.",
"L'humain modifie l'écosystème : pollution, déforestation, mais aussi protection (réserves, tri et recyclage)."
],
"methode": {
"titre": "Pour construire une chaîne alimentaire",
"etapes": [
"Je commence par le végétal (le producteur).",
"J'écris ensuite celui qui le mange.",
"Je relie avec une flèche qui veut dire « est mangé par ».",
"Je continue jusqu'au dernier mangeur."
]
},
"piege": "Dessiner la flèche à l'envers (renard → lapin) : la flèche va de celui qui est mangé vers celui qui mange.",
"exemple": {
"enonce": "Range dans une chaîne : renard, herbe, lapin.",
"solution": [
"L'herbe est le producteur : elle vient en premier.",
"Le lapin mange l'herbe, le renard mange le lapin.",
"**herbe → lapin → renard**"
]
}
},
"s-terre": {
"def": [
[
"Étoile",
"Le Soleil est une étoile ; la Terre est une planète qui tourne autour."
],
[
"Météo",
"Le temps qu'il fait un jour."
],
[
"Climat",
"Le temps habituel sur de longues années."
]
],
"regles": [
"Le Soleil est une **étoile**. La Lune tourne autour de la Terre.",
"La Terre tourne **sur elle-même en 24 h** : la moitié éclairée a le jour, l'autre la nuit.",
"Elle fait le **tour du Soleil en environ 365 jours** (un an).",
"Son **axe est penché** : c'est pour cela qu'il y a des saisons.",
"8 planètes : Mercure, Vénus, la Terre, Mars, Jupiter, Saturne, Uranus, Neptune.",
"Séismes et volcans : on s'en protège par la prévention (alertes, constructions adaptées, bons gestes)."
],
"methode": {
"titre": "Pour expliquer le jour et la nuit",
"etapes": [
"Je rappelle que la Terre tourne sur elle-même en 24 h.",
"Je dis que le Soleil n'éclaire qu'une moitié à la fois.",
"Côté éclairé : le jour ; l'autre côté : la nuit."
]
},
"piege": "Confondre les deux mouvements : sur elle-même en **24 h** (jour et nuit), autour du Soleil en **un an**.",
"exemple": {
"enonce": "Pourquoi fait-il nuit chez toi pendant qu'il fait jour de l'autre côté de la Terre ?",
"solution": [
"La Terre tourne sur elle-même comme une toupie.",
"Ta moitié de la Terre n'est plus éclairée par le Soleil : c'est la nuit.",
"L'autre moitié est éclairée : c'est le jour."
]
}
},
"s-objets": {
"def": [
[
"Objet technique",
"Objet fabriqué par l'humain pour répondre à un besoin."
],
[
"Fonction",
"À quoi sert l'objet."
],
[
"Fonctionnement",
"Comment l'objet marche."
]
],
"regles": [
"Un objet est fait de **matériaux** : bois, métal, plastique, verre, tissu…",
"On choisit un matériau pour ses **qualités** : léger, solide, transparent, isolant.",
"Les objets évoluent : le téléphone fixe à cadran est devenu smartphone.",
"Certains matériaux sont **recyclables** : verre, métal, papier."
],
"methode": {
"titre": "Pour concevoir un objet",
"etapes": [
"Je pars du **besoin**.",
"J'écris le **cahier des charges**.",
"Je cherche des idées et je fais des croquis.",
"Je fabrique un **prototype** et je fais des essais.",
"J'améliore l'objet."
]
},
"piege": "Confondre fonction et fonctionnement : la **fonction** dit à quoi il sert, le **fonctionnement** dit comment il marche.",
"exemple": {
"enonce": "À quel besoin répond une gourde ?",
"solution": [
"Une gourde est un objet technique.",
"Elle sert à **transporter de l'eau** : c'est sa fonction."
]
}
},
"s-numerique": {
"def": [
[
"Algorithme",
"Suite d'instructions précises, dans l'ordre, pour arriver à un résultat (comme une recette)."
],
[
"Boucle",
"Elle répète des instructions."
],
[
"Condition",
"« si… alors » : l'action se fait seulement si c'est vrai."
]
],
"regles": [
"Un robot ne devine rien : il suit **à la lettre** les instructions.",
"Programmer, c'est écrire ces instructions, **dans l'ordre**.",
"Un ordinateur traite des données grâce à des programmes.",
"Internet est un réseau d'ordinateurs reliés.",
"Les données personnelles (nom, photo, adresse) se protègent : on ne les partage pas avec des inconnus."
],
"methode": {
"titre": "Pour écrire un programme",
"etapes": [
"Je découpe le trajet en petites instructions.",
"Je les écris dans l'ordre.",
"Si une action se répète, j'utilise une boucle.",
"Si l'action dépend d'un capteur, j'écris « si… alors »."
]
},
"piege": "Changer l'ordre des instructions : « avance, tourne » et « tourne, avance » ne mènent pas au même endroit.",
"exemple": {
"enonce": "Quel programme court fait tracer un carré au robot ?",
"solution": [
"Un carré a 4 côtés pareils.",
"**répéter 4 fois : avancer, tourner à droite**",
"La boucle évite d'écrire 4 fois la même chose."
]
}
},
"h-temps": {
"def": [
[
"Siècle",
"100 ans. S'écrit en chiffres romains : XXIe siècle."
],
[
"Millénaire",
"1 000 ans."
],
[
"Frise chronologique",
"Ligne du temps, du plus ancien (à gauche) au plus récent (à droite), avec une échelle régulière."
]
],
"regles": [
"Siècle d'une date : **nombre de centaines + 1** (sauf années rondes : 1900 est encore au XIXe).",
"Préhistoire ; Antiquité (dès l'écriture, vers −3300) ; Moyen Âge (476-1492) ; Temps modernes (1492-1789) ; époque contemporaine (depuis 1789).",
"Avant J.-C., on compte à rebours : −52 est plus ancien que −27. **L'an 0 n'existe pas.**",
"I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1 000 ; IV = 4, IX = 9."
],
"methode": {
"titre": "Pour trouver le siècle d'une date",
"etapes": [
"Je prends le nombre de centaines : 1789 → 17.",
"J'ajoute 1 : 17 + 1 = 18.",
"J'écris en chiffres romains : XVIIIe siècle.",
"Année ronde (1900) ? Je n'ajoute pas 1 : XIXe."
]
},
"piege": "Dire que 1515 est au XVe siècle : 15 + 1 = 16, donc **XVIe siècle**, car le premier siècle a commencé en l'an 1.",
"exemple": {
"enonce": "En quel siècle est 1515 ?",
"solution": [
"Centaines : 15.",
"15 + 1 = 16.",
"1515 est au **XVIe siècle**."
]
}
},
"h-origines": {
"def": [
[
"Paléolithique",
"Les humains sont nomades, chasseurs-cueilleurs (peintures de Lascaux)."
],
[
"Néolithique",
"Vers −10 000 au Proche-Orient : les humains deviennent agriculteurs et éleveurs, et se sédentarisent."
],
[
"Romanisation",
"La Gaule adopte villes, routes, aqueducs et langue latine des Romains."
]
],
"regles": [
"Les Gaulois sont des Celtes, appelés ainsi par les Romains.",
"**−52 : Alésia**, Jules César bat Vercingétorix ; la Gaule devient romaine (gallo-romaine).",
"Les Grecs racontent l'Iliade et l'Odyssée, les dieux de l'Olympe. **Athènes** invente une forme de démocratie.",
"Rome, fondée selon la légende par Romulus en −753, devient un immense empire autour de la Méditerranée."
],
"methode": {
"titre": "Pour ranger deux dates avant J.-C.",
"etapes": [
"Je regarde les deux nombres négatifs.",
"Le plus grand nombre après le signe − est le plus ancien.",
"Je place le plus ancien à gauche sur la frise."
]
},
"piege": "Croire que −52 est plus récent que −753 parce que 52 est petit : non, −753 est **plus ancien**, Rome existe avant Alésia.",
"exemple": {
"enonce": "Range : Alésia, fondation de Rome (légende), début du Néolithique.",
"solution": [
"Néolithique : vers −10 000.",
"Rome : −753.",
"Alésia : −52.",
"Ordre : **Néolithique → Rome → Alésia**."
]
}
},
"h-rois": {
"def": [
[
"Monarchie absolue",
"Le roi a tous les pouvoirs, comme Louis XIV."
],
[
"Capétiens",
"Famille de rois qui commence avec Hugues Capet en 987."
]
],
"regles": [
"Clovis, roi des Francs, se fait baptiser vers 496.",
"**800** : Charlemagne est couronné empereur.",
"**987** : Hugues Capet devient roi. Au Moyen Âge, les seigneurs vivent dans des châteaux forts, les paysans travaillent la terre.",
"**1515** : François Ier devient roi (Marignan), aime les arts de la Renaissance, invite Léonard de Vinci ; en 1539 il impose le français dans les actes officiels.",
"Louis XIV, le « Roi-Soleil », règne de **1643 à 1715** et fait construire **Versailles**."
],
"methode": {
"titre": "Pour retenir les rois",
"etapes": [
"J'associe chaque roi à une date : Charlemagne 800, Hugues Capet 987, François Ier 1515.",
"J'associe chaque roi à un mot : Renaissance, Versailles…",
"Je les place sur une frise dans l'ordre."
]
},
"piege": "Confondre Charlemagne et Clovis : Clovis est baptisé vers **496**, Charlemagne est couronné empereur en **800**.",
"exemple": {
"enonce": "Qui fait construire Versailles, et quel pouvoir a-t-il ?",
"solution": [
"C'est **Louis XIV**, le « Roi-Soleil » (1643-1715).",
"Il a tous les pouvoirs : la **monarchie absolue**."
]
}
},
"h-revolution": {
"def": [
[
"Bastille",
"Prison, symbole du pouvoir du roi, prise le 14 juillet 1789."
],
[
"Code civil",
"Lois communes à tous, créées par Napoléon."
]
],
"regles": [
"**14 juillet 1789** : le peuple de Paris prend la Bastille.",
"4 août 1789 : les privilèges sont abolis. 26 août : Déclaration des droits de l'homme et du citoyen.",
"« Les hommes naissent et demeurent **libres et égaux en droits**. »",
"**1792** : la royauté est abolie, c'est la Ire République. Louis XVI est exécuté en 1793.",
"Napoléon prend le pouvoir en 1799, devient **empereur en 1804** ; Code civil, lycées, préfets. Vaincu à Waterloo en 1815."
],
"methode": {
"titre": "Pour retenir la suite des événements",
"etapes": [
"1789 : la Révolution (Bastille, privilèges, Déclaration).",
"1792 : la République.",
"1804 : l'Empire de Napoléon.",
"1815 : Waterloo."
]
},
"piege": "Croire que la République commence en 1789 : la royauté n'est abolie qu'en **1792**.",
"exemple": {
"enonce": "Que se passe-t-il en 1789 ?",
"solution": [
"14 juillet : prise de la Bastille.",
"4 août : abolition des privilèges.",
"26 août : **Déclaration des droits de l'homme et du citoyen**."
]
}
},
"h-republique": {
"def": [
[
"Suffrage universel masculin",
"Tous les hommes (de 21 ans et plus en 1848) peuvent voter."
],
[
"Lois Jules Ferry",
"Lois de 1881-1882 qui rendent l'école gratuite, laïque et obligatoire."
]
],
"regles": [
"**1848** : abolition de l'esclavage dans les colonies françaises et suffrage universel masculin.",
"Symboles : Liberté, Égalité, Fraternité ; drapeau tricolore ; Marianne ; la Marseillaise ; le 14 Juillet.",
"Lois Jules Ferry (**1881-1882**) : école gratuite, laïque, obligatoire de 6 à 13 ans, filles et garçons.",
"**1905** : séparation des Églises et de l'État.",
"**1944** : droit de vote des femmes (premier vote en 1945). 1958 : Ve République. 1974 : vote à 18 ans."
],
"methode": {
"titre": "Pour retenir la conquête du vote",
"etapes": [
"1848 : les hommes de 21 ans et plus.",
"1944 : les femmes (elles votent en 1945).",
"1974 : vote dès 18 ans."
]
},
"piege": "Croire que tout le monde vote dès 1848 : seuls **les hommes** votent ; les femmes obtiennent ce droit en **1944**.",
"exemple": {
"enonce": "Une femme de 20 ans peut-elle voter en 1950 ?",
"solution": [
"Depuis 1944, les femmes ont le droit de vote.",
"Mais avant 1974, il faut 21 ans.",
"Donc **non**, elle est trop jeune."
]
}
},
"h-industrie": {
"def": [
[
"Révolution industrielle",
"Au XIXe siècle, la machine à vapeur au charbon fait tourner les usines et avancer les trains."
],
[
"Exode rural",
"Des paysans quittent les campagnes pour travailler en ville dans les usines."
]
],
"regles": [
"La **machine à vapeur** est alimentée au **charbon**.",
"Les ouvriers travaillent longtemps, parfois dès l'enfance, dans des conditions dures (mines).",
"Lois : droit de grève (**1864**), interdiction du travail des enfants de moins de 12 ans dans l'industrie (**1874**), syndicats (**1884**).",
"Fin du XIXe siècle : l'électricité et le moteur à explosion arrivent."
],
"methode": {
"titre": "Pour expliquer l'exode rural",
"etapes": [
"Les usines sont en ville et cherchent des ouvriers.",
"Des paysans quittent la campagne pour y travailler.",
"Les villes grandissent."
]
},
"piege": "Croire que l'électricité lance la révolution industrielle : au départ, c'est la **machine à vapeur au charbon** ; l'électricité arrive à la fin du XIXe siècle.",
"exemple": {
"enonce": "Pourquoi les villes grandissent-elles au XIXe siècle ?",
"solution": [
"La machine à vapeur fait tourner de nombreuses usines.",
"Les paysans viennent y travailler : c'est l'**exode rural**."
]
}
},
"h-guerres": {
"def": [
[
"Poilus",
"Les soldats français de la Première Guerre mondiale, dans les tranchées."
],
[
"Shoah",
"Le génocide des Juifs organisé par les nazis."
],
[
"Armistice",
"Accord qui arrête les combats, signé le 11 novembre 1918."
]
],
"regles": [
"Première Guerre mondiale : **1914-1918**, armistice le **11 novembre 1918**.",
"Seconde Guerre mondiale : **1939-1945**. L'Allemagne nazie d'Hitler occupe la France ; génocide des Juifs et des Tsiganes.",
"Des Français entrent dans la **Résistance**, autour du général de Gaulle. Fin en Europe : **8 mai 1945**.",
"**1957** : six pays fondent la Communauté économique européenne.",
"Aujourd'hui : l'Union européenne compte 27 pays ; l'euro en pièces et billets depuis 2002."
],
"methode": {
"titre": "Pour ne pas mélanger les deux guerres",
"etapes": [
"1re guerre : 1914-1918, tranchées, poilus, 11 novembre.",
"2e guerre : 1939-1945, nazis, Résistance, 8 mai.",
"Après : l'Europe construit la paix."
]
},
"piege": "Inverser les fêtes : le **11 novembre** rappelle la fin de la Première Guerre (1918), le **8 mai** la fin de la Seconde en Europe (1945).",
"exemple": {
"enonce": "Combien d'années dure la Seconde Guerre mondiale ?",
"solution": [
"Elle dure de 1939 à 1945.",
"1945 − 1939 = **6 ans**."
]
}
},
"g-reperes": {
"def": [
[
"Légende",
"Elle dit ce que veulent dire les couleurs et les symboles de la carte."
],
[
"Échelle",
"Elle indique de combien la réalité a été réduite."
]
],
"regles": [
"Une carte a un **titre**, une **légende**, une **orientation** (le nord en haut) et une **échelle**.",
"Points cardinaux : nord, sud, est, ouest.",
"6 continents : Afrique, Amérique, Asie, Europe, Océanie, Antarctique (sans habitants permanents).",
"5 océans : Pacifique (le plus grand), Atlantique, Indien, Arctique, Austral.",
"Fleuves de France : Loire (le plus long), Seine, Rhône, Garonne, Rhin. Montagnes : Alpes, Pyrénées, Massif central, Jura, Vosges."
],
"methode": {
"titre": "Pour lire une carte",
"etapes": [
"Je lis le titre : de quoi parle la carte ?",
"Je lis la légende.",
"Je repère le nord (en haut).",
"J'utilise l'échelle pour les distances."
]
},
"piege": "Oublier que la France n'est pas qu'en Europe : elle a aussi des territoires d'**outre-mer** sur plusieurs océans.",
"exemple": {
"enonce": "Échelle : 1 cm = 1 km. Deux villages sont à 4 cm sur la carte. Quelle distance en vrai ?",
"solution": [
"1 cm représente 1 km.",
"4 × 1 km = **4 km**."
]
}
},
"g-habiter": {
"def": [
[
"Habiter",
"Se loger, travailler, se déplacer, se cultiver, se soigner quelque part."
],
[
"Écoquartier",
"Quartier qui économise l'énergie, recycle et laisse de la place à la nature et aux mobilités douces."
],
[
"Métropole",
"Très grande ville qui attire (emplois, université, aéroport)."
]
],
"regles": [
"En **ville** : beaucoup d'habitants, d'immeubles, de services.",
"À la **campagne** (espace rural) : champs, villages, moins d'habitants.",
"Autour des métropoles : des espaces **périurbains**.",
"Espaces de faible densité (montagnes, campagnes isolées) : peu d'habitants.",
"Les **littoraux** attirent habitants et touristes, mais sont fragiles (érosion, montée des eaux)."
],
"methode": {
"titre": "Pour décrire comment on habite un lieu",
"etapes": [
"Où se loge-t-on ?",
"Où travaille-t-on et comment se déplace-t-on ?",
"Où se cultive-t-on et se soigne-t-on ?"
]
},
"piege": "Croire qu'habiter, c'est seulement avoir un logement : c'est aussi travailler, se déplacer, apprendre et se divertir.",
"exemple": {
"enonce": "Cite deux choses qui rendent un écoquartier « mieux habité ».",
"solution": [
"Il économise l'énergie et recycle.",
"Il laisse de la place à la nature et au vélo, à la marche."
]
}
},
"g-monde": {
"def": [
[
"Acheminer",
"Transporter jusqu'à l'endroit où l'on consomme."
],
[
"Foyer de peuplement",
"Région où vivent beaucoup d'humains : Asie de l'Est, Asie du Sud, Europe."
]
],
"regles": [
"L'eau potable arrive par des canalisations, l'électricité par des lignes, les aliments par camion, train ou bateau.",
"Il faut **éviter le gaspillage**.",
"On se déplace en voiture, train, avion, bateau ; les grandes villes ont gares, ports, aéroports.",
"Internet relie le monde par des **câbles** (même sous les océans) et des satellites ; certaines zones restent mal connectées.",
"Plus de **8 milliards** d'humains, très inégalement répartis ; les déserts chauds ou froids sont presque vides."
],
"methode": {
"titre": "Pour suivre le trajet d'un produit",
"etapes": [
"Où est-il produit ?",
"Par quel transport arrive-t-il ?",
"Où est-il consommé ?"
]
},
"piege": "Croire qu'Internet passe surtout « par l'air » : il utilise beaucoup de **câbles**, même au fond des océans.",
"exemple": {
"enonce": "Comment ta banane a-t-elle pu arriver jusqu'à toi ?",
"solution": [
"Elle est produite loin, puis peut traverser un océan en **bateau**.",
"Elle finit le trajet en camion ou en train jusqu'au magasin."
]
}
},
"e-saluer": {
"def": [
[
"Hello! / Hi!",
"Bonjour, salut."
],
[
"Goodbye! / Bye!",
"Au revoir."
],
[
"Nice to meet you!",
"Enchanté(e)."
]
],
"regles": [
"What's your name? – **My name is…** / I'm…",
"How are you? – I'm fine, thank you.",
"How old are you? – **I'm ten.**",
"Where do you live? – I live in France.",
"Good morning / Good afternoon / Good evening selon le moment.",
"Présenter quelqu'un : This is my friend Tom."
],
"methode": {
"titre": "Pour te présenter",
"etapes": [
"Je salue : Hello!",
"Je dis mon prénom : My name is…",
"Je dis mon âge : I'm ten.",
"Je dis où j'habite : I live in France."
]
},
"piege": "Dire « I have ten » : en anglais, on « est » 10 ans : **I'm ten.**",
"exemple": {
"enonce": "Présente-toi : Léo, 10 ans, en France.",
"solution": [
"Hello! My name is Léo.",
"I'm ten.",
"I live in France. Goodbye!"
]
}
},
"e-nombres": {
"def": [
[
"What time is it?",
"Quelle heure est-il ?"
],
[
"o'clock",
"L'heure pile : three o'clock = 3 h."
]
],
"regles": [
"one, two, three… ten, eleven, twelve, thirteen… twenty ; thirty, forty, fifty… a hundred.",
"Jours : Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday (**toujours une majuscule**).",
"Mois : January, February, March…",
"When is your birthday? – It's in May.",
"half past three = 3 h 30 ; quarter past three = 3 h 15.",
"Date : It's the first (1st), second (2nd), third (3rd)… of June."
],
"methode": {
"titre": "Pour dire l'heure",
"etapes": [
"Heure pile : It's three o'clock.",
"Et quart : quarter past three.",
"Et demie : half past three."
]
},
"piege": "Écrire « monday » : les jours prennent **toujours une majuscule** en anglais : Monday.",
"exemple": {
"enonce": "Dis en anglais : il est 3 h 30.",
"solution": [
"« Et demie » se dit half past.",
"**It's half past three.**"
]
}
},
"e-vocab": {
"def": [
[
"red / blue / green / yellow",
"rouge / bleu / vert / jaune"
],
[
"pencil / pen / rubber / ruler",
"crayon / stylo / gomme / règle"
],
[
"school bag / book",
"cartable / livre"
]
],
"regles": [
"Couleurs : red, blue, green, yellow, black, white, pink, orange.",
"Animaux : cat, dog, bird, fish, horse, rabbit.",
"L'adjectif se place **avant le nom** : a red pen = un stylo rouge.",
"Pluriel : on ajoute souvent un **s** (cats), mais **l'adjectif ne change jamais** : two red pens.",
"Pluriels irréguliers : mouse → mice, child → children, fish → fish."
],
"methode": {
"titre": "Pour dire « deux stylos rouges »",
"etapes": [
"Je mets le nombre : two.",
"Je mets l'adjectif, sans s : red.",
"Je mets le nom au pluriel : pens."
]
},
"piege": "Écrire « two pens reds » : l'adjectif va **avant** le nom et ne prend **jamais de s** : two red pens.",
"exemple": {
"enonce": "Traduis : trois chats noirs.",
"solution": [
"Adjectif avant le nom, sans s.",
"**three black cats**"
]
}
},
"e-famille": {
"def": [
[
"mother / mum, father / dad",
"mère, père"
],
[
"sister, brother",
"sœur, frère"
],
[
"grandmother / grandma, grandfather / grandpa",
"grand-mère, grand-père"
]
],
"regles": [
"I have got a sister. = J'ai une sœur.",
"**I have got**, mais **he / she has got**.",
"He is tall. (il est grand) She is short.",
"She has got long hair and brown eyes.",
"Possession avec **'s** : Tom's dog = le chien de Tom.",
"his (à lui) / her (à elle) : his bike, her bike."
],
"methode": {
"titre": "Pour décrire quelqu'un",
"etapes": [
"Je dis qui c'est : This is my brother.",
"Je dis comment il est avec is : He is tall.",
"Je dis ce qu'il a avec has got : He has got brown eyes."
]
},
"piege": "Dire « she have got » : à la 3e personne, c'est **she has got**.",
"exemple": {
"enonce": "Traduis : le vélo de Tom, c'est son vélo (à lui).",
"solution": [
"Le vélo de Tom = **Tom's bike**.",
"à lui = his : **his bike**."
]
}
},
"e-gouts": {
"def": [
[
"I like… / I don't like…",
"J'aime… / Je n'aime pas…"
],
[
"I can… / I can't…",
"Je sais… / Je ne sais pas…"
]
],
"regles": [
"Nourriture : apple, banana, bread, cheese, chips (frites), pizza, milk, orange juice.",
"Do you like chocolate? – **Yes, I do.** / **No, I don't.**",
"I can swim. = Je sais nager. I can't dance. = Je ne sais pas danser.",
"My favourite sport is football.",
"3e personne : **she likes** music (avec un s), he doesn't like."
],
"methode": {
"titre": "Pour répondre à « Do you like…? »",
"etapes": [
"Si j'aime : Yes, I do.",
"Si je n'aime pas : No, I don't.",
"Je peux ajouter : I like… / I don't like…"
]
},
"piege": "Dire « she like » : à la 3e personne, on ajoute un **s** : she likes.",
"exemple": {
"enonce": "Dis : Je sais nager, mais je ne sais pas danser.",
"solution": [
"Je sais = I can ; je ne sais pas = I can't.",
"**I can swim, but I can't dance.**"
]
}
},
"e-routine": {
"def": [
[
"What's the weather like?",
"Quel temps fait-il ?"
],
[
"Présent simple",
"Il dit une habitude : I play football every Wednesday."
]
],
"regles": [
"It's sunny (ensoleillé), rainy (pluvieux), cloudy (nuageux), windy (venteux), cold (froid), hot (chaud).",
"I get up at seven. I have breakfast.",
"I go to school. I go to bed at nine.",
"3e personne : **she gets up**, **he goes** to school."
],
"methode": {
"titre": "Pour raconter ta journée",
"etapes": [
"Le matin : I get up at seven. I have breakfast.",
"Ensuite : I go to school.",
"Le soir : I go to bed at nine."
]
},
"piege": "Dire « she get up » : à la 3e personne du présent simple, il faut un **s** : she gets up, he goes.",
"exemple": {
"enonce": "Raconte la journée de Lily (habitude).",
"solution": [
"**She gets up** at seven.",
"**She goes** to school.",
"She goes to bed at nine."
]
}
},
"e-culture": {
"def": [
[
"The United Kingdom",
"Le Royaume-Uni : Angleterre, Écosse, pays de Galles, Irlande du Nord."
]
],
"regles": [
"Capitale du Royaume-Uni : **Londres** (London), avec Big Ben et la Tamise.",
"Capitale des États-Unis : **Washington** ; la plus grande ville est New York.",
"Fêtes : Halloween (31 octobre, « Trick or treat! »), Christmas (Noël), Thanksgiving aux États-Unis (en novembre).",
"L'anglais est langue officielle au Canada (avec le français), en Australie, Irlande, Inde, Nigeria, Afrique du Sud…",
"a lift (UK) = an elevator (US) = un ascenseur."
],
"methode": {
"titre": "Pour présenter un pays anglophone",
"etapes": [
"Je donne son nom en anglais.",
"Je donne sa capitale.",
"Je cite une fête ou un monument."
]
},
"piege": "Croire que New York est la capitale des États-Unis : c'est la plus grande ville, mais la capitale est **Washington**.",
"exemple": {
"enonce": "Quels pays forment le Royaume-Uni ?",
"solution": [
"L'Angleterre, l'Écosse, le pays de Galles et l'Irlande du Nord.",
"Capitale : **London**."
]
}
}
};
FICHES.config={"app": "cire", "nomApp": "Cire · Cycle 3", "accent": "#5146D9", "accentClair": "#ECEAFF", "police": {"normal": "lib/polices/LibertinusSans-Regular.otf", "bold": "lib/polices/LibertinusSans-Bold.otf", "italics": "lib/polices/LibertinusSans-Italic.otf"}, "policeWord": "Arial", "pdfmake": "lib/pdfmake.min.js", "secours": "lib/polices/DejaVuSans-secours.ttf", "labels": {"defaut": {"retiens": "Je retiens", "def": "Les mots à connaître", "regles": "Les règles", "methode": "La méthode", "piege": "Attention au piège", "exemple": "Un exemple"}, "hg": {"regles": "Les repères"}, "en": {"regles": "Structures et mots modèles"}, "sci": {"regles": "L'essentiel"}}};
