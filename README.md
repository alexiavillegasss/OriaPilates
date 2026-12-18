# Oria • Studio Pilates

Site vitrine d'**Oria Studio Pilates**, le premier studio de Pilates Reformer à Langlade, dans la Vaunage.
📍 524 chemin des Rouzaous, 30980 Langlade — 06 31 33 51 14 · 07 88 07 21 90 — pilates.oria@gmail.com

---

## Contenu du site (une seule page)

1. **Animation d'ouverture en rideau** : rideau marron, le logo Oria apparaît, puis le rideau s'ouvre sur les côtés.
2. **Bandeau défilant + en-tête fixes** : « Nouveau studio Pilates dans la Vaunage », logo Oria et menu (3 traits sur téléphone, liens sur ordinateur).
3. **Photo du studio** avec le bouton « Être informé de l'ouverture ».
4. **Bienvenue chez Oria** : présentation du studio (6 Reformer, petits groupes, tous niveaux).
5. **Le Reformer** : présentation de la machine (photo à venir).
6. **Réserver ma séance** : réservation via l'application bsport, téléphone illustré et planning hebdomadaire des cours (cours de 50 minutes).
7. **Tarifs** : séance d'essai, cours à l'unité, packs et abonnements (6 mois d'engagement), −10 % pour les étudiants.
8. **L'équipe** : Sharon, Maeliss et Anne (carrousel, une coach à la fois).
9. **Nous contacter** : formulaire envoyé par e-mail, adresse, carte Google Maps, téléphones et horaires.
10. **FAQ** : questions qui s'ouvrent au clic.

## Fichiers

- `index.html` : le contenu de la page
- `assets/css/style.css` : l'apparence (couleurs, polices, mise en page)
- `assets/js/main.js` : l'animation, le menu, le carrousel et l'envoi des formulaires
- `assets/images/` : les photos et logos

## Formulaires

Le formulaire « Nous contacter » et l'inscription « Être informé de l'ouverture » sont envoyés à **pilates.oria@gmail.com** grâce au service gratuit FormSubmit.
L'adresse se règle en haut du fichier `assets/js/main.js` (ligne `const ORIA_EMAIL = ...`).
La première fois, FormSubmit envoie un e-mail « Activate Form » : il faut cliquer une fois sur le bouton pour activer la réception.

## Ajouter une question à la FAQ

Dans `index.html`, section `FAQ`, copier un bloc `<details class="faq-item">…</details>` et remplacer la question et la réponse.

## Voir le site sur son ordinateur

Double-cliquer sur `index.html` pour l'ouvrir dans le navigateur.
