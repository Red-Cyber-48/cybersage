# Cyber-Sage

Apprendre à reconnaître et à éviter les arnaques du quotidien, cinq minutes à la fois. En français et en anglais.

**Adresse du site :** https://cybersage-prevention.vercel.app

![Page d'accueil : un faux SMS à juger, et la ligne des leçons avec « Vous êtes ici »](docs/screenshots/home.png)

## La problématique

Comment aider chacun à reconnaître et à éviter les arnaques du quotidien : phishing (un faux message qui imite un organisme connu), faux conseiller bancaire, appels « Allô », faux SMS ?

Le site s'adresse à tous les adultes, à l'aise ou non avec le numérique. Il répond à trois moments :

- **avant** : j'apprends, avec des leçons par étapes et des exercices ;
- **pendant** : j'ai un doute, je vérifie et je demande l'avis d'un proche ;
- **après** : je me suis fait avoir, je sais quoi faire et qui appeler.

## Ce que fait le site

| Pour apprendre | Pour agir | Pour accompagner |
|---|---|---|
| 14 leçons en quatre parties, avec des pauses | « J'ai un doute » : vérification guidée | Espace famille et espace établissement |
| Version « lecture facile » de chaque leçon | Avis d'un proche, avec photo de l'écran | Carnet de notes et suivi par compétence |
| Révisions espacées | Réponse « C'est bon » ou « Stop, appelle-moi » | Plusieurs groupes, graphique des difficultés |
| Quiz, jeu à deux, téléphone d'essai | Trousse de secours après une arnaque | Alertes si quelqu'un bloque ou ne vient plus |
| « Mon chemin » : leçons, progrès et diplômes sur une seule ligne | Numéros utiles et fiches à imprimer | Rapport du mois en PDF, label à afficher |

Et partout : trois tailles de texte, thèmes clair, sombre et contraste fort, lecture à voix haute, mode hors ligne, installation sur l'écran d'accueil.

Tout ce qui sert à apprendre marche **sans compte**. Dans ce cas, rien ne quitte l'appareil.

| Mon chemin | Une leçon | J'ai un doute |
|---|---|---|
| ![Mon chemin : les leçons faites, à revoir et à venir](docs/screenshots/path-mobile.png) | ![Une leçon : trouver les pièges dans un faux SMS](docs/screenshots/lesson-mobile.png) | ![Le conseil après la vérification](docs/screenshots/doubt-mobile.png) |

![Espace d'un établissement : carnet de notes et thèmes à retravailler](docs/screenshots/follow-up.png)

Les prénoms et l'établissement de ces captures sont inventés.

## La stack

- **Next.js 16** (App Router), **React 19** et **TypeScript**
- **CSS Modules**, avec les couleurs et les tailles en variables dans `app/globals.css`
- **Supabase** (PostgreSQL et connexion) pour les comptes, facultatif
- **Web Push** pour les notifications
- Police **Atkinson Hyperlegible Next**
- Aucune bibliothèque de composants, aucune publicité, aucune statistique de visite

## Lancer le projet

Il faut Node.js 22.18 ou plus récent.

```bash
npm install
npm run dev        # développement, sur http://localhost:3000
npm run build      # version de production
npm start          # lance la version de production
npm test           # tests de la logique, du contenu et de la base de données
npm run lint       # vérification du code
npm run typecheck  # vérification des types
```

Pour l'essayer comme un visiteur : `npm run build`, puis `npm start`. L'adresse « Network » qui s'affiche s'ouvre aussi depuis un téléphone relié au même Wi-Fi. Le mode hors ligne, les notifications et l'installation demandent `https` : ils marchent sur l'ordinateur ou une fois le site en ligne.

Sans réglage, le site marche entièrement, mais sans compte. Pour ouvrir les comptes, suivez [docs/HANDOFF.md](docs/HANDOFF.md) et remplissez une copie de `.env.example`.

## La structure

```
app/[lang]/   une page par dossier, sous /fr et /en
app/api/      les deux adresses du serveur : notifications et tâche quotidienne
components/   les morceaux d'interface (follow-up/ : l'espace de suivi)
content/      tous les textes d'apprentissage : leçons, quiz, numéros, sources
lib/          la logique : progrès, révisions, doute, comptes (server/ : côté serveur)
public/sw.js  le mode hors ligne et l'affichage des notifications
supabase/     la base de données et ses règles d'accès
tests/        les tests automatiques
docs/         la reprise du projet, l'avancement et les captures
```

## Comment ça marche

**Des pages statiques.** Toutes les pages sont fabriquées au moment du `build`, une fois par langue. Le navigateur reçoit du HTML déjà prêt : c'est rapide, et cela marche hors ligne.

**Le contenu séparé du code.** Pour ajouter une situation au quiz, on ajoute un objet dans `content/fr/quiz.ts` et sa traduction dans `content/en/quiz.ts`. Un test vérifie que les deux langues restent identiques dans leur structure.

**Des leçons en quatre parties.** Comprendre, repérer, réagir, vérifier. Une leçon est une liste d'écrans (`content/full-lessons`), et chaque sorte d'écran a son composant (`components/lesson`). On peut s'arrêter après chaque partie : la place est gardée.

**Des questions qui changent.** Chaque leçon a six questions, et trois sont tirées à chaque essai. Le quiz et le téléphone d'essai font de même. `lib/draw.ts` donne d'abord celles qui n'ont jamais été vues, puis les plus anciennes.

**Les progrès d'abord sur l'appareil.** Chaque résultat est écrit dans `localStorage`. Avec un compte, il est aussi mis dans une file d'attente, puis envoyé dès que le réseau revient. On ne perd donc rien dans un endroit sans connexion.

**Les révisions espacées.** Une leçon réussie revient après quelques jours, puis de plus en plus tard. Une erreur la fait revenir plus tôt (`getReviewDate` dans `lib/progress.ts`).

**L'outil de doute.** Quelques questions, puis trois niveaux de réponse (`lib/doubt.ts`). Il ne dit jamais « sans danger » : même sans signe d'arnaque, il conseille de vérifier.

**Les droits dans la base de données.** Le navigateur parle directement à Supabase. Ce qui protège les données, ce sont les règles écrites dans `supabase/migrations` : pour chaque table, qui peut lire ou écrire quelle ligne. `tests/database.test.ts` les vérifie en se faisant passer pour chaque type de personne.

**Des établissements vérifiés.** Un établissement ne peut inscrire personne avant d'avoir été validé à la main. Sinon, n'importe qui pourrait prendre le nom d'une résidence pour tromper ses habitants.

**Pas de mot de passe pour l'élève.** Un établissement inscrit quelqu'un avec un prénom et reçoit un numéro à dix chiffres, à imprimer sur une carte. La base ne garde que l'empreinte de ce numéro. Dix erreurs bloquent les essais pendant une heure.

**Les notifications.** Le navigateur envoie seulement l'identifiant de la question. Le serveur la relit lui-même dans la base, puis décide qui prévenir. Une fois par jour, une tâche envoie les rappels et efface ce qui ne doit pas être gardé.

**La sécurité.** `next.config.ts` ajoute des en-têtes qui interdisent, par exemple, de charger un script venu d'ailleurs ou d'afficher le site dans une autre page. Un site ouvert depuis un de nos liens ne sait pas d'où vient le visiteur. La mise en ligne s'arrête si la clé secrète de la base est rangée par erreur parmi les réglages publics, et un compte ne peut pas remplir la base à lui seul.

## Accessibilité

Texte à 20 px minimum, contraste d'au moins 7 pour 1, boutons d'au moins 56 px, navigation complète au clavier, aucune information donnée par la couleur seule, aucune limite de temps. Toutes les pages ont été contrôlées avec axe dans les deux langues et les trois thèmes, et sans débordement de 320 à 1280 px dans les trois tailles de texte.

« Lecture facile » s'inspire des règles du français facile à lire et à comprendre (FALC). Les textes n'ont pas été relus par des personnes concernées : ils n'ont donc pas ce label.

## Sources

Les faits et les numéros viennent de sites officiels (Banque de France, Service-Public, ministère de l'Économie, Cybermalveillance.gouv.fr, AMF, Arcep...). La liste est dans `content/sources.ts` et sur la page « À propos ». Les messages, les histoires et les exemples sont inventés, et signalés comme tels.

## Licence

© 2026 Red-Cyber-48. Tous droits réservés. Ce projet n'est pas libre : le lire sur GitHub est permis, mais le copier, l'exécuter, le modifier ou le réutiliser demande un accord écrit. Voir [LICENSE](LICENSE).

Projet étudiant. Ce site n'est pas un service officiel.
