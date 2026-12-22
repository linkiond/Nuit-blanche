# Modifier un jeu avec Gemini

Chaque jeu est dans un seul fichier de ce dossier : ses cartes, ses règles, ses écrans et ses actions. Tu peux donc donner un fichier à Gemini sans lui montrer le reste.

## Les étapes

1. Ouvre le fichier du jeu sur GitHub, par exemple `jeux/pris-sur-le-fait.js`.
2. Touche le bouton « Copy raw file » en haut à droite du code.
3. Colle le tout dans Gemini avec la consigne plus bas.
4. Copie le fichier complet qu'il te rend.
5. Sur GitHub, touche le crayon « Edit this file », efface tout, colle, puis « Commit changes ».
6. Attends une minute et recharge l'appli.

Si le jeu ne marche plus, touche « History » sur le fichier, ouvre la version d'avant et recolle-la.

## La consigne à coller

> Voici un jeu de mon appli de soirée, en JavaScript simple, sans bibliothèque. Je veux que tu [ce que tu veux changer].
> Rends-moi le fichier complet, prêt à coller, sans rien couper.
> Garde le `ajoute('...', {...})`, le nom des actions et le format des cartes.
> N'invente pas de fonction : tu peux utiliser seulement celles déjà présentes dans ce fichier et celles de la liste ci-dessous.
> Le texte est en français parlé, au tutoiement, sans faute, et valable pour une fille comme pour un garçon.
>
> Fonctions communes : `carte(html)` une carte, `dos(html)` un dos de carte, `mid(html)` un écran centré, `btn(texte, action, valeur, 'main' ou 'alt')` un bouton, `gens([[prénom, numéro]], action)` la grille des joueurs, `q(texte)` le texte d'une question, `tete(prénom)` le grand médaillon, `scores(prénoms, points)`, `perd(g, texte)` la pénalité du dernier, `rejouer()`, `pan(titre, html)` un bloc de réglages, `choix([[clé, titre, explication]], action, choisi)`, `draw(clé, liste)` tire une carte sans répétition, `penalty()`, `lastOne(g)` finit la partie, `joueSon('nom')` avec un nom parmi carte, tinte, bon, rate, compte, top, coeur, boum, vrai, faux, jeton, revele, fini, gagne, `mienne('...')` pioche une carte ajoutée par les joueurs, `rnd(n)`, `mix(liste)`, `esc(texte)`, `render()`.
> L'état de la partie est dans `g` : `g.s` l'étape, `g.pl` les prénoms, `g.i` le joueur en cours, `g.pts` les points.

## Changer seulement les cartes

Depuis l'appli, sans GitHub : Réglages, puis « Mes cartes ». Tu peux y coller une liste entière, une carte par ligne. Ces cartes restent sur ton téléphone.

Pour les changer pour tout le monde, il faut passer par le fichier.

Pas besoin de Gemini : les cartes sont en haut du fichier, une par ligne, entre guillemets, avec une virgule à la fin. Ajoute, enlève ou corrige une ligne, puis « Commit changes ».
