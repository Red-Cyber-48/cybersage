# Reprise du projet

## État

Le site est en ligne, avec les comptes : https://cybersage-prevention.vercel.app. Ce qui reste à faire est dans `PROGRESS.md`.

Chaque envoi sur la branche `main` met le site à jour. Si l'adresse change dans Vercel, il faut relancer un déploiement : les pages contiennent l'adresse, pour Google et pour l'image de partage.

## Mettre en ligne sans les comptes

1. Dans Vercel : *Add New > Project*, puis choisir ce dépôt. Aucun réglage n'est nécessaire.
2. Le site marche. Les pages de compte disent simplement que les comptes ne sont pas encore ouverts.

## Ouvrir les comptes

À faire une seule fois. Les clés se copient directement d'un site à l'autre : ne les écrivez jamais dans le dépôt ni dans une conversation.

1. **Supabase.** Créer un projet dans une région de l'Union européenne.
2. **Base de données.** *SQL Editor* : coller le contenu de `supabase/migrations/20261230120000_accounts_and_progress.sql`, puis *Run*.
3. **Connexion.** Dans *Authentication* :
   - activer les connexions anonymes (*Anonymous sign-ins*). Elles servent aux numéros d'élève ;
   - garder l'e-mail activé, avec la confirmation de l'adresse, et exiger dix caractères pour le mot de passe ;
   - *URL Configuration* : mettre l'adresse du site dans *Site URL*, et `https://ADRESSE/**` dans *Redirect URLs* ;
   - **obligatoire : brancher un service d'envoi d'e-mails** (*SMTP*). Sans lui, Supabase écrit seulement aux membres de votre équipe Supabase, et deux e-mails par heure. Personne d'autre ne pourrait confirmer son compte ni changer son mot de passe. Les numéros d'élève, eux, marchent sans e-mail.
   - **mettre nos e-mails à la place de ceux de Supabase**, qui sont en anglais : voir `supabase/email-templates/README.md`.
4. **Clés de notification.** `npx web-push generate-vapid-keys`
5. **Vercel.** *Settings > Environment Variables* : ajouter les variables de `.env.example`, puis relancer un déploiement. Seules celles qui commencent par `NEXT_PUBLIC_` et l'adresse de contact sont visibles par les visiteurs. Dans *Settings > Security*, vérifier que **Git Fork Protection** est activé : sans lui, n'importe qui pourrait lancer un déploiement avec nos clés en proposant une modification du dépôt public.
6. **GitHub.** *Settings > Secrets and variables > Actions* : ajouter `SUPABASE_URL` et `SUPABASE_PUBLISHABLE_KEY`.
7. **Contact.** Mettre l'adresse dans la variable `CONTACT_EMAIL` de Vercel, jamais dans le code : l'historique d'un dépôt public garde tout. Sans elle, « Vos données » montre une adresse inventée et le dit.
8. **Essai.** Créer un établissement, le valider (voir plus bas), ajouter un élève, ouvrir le site sur un téléphone avec son numéro, envoyer un doute, y répondre.

## Valider un établissement

Un établissement qui crée un compte voit un écran d'attente. Il ne peut inscrire ou suivre personne avant d'être validé. Tout se fait dans Supabase, *SQL Editor* :

1. Voir les demandes : `select * from private.organisations_to_verify;`
2. Chercher soi-même le numéro public de l'établissement, sur son site officiel ou dans un annuaire. Ne pas utiliser celui de la demande.
3. Appeler, et demander si la personne qui a cet e-mail a bien ouvert un compte.
4. Si oui : `select private.verify_organisation('E-MAIL', 'NOM EXACT');`
5. Si non : supprimer le compte dans *Authentication > Users*.

Une fois validé, un établissement ne peut plus changer de nom. Une faute se corrige dans *Table Editor > profiles*. Aucun message ne prévient qu'une demande est arrivée : il faut regarder la liste de temps en temps.

## Les tâches automatiques

| Quand | Où | Quoi |
|---|---|---|
| Chaque jour à 9 h (UTC) | Vercel, `vercel.json` | Rappels, alertes, effacement des captures d'écran de plus de 30 jours et des comptes inactifs depuis deux ans |
| Tous les 6 jours | GitHub, `keep-database-awake.yml` | Écrit une ligne dans la base et l'efface aussitôt, pour que le projet Supabase gratuit reste actif |

GitHub arrête les tâches programmées d'un dépôt public après 60 jours sans activité. Il envoie un e-mail avant, et un bouton les relance dans l'onglet *Actions*. La tâche quotidienne de Vercel garde de toute façon la base active.

## Décisions

- **Français d'abord, anglais ensuite.** Les adresses sont les mêmes dans les deux langues (`/fr/doute`, `/en/doute`) : le bouton de langue garde donc la page ouverte.
- **Une seule fonction « J'ai un doute ».** Vérification, photo et avis d'un proche sont dans le même parcours.
- **« Stop » gagne toujours.** Si deux proches répondent, un « Stop » remplace un « C'est bon », jamais l'inverse.
- **Le lien avec l'établissement.** Un élève inscrit par un établissement ne peut pas retirer ce lien, sinon le suivi n'aurait plus de sens. Il en est averti avant d'accepter, puis sur « Mes proches ». Tous les autres liens se retirent à tout moment. La règle est dans la base (`private.is_required_follow_up`), pas seulement dans l'interface.
- **Un établissement est validé à la main.** La règle est dans la base (`private.can_follow`), pas seulement à l'écran.
- **Deux ans sans visite, et le compte est effacé** avec ses résultats (`clean_up` dans la base). Le site note seulement le jour de la dernière visite.
- **La banque et les services restent sur l'appareil.** Ils servent à personnaliser les exemples. Ils ne sont jamais envoyés.
- **Pas de rappel après deux mois de silence.** Et jamais plus d'un par semaine.
- **Trois questions par essai, sur six.** Les notes restent « sur 3 », et on réussit toujours à partir de 2. Les questions déjà vues sont notées sur l'appareil seulement.
- **Une partie de quiz** compte sept arnaques et trois messages normaux. Une journée du téléphone d'essai compte quatre arnaques et deux messages normaux. Il faut donc toujours assez de messages normaux, sinon on finit par répondre « arnaque » à tout.
- **Le label** demande trois élèves au moins, et trois élèves sur quatre avec toutes les leçons validées. L'affiche précise que ce n'est pas une certification officielle.
- **Les histoires** sont inventées, et la page le dit.
- **Les couleurs ont un sens.** Un bleu pour agir, un rouge pour le danger, un vert pour le bon réflexe, un jaune pour ce qui est suspect. Les blocs ont la forme d'une bulle de message, comme le logo.
- **Une seule ligne dans tout le site.** Vert : c'est fait. Bleu : vous êtes ici. Jaune : à revoir. Gris : pour plus tard. Les arrêts sont dans `components/Stop.tsx`, la page « Mon chemin » dans `components/LessonPath.tsx`, l'accueil dans `HomeNext.tsx` et `PathPreview.tsx`, les quatre parties d'une leçon dans `components/lesson/PartRail.tsx`. L'élève peut choisir ses leçons dans l'ordre qu'il veut : rien n'est bloqué.
- **Une mise en ligne arrive toute seule chez les gens.** Une page restée ouverte compare sa version avec `/version.txt` quand la personne y revient (`lib/new-version.ts`). L'accueil se recharge ; ailleurs, c'est le prochain lien touché, pour ne jamais couper une leçon. `public/sw.js` ne doit pas utiliser `skipWaiting` : avec deux onglets ouverts, le second pouvait rester bloqué au rechargement.
- **Pas de numéro payant.** Le serveur interbancaire d'opposition (0 892 705 705) est officiel, mais l'appel coûte 0,35 € la minute. Le site demande d'appeler sa banque, avec le numéro au dos de la carte, sur un relevé ou dans son application.

## Limites connues

- **Un compte famille n'est pas vérifié.** N'importe qui peut en créer un, sous n'importe quel nom. Il est donc limité à dix élèves inscrits, et l'écran d'acceptation dit que le numéro ne vient pas d'un établissement vérifié.
- **Un proche peut se tromper.** Si l'outil voyait un risque très élevé, un « C'est bon » s'affiche avec un avertissement.
- **Aucun message avant l'effacement d'un compte inactif.** La règle est écrite sur « Vos données », mais la personne n'est pas prévenue : il faudrait un service d'envoi d'e-mails.
- **Se déconnecter sans réseau** perd les résultats qui n'étaient pas encore envoyés.
- **Pas de sauvegarde automatique** avec l'offre gratuite de Supabase.

## Transformer un doute en exercice

Un élève peut accepter que son cas serve d'exercice (`can_reuse`). Rien n'est publié automatiquement.

1. Dans Supabase, lire les cas acceptés : `select channel, level, note from doubts where can_reuse order by created_at desc;`
2. Réécrire le cas à la main : aucun nom, aucune vraie adresse, un numéro en `06 39 98`.
3. L'ajouter dans `content/fr/quiz.ts` et `content/en/quiz.ts`, puis lancer `npm test`.

## Ajouter une question ou une arnaque

- **Une question de leçon** : dans `content/fr/lessons.ts`, puis la même au même endroit dans `content/en/lessons.ts`. Six au minimum par leçon.
- **Une situation de quiz** : dans `content/fr/quiz.ts` et `content/en/quiz.ts`, avec un numéro `id` jamais utilisé.
- **Une leçon complète, en quatre parties** : copier `content/full-lessons/faux-sms.ts`, puis l'ajouter dans `content/full-lessons/index.ts`. Chaque partie est une suite d'écrans à choisir : histoire pas à pas, cartes à ouvrir, pièges à toucher, arnaque ou normal, vrai ou faux, adresses à lire, situation à choix, gestes, phrases à dire. La quatrième partie reprend les questions habituelles. `npm test` vérifie que le français et l'anglais ont la même forme. Il vérifie aussi que chaque arnaque a sa leçon. La « lecture facile », plus courte, est dans `content/easy-lessons.ts`. Les sources de chaque leçon sont notées en haut de son fichier.
- **Une arnaque entière** : partir de `content/fr/scams.ts`. Les types et `npm test` signalent ce qui manque ailleurs (leçon, lecture facile, compétence, quiz). Ne changez jamais l'identifiant d'une arnaque existante : les résultats enregistrés y sont liés.

## Référencement (Google et assistants)

- **Titres, descriptions et questions des fiches** : `content/search.ts`. La première phrase d'une réponse doit suffire seule, car elle peut être citée sans la suite.
- **Pages visibles dans les moteurs** : `lib/public-pages.ts`. Une page absente de cette liste demande à ne pas être affichée. Le plan `sitemap.xml` se remplit tout seul.
- **Date « mise à jour le »** : `CONTENT_DATE` dans `lib/site.ts`. À changer seulement après une vraie relecture.
- `robots.txt` laisse entrer tous les moteurs et tous les assistants. `llms.txt` résume le site : Google dit ne pas s'en servir, et rien ne prouve encore que les autres le lisent.
- Aucun réglage ne garantit une place dans les résultats. Les liens depuis d'autres sites comptent beaucoup.
- Les étapes après la mise en ligne et les messages prêts à envoyer sont dans `docs/DIFFUSION.md`.

## Vérification des faits (30 décembre 2026)

Pages officielles ouvertes et relues :

| Fait | Page |
|---|---|
| Info Escroqueries : 0 805 805 817, gratuit, lundi au vendredi, 9 h à 18 h 30 | service-public.gouv.fr, F1520 |
| Aide aux victimes : 116 006, gratuit et confidentiel, 7 j/7, 9 h à 20 h (economie.gouv.fr et cybermalveillance.gouv.fr écrivent 19 h ; le ministère de la Justice gère le numéro) | justice.fr et service-public.gouv.fr, F1520 |
| 33700, par SMS ou en ligne, pour les SMS et les appels | arcep.fr |
| SMS suspect : ne pas toucher le lien, le transférer au 33700 sans rien ajouter, c'est gratuit | service-public.gouv.fr, F33267, et arcep.fr |
| Un nom ou un numéro d'expéditeur peut être copié | arcep.fr |
| Des numéros de téléphone circulent après des fuites de données | service-public.gouv.fr, A19052 |
| 17Cyber : diagnostic, conseils, tchat avec un policier ou un gendarme | service-public.gouv.fr, A18024 |
| Perceval : carte toujours en votre possession, numéro d'opposition à préparer | service-public.gouv.fr, F31324 |
| Un conseiller bancaire ne demande jamais un code ni de valider une opération | service-public.gouv.fr, A17437 |
| L'ANTAI n'envoie jamais de SMS, de faux courriers existent, on paie sur amendes.gouv.fr | antai.gouv.fr |
| CPF : il paie des formations, il ne se retire pas et ne se transfère pas, il reste ouvert pendant toute la vie professionnelle | service-public.gouv.fr, F10705 |
| Mon Compte Formation : 09 70 82 35 51, lundi au vendredi, 9 h à 17 h | service-public.gouv.fr, F10705 |
| Faux site de vente : recours et plainte en ligne avec THESEE | service-public.gouv.fr, F34000 |
| Faux placements : signes d'alerte, petit retrait accordé puis bloqué, fausses taxes, seconde arnaque « au remboursement » | amf-france.org |
| AMF Épargne Info Service : 01 53 45 62 00, lundi au vendredi, 9 h à 12 h 30 | amf-france.org |
| Une banque ne peut pas exiger une plainte avant d'étudier un remboursement | service-public.gouv.fr, A17437 |
| Démarchage téléphonique interdit sans accord depuis le 11 août 2026, jours et heures permis | service-public.gouv.fr, F33267 |
| « Numéro masqué » depuis janvier 2026, un numéro peut être copié | service-public.gouv.fr, A18719 |
| Hameçonnage : indices, Signal Spam, preuves à garder | service-public.gouv.fr, F34800 |
| Ce que l'Assurance maladie ne demande jamais par e-mail | service-public.gouv.fr, A18847 |
| Achat à distance : 14 jours pour changer d'avis | service-public.gouv.fr, F10485 |
| Faux acheteur qui envoie un lien pour « recevoir » l'argent | service-public.gouv.fr, A19102 |
| Vol de compte WhatsApp : faux vote, appareils connectés, contacts à prévenir | cybermalveillance.gouv.fr, faux votes sur WhatsApp et piratage de compte |
| Reprendre un compte WhatsApp : code par SMS, attente de sept jours, vérification en deux étapes | faq.whatsapp.com, compte compromis |
| Voix, photos et vidéos truquées : signes, limites, protection de son image, preuves, plainte, article 226-8 du code pénal | cnil.fr, hypertrucage-deepfake (3 février 2026) |
| Chantage : ne pas payer, ne pas répondre, garder les preuves, en parler, plainte à la CNIL si le site ne répond pas en un mois | cnil.fr, chantage à la webcam |
| Demander le retrait d'une page, signaler sur Pharos | service-public.gouv.fr, F31979 |
| Le 3018 est réservé aux jeunes : il n'est pas cité dans la leçon | service-public.gouv.fr, F32239 |
| Carte donnée à un faux concours : bloquer, contester, remboursement | service-public.gouv.fr, F31324 |
| Pharos accepte les signalements de fausses loteries | service-public.gouv.fr, F34800 |
| Copie de papiers donnée à un escroc : main courante, puis plainte si le nom est utilisé | justice.fr, usurpation-identite |
| Arnaque aux sentiments : prétextes, chantage, preuves, plainte en ligne avec THESEE | service-public.gouv.fr, F34124 |

Lus en entier le 1er janvier 2027, et conformes à nos textes :

| Fait | Source |
| --- | --- |
| Faux vote WhatsApp : code qui ajoute un appareil, appareils connectés, prévenir ses contacts | cybermalveillance.gouv.fr, « Hameçonnage aux faux votes » |
| Faux bons d'achat et faux jeux-concours sur les réseaux sociaux | cybermalveillance.gouv.fr, page sur l'hameçonnage |
| Faux dépannage : « Échap » ou F11, redémarrer, supprimer le programme, mots de passe, opposition, annuler un virement, preuves | cybermalveillance.gouv.fr, fiche « faux support technique » |
| Compte piraté : même mot de passe ailleurs, téléphone et e-mail de secours, appareils inconnus, prévenir ses contacts | cybermalveillance.gouv.fr, fiche « piratage de compte » |
| CPF : droits sans date limite, pas de cadeau, annuler, « Besoin d'aide » puis « Signalement de fraude », plainte pour retrouver ses droits | economie.gouv.fr, page du 14 septembre 2026 |
| Offres gratuites qui cachent un abonnement | economie.gouv.fr, DGCCRF |
| Ne jamais encaisser l'argent d'un autre | abe-infoservice.fr, « mule » |
| Vérification du nom avant un virement, depuis le 9 octobre 2025 | abe-infoservice.fr |
| Contester un paiement : 13 mois, ou 70 jours hors de l'Espace économique européen | banque-france.fr, « carte de paiement » |

Confirmés seulement par un moteur de recherche, car ces sites refusent les lectures automatiques. **À ouvrir à la main avant la mise en ligne :**

- le coursier et la voix imitée (economie.gouv.fr) ;
- les vérifications avant un achat : nom du site avec le mot « arnaque », mentions légales, cadenas qui ne prouve rien (economie.gouv.fr) ;
- le faux enfant qui a « changé de numéro » (cybermalveillance.gouv.fr) et le mot de passe familial contre les voix imitées (economie.gouv.fr) ;
- les « frais d'envoi » des faux concours, qui cachent un abonnement (rapport d'activité 2022 de cybermalveillance.gouv.fr). La DGCCRF confirme le principe des abonnements cachés ;
- les réseaux sociaux : ne rien donner par message privé, signaler au réseau (economie.gouv.fr). Vérifier aussi, sur un vrai téléphone, le chemin « trois points, Signaler, Bloquer » et le badge payant sur les principales applications ;
- la fiche « Deepfakes » et la fiche « sextorsion » (economie.gouv.fr) : elles confirment la leçon sur les voix et vidéos truquées, déjà vérifiée sur cnil.fr ;
- les menus de WhatsApp, sur un vrai téléphone Android et un iPhone : « Appareils connectés » et « Vérification en deux étapes » ;
- le droit de ne pas afficher son nom sur un site non professionnel, en donnant l'hébergeur (LCEN, article 1-1, sur legifrance.gouv.fr) ;
- le faux SMS qui se range avec les vrais messages d'une banque (orange.fr) ;
- les gestes pour transférer un SMS (support.apple.com et support.google.com). Le mieux est de les essayer sur un iPhone et sur un téléphone Android.

Le site moncompteformation.gouv.fr était en maintenance ce jour-là : à ouvrir aussi.

Non retrouvé en ligne : les plages 06 39 98 et 01 99 00 réservées à la fiction.

`content/daily-messages.ts` contient huit arnaques réelles et datées. Il faut les renouveler de temps en temps.

## Pièges

- Les textes contiennent des espaces insécables (avant `: ; ? !`, dans les numéros et les guillemets) et des apostrophes courbes. Une recherche avec une espace normale peut ne rien trouver.
- Un indice s'écrit `[[1:texte]]`, et le nom de la banque `{bank|votre banque}`. Des tests vérifient les indices et la structure des deux langues.
- Un test refuse tout numéro d'exemple hors des plages de fiction, toute adresse complète et tout tiret cadratin.
- Dans une fonction PL/pgSQL, `found` est un nom réservé : ne pas l'utiliser pour une variable.
- Sur iPhone et iPad, les notifications marchent seulement quand le site est sur l'écran d'accueil.
- En développement (`npm run dev`), le mode hors ligne et les notifications sont coupés. Pour les essayer : `npm run build`, puis `npm start`.
- La CSP bloque la barre d'outils de Vercel sur les déploiements de préversion. C'est sans effet sur le site public.
- Chrome peut afficher un avertissement « preloaded but not used ». Il vient du préchargement des pages par Next.js. Ce n'est pas une erreur.
- Pour changer l'image de partage, remplacer `public/share-fr.png` et `public/share-en.png` (1200 × 630), puis leur description dans `lib/site.ts`.

## Évolutions possibles

Idées gardées pour plus tard :

- un SMS d'essai surprise, avec l'accord de la personne et un organisme inventé ;
- des mini-leçons préparées à partir des alertes officielles, relues par un humain avant publication ;
- un mode pour apprendre avec ses petits-enfants ;
- un carnet des numéros de confiance ;
- une aide pendant un appel en cours ;
- des attestations reconnues par un partenaire ;
- de courtes vidéos ;
- une application à télécharger ;
- une voix plus naturelle que celle du navigateur.
