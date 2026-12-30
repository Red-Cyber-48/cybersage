# Cyber-Sage

Un site pour aider les personnes âgées à reconnaître et à éviter les arnaques du quotidien.

**Adresse du site :** à ajouter après la mise en ligne sur Vercel.

![Accueil : un poteau avec quatre panneaux de direction](docs/screenshots/home.png)

## La problématique

Comment aider les personnes âgées à reconnaître et à éviter les arnaques du quotidien : phishing (un faux message qui imite un organisme connu), faux conseiller bancaire, appels « Allô », faux SMS ?

L'objectif : en dix minutes, la personne sait repérer les signes d'une arnaque, sait quoi faire en cas de doute, et sait qui appeler si elle s'est fait avoir.

## L'idée : le code de la route des arnaques

Les personnes âgées connaissent déjà un langage visuel d'alerte, les panneaux routiers. Le site le réutilise partout :

- triangle à bord rouge : un signe d'arnaque ;
- octogone STOP : ce qu'il ne faut jamais faire ;
- rond bleu : ce qu'il faut faire.

## Les pages

| Page | Rôle |
|---|---|
| `/` | Le poteau avec les quatre panneaux, les trois réflexes |
| `/arnaques` et `/arnaques/[slug]` | Sept fiches, rangées par moyen de contact |
| `/entrainement` | Un quiz de dix situations, avec les indices expliqués |
| `/doute` | « Que vous demande-t-on ? » : un conseil immédiat |
| `/urgence` | Les gestes à faire après une arnaque, dans l'ordre |
| `/fiche` | Une feuille A4 à imprimer |
| `/a-propos` | La démarche, la confidentialité et les sources |

| Fiche sur mobile | Entraînement | Urgence |
|---|---|---|
| ![Fiche sur mobile](docs/screenshots/scam-mobile.png) | ![Réponse expliquée](docs/screenshots/quiz-mobile.png) | ![Page urgence](docs/screenshots/emergency-mobile.png) |

## La stack

- **Next.js 16** (App Router) et **React 19**
- **TypeScript**
- **CSS Modules**, avec les couleurs et les tailles en variables dans `app/globals.css`
- Police **Atkinson Hyperlegible Next**, chargée par `next/font`
- Aucune bibliothèque de composants, aucune base de données, aucun cookie, aucune statistique de visite

## Lancer le projet

Il faut Node.js 22.18 ou plus récent.

```bash
npm install
npm run dev        # développement, sur http://localhost:3000
npm run build      # version de production
npm start          # lance la version de production
npm test           # tests de la logique et du contenu
npm run lint       # vérification du code
```

## La structure

```
app/          une page par dossier, le style global, les icônes
components/   les morceaux d'interface réutilisés (panneaux, quiz, faux messages...)
content/      tous les textes : arnaques, quiz, numéros, sources
lib/          la logique : résultat du doute, mélange du quiz, lecture à voix haute
tests/        les tests automatiques
docs/         le suivi du projet et les captures d'écran
```

## Comment ça marche

**Des pages statiques.** Toutes les pages sont fabriquées au moment du `build`. Le serveur envoie donc du HTML déjà prêt : c'est rapide, et il n'y a rien à pirater derrière. Pour les sept fiches, un seul fichier (`app/arnaques/[slug]/page.tsx`) suffit : `generateStaticParams` donne la liste des adresses à créer.

**Le contenu séparé du code.** Pour ajouter une arnaque, on ajoute un objet dans `content/scams.ts`. TypeScript signale tout de suite un champ oublié.

**Du JavaScript seulement où il en faut.** Par défaut, les composants sont rendus sur le serveur. Seuls les éléments interactifs (menu, quiz, outil de doute, taille du texte, lecture, impression) portent la mention `"use client"`.

**Le quiz.** L'ordre est tiré au sort après le clic sur « Commencer ». Si on mélangeait pendant le premier affichage, le serveur et le navigateur n'auraient pas le même ordre, et React signalerait une erreur d'hydratation.

**Les indices.** Dans les textes, `[[1:sous 24 h]]` désigne l'indice numéro 1. La fonction `parseMarkedText` découpe le texte, et le composant `MessageMock` surligne l'indice après la réponse.

**La taille du texte.** Toutes les dimensions sont en `rem`. Changer la taille de base sur `<html>` agrandit donc toute la page. Le choix est gardé dans `localStorage`. Si le stockage est bloqué, le bouton marche quand même jusqu'à la fermeture de la page.

**La lecture à voix haute.** Le site utilise la synthèse vocale du navigateur. S'il n'y a pas de voix française, le bouton n'apparaît pas.

**La sécurité.** `next.config.ts` ajoute des en-têtes qui interdisent, par exemple, de charger un script venu d'ailleurs ou d'afficher le site dans une autre page.

## Accessibilité

Texte à 20 px minimum, contrastes élevés, boutons d'au moins 56 px, navigation complète au clavier, aucune information donnée par la couleur seule. Toutes les pages ont été contrôlées avec axe, à trois largeurs d'écran et dans les trois tailles de texte.

## Sources

Les faits et les numéros viennent de sites officiels (Banque de France, Service-Public, ministère de l'Économie, Cybermalveillance.gouv.fr, Arcep...). La liste complète est dans `content/sources.ts` et sur la page « À propos ». Les exemples de messages sont inventés.

Projet étudiant, réalisé avec l'aide de l'IA. Ce site n'est pas un service officiel.
