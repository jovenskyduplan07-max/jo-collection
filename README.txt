# JO Collection — version organisée

## Structure
- `index.html` : structure de la boutique.
- `css/style.css` : styles généraux, conservés sans refonte visuelle.
- `css/decorations.css` : styles saisonniers et animations décoratives.
- `js/app.js` : logique principale de la boutique.
- `js/seasonal-events.js` : thèmes et calendrier des événements additionnels.

## Déploiement
Téléversez l'ensemble du contenu du dossier en conservant exactement cette arborescence. Ne téléversez pas uniquement `index.html`, car il charge les fichiers CSS et JavaScript externes.

## Prévisualiser une décoration
Ajoutez à l'URL `?saison=blackfriday`, `?saison=cybermonday`, `?saison=halloween`, `?saison=peres` ou `?saison=rentree`.
Pour tester une date réelle : `?date=2027-11-26`.
Pour désactiver temporairement l'événement forcé : retirez le paramètre `saison`.

## Dates utilisées
- Fête des pères : dernier dimanche de juin (calendrier haïtien).
- Rentrée : fenêtre indicative du 15 août au 30 septembre, à ajuster selon le calendrier scolaire.
- Halloween : du 24 au 31 octobre.
- Black Friday : du samedi précédent au vendredi calculé à partir du quatrième jeudi de novembre (Thanksgiving américain).
- Cyber Monday : lundi suivant Black Friday.

Les autres fenêtres déjà présentes dans le site sont conservées.
