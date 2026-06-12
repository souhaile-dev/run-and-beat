# RUN & BEAT — Inscription événement

Site React + Vite + Tailwind CSS v4, avec fond animé (équaliseur + lignes de piste),
formulaire d'inscription en style "dossard de course" connecté à Firebase Firestore.

## Démarrage local

```bash
npm install
npm run dev
```

## Firebase

La config Firebase est déjà renseignée dans `src/firebase.js`. Il faut juste activer
Firestore et poser les règles :

1. https://console.firebase.google.com → ton projet `event-1a61d`
2. **Build > Firestore Database** → Create database (mode production, région proche, ex europe-west)
3. Onglet **Rules**, colle :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /participants/{docId} {
      allow create: if true;
      allow read, update, delete: if false;
    }
  }
}
```

Cela permet à n'importe qui d'envoyer le formulaire, mais personne ne peut lire/modifier
les données depuis le site. Tu consultes les inscriptions dans la console Firebase,
onglet **Firestore Database > Data**, collection `participants`. Chaque document contient :
nom, prenom, sexe, telephone, email, event ("RUN & BEAT"), createdAt.

## Déploiement sur Vercel

1. Pousse ce dossier sur GitHub.
2. Sur https://vercel.com → **Add New > Project** → importe le repo.
3. Vercel détecte Vite automatiquement (build: `npm run build`, output: `dist`). Deploy.

## Structure

```
src/
  components/
    AnimatedBackground.jsx   fond animé (équaliseur + piste + lueurs)
    RegisterForm.jsx          formulaire (style dossard) + validation + Firestore
  firebase.js                 init Firebase / Firestore
  App.jsx                      mise en page (header, hero, form, footer)
  index.css                    Tailwind v4 + thème + animations
```

## Personnalisation rapide

- Couleurs : modifie les variables dans `src/index.css` (`--color-volt`, `--color-coral`, `--color-ink`, `--color-paper`).
- Texte du hero : `src/App.jsx`.
- Champs du formulaire : `src/components/RegisterForm.jsx`.
