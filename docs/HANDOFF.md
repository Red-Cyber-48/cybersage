# Reprise du projet

## État

Le site est complet et testé en local. Il reste la mise en ligne et la relecture des numéros (voir `PROGRESS.md`).

## Commandes

`npm run dev`, `npm run build`, `npm start`, `npm test`, `npm run lint`, `npm run typecheck`.

## Vérification des faits (30 décembre 2026)

Pages officielles ouvertes et relues :

| Fait | Page |
|---|---|
| Info Escroqueries : 0 805 805 817, gratuit, lundi au vendredi, 9 h à 18 h 30 | service-public.gouv.fr, F1520 |
| Bloquer sa carte : 0 892 705 705, 24 h/24 et 7 j/7, certaines banques non reliées | service-public.gouv.fr, F31241 |
| Aide aux victimes : 116 006, gratuit et confidentiel, 7 j/7, 9 h à 20 h | justice.fr |
| 33700, par SMS ou en ligne, pour les SMS et les appels | arcep.fr |
| 17Cyber : diagnostic, conseils, tchat avec un policier ou un gendarme | service-public.gouv.fr, A18024 |
| Perceval : carte toujours en votre possession, numéro d'opposition à préparer | service-public.gouv.fr, F31324 |
| Un conseiller bancaire ne demande jamais un code ni de valider une opération | service-public.gouv.fr, A17437 |
| L'ANTAI n'envoie jamais de SMS | antai.gouv.fr |

Confirmés seulement par un moteur de recherche, car ces sites refusent les lectures automatiques. **À ouvrir à la main avant la mise en ligne :**

- le prix de 0,35 € la minute (banque-france.fr) ;
- les 516 millions d'euros et les 34 % (banque-france.fr) ;
- le coursier et la voix imitée (economie.gouv.fr).

Non retrouvé en ligne : les plages 06 39 98 et 01 99 00 réservées à la fiction. Elles viennent du brief.

Le lien Service-Public F35460 du brief ne mène plus à la bonne page. Il a été remplacé par F31241.

Points appris pendant la vérification :

- L'ANTAI écrit sur antai.gouv.fr qu'elle n'envoie jamais de SMS. Le conseil principal reste « tapez vous-même amendes.gouv.fr ».
- Depuis le 14 octobre 2026, Perceval se trouve sur « Ma Sécurité ». Le lien va vers la page Service-Public, qui oriente vers le bon endroit. Il faut avoir toujours sa carte et l'avoir déjà fait bloquer.

## Décisions

- **Tout est statique.** Pas de `cacheComponents` : le site n'a aucune donnée dynamique, et `dynamicParams = false` renvoie une vraie 404.
- **Écran d'accueil du quiz.** L'ordre est mélangé au clic sur « Commencer », donc sans erreur d'hydratation et sans clignotement.
- **Bouton d'écoute caché sans voix française.** Une voix anglaise qui lit du français est incompréhensible. On préfère une voix installée sur l'appareil.
- **Container queries en `rem`.** Elles suivent la taille de texte choisie, contrairement aux media queries. Le menu se replie donc aussi en très grand texte.
- **Pas de police de secours ajustée.** Next.js n'a pas les mesures de cette police, d'où `adjustFontFallback: false`.

## Pièges

- Les textes contiennent des espaces insécables (avant `: ; ? !`, dans les numéros et les guillemets) et des apostrophes courbes. Une recherche avec une espace normale peut ne rien trouver.
- Un indice s'écrit `[[1:texte]]`. Un test vérifie que chaque indice de la liste est bien marqué dans le message.
- Un test refuse tout numéro d'exemple hors des plages réservées à la fiction, et toute adresse complète.
- Chrome peut afficher un avertissement jaune « preloaded but not used ». Il vient du préchargement des pages par Next.js. Ce n'est pas une erreur.
- La CSP bloque la barre d'outils de Vercel sur les déploiements de préversion. C'est sans effet sur le site public.
- Pour changer l'image de partage, remplacer `app/opengraph-image.png` (1200 × 630).
