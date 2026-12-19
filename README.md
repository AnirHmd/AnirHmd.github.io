# Portfolio d'Anir Hamdaoui

Portfolio personnel inspiré de Windows XP, disponible en français et en anglais. Les trois pages présentent le profil, les expériences et les projets.

## Pages

- Accueil
- Expérience
- Projets

## Fonctions interactives

- Menu Démarrer avec mode nuit et choix de langue mémorisés dans le navigateur.
- Paint : dessin à la souris ou au doigt, gomme, annulation, export PNG et partage vers une application de courriel lorsque l'appareil le permet.
- Écran de veille après deux minutes d'inactivité.
- À la première ouverture de l’accueil dans un onglet, l’animation de démarrage XP dure 2,2 secondes. Le bouton Passer et la touche Échap permettent de l’écourter.

Le site est statique et ne demande aucune installation. Dans le dépôt GitHub, ouvrez `index.html` ; dans la copie de publication Sites, les fichiers sont dans `dist/`.

## Modifier le site

- Les trois fichiers HTML contiennent le contenu des pages.
- `style.css` regroupe l'apparence Windows XP et les règles pour mobile.
- `translations.js` contient les textes anglais.
- `app.js` gère l'horloge, la langue, le thème, le menu et les cartes.
- `extras.js` gère Paint et l'écran de veille.
- `boot.js` gère l'écran de démarrage et tente de jouer `windows-xp-startup.wav` si le navigateur autorise la lecture automatique.
- Le son correspond à la [vidéo fournie](https://youtu.be/7nQ2oiVqKHw) ; le fichier WAV provient d'une [archive publique](https://github.com/harshit17chaudhary/DSP_project/blob/master/Windows%20XP%20Startup.wav).
- `portrait.jpg`, `windows-xp-logo.png`, `Fond portfolio.png` et `night-wallpaper.jpg` sont les images du portfolio.
