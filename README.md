# ChatGPT-like React App

Ce projet est une application web de chat inspirée de l'interface de ChatGPT (https://chatgpt.com/), réalisée avec React et TypeScript.

## Fonctionnalités principales

- Interface moderne et responsive (sidebar, chat, input sticky)
- Mode sombre/clair (toggle en sidebar)
- Conversations multiples (création, sélection)
- Affichage des messages utilisateur/bot dans des bulles
- Icônes personnalisées (SVG) pour le menu
- Expérience mobile/tablette fidèle à ChatGPT web (sidebar masquée, menu burger)

## Démarrage rapide

1. **Installer les dépendances**

```bash
npm install
```

2. **Lancer le serveur de développement**

```bash
npm start
```

3. Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Structure du projet

- `src/App.tsx` : Composant principal, logique du chat et de la sidebar
- `src/components/GptIcons.tsx` : Icônes SVG (logo, plus, search, etc.)
- `src/components/ChatMessage.tsx` : (optionnel) composant message individuel
- `src/App.css` : Styles principaux, responsive, dark/light
- `src/index.tsx` : Point d'entrée React

## Personnalisation

- Modifiez les conversations et messages initiaux dans `App.tsx`.
- Ajoutez des fonctionnalités (API, authentification, etc.) selon vos besoins.

## Démo

- L'interface s'adapte automatiquement à la taille de l'écran.
- Le menu burger permet d'afficher/masquer la sidebar sur mobile/tablette.
- Le thème est mémorisé dans le localStorage.

## Licence

Projet open-source à but pédagogique. Vous pouvez l'utiliser, le modifier et le partager librement.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
