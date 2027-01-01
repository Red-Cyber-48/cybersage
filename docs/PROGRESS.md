# Avancement

## Fait

- [x] Site en français et en anglais, thèmes clair, sombre et contraste fort, trois tailles de texte, dans les réglages
- [x] 14 leçons de six questions, dont trois tirées à chaque essai, avec reprise, lecture facile, révisions espacées et diplômes
- [x] Quiz (24 situations, 10 par partie), jeu à deux, téléphone d'essai personnalisé (15 messages, 6 par partie)
- [x] « J'ai un doute » : vérification, photo, avis d'un proche et réponse
- [x] Les 14 leçons complètes, en quatre parties (comprendre, repérer, réagir, vérifier), avec une pause entre chaque
- [x] Trousse de secours, numéros utiles, dictionnaire, fiches à imprimer, histoires inventées, arnaque du jour
- [x] Comptes famille, établissement et élève, numéro d'élève, invitations
- [x] Établissements validés à la main avant de pouvoir inscrire quelqu'un
- [x] Effacement automatique des comptes inactifs depuis deux ans
- [x] Espace de suivi : groupes, carnet de notes, graphique, alertes, rapport du mois, label
- [x] Notifications, tâche quotidienne, tâche de maintien de la base
- [x] Navigation comme dans une application : barre en bas du téléphone, réglages, compte et proches au même endroit
- [x] « Mon chemin » : une seule ligne relie l'accueil, les leçons et les progrès (2 janvier 2027)
- [x] Mode hors ligne et installation sur l'écran d'accueil
- [x] Référencement : titres et descriptions, questions-réponses sur chaque fiche, plan du site, données structurées, image de partage par langue
- [x] « Envoyer à un proche », et page « Faire connaître le site » avec un atelier d'une heure

## Vérifié en local

- [x] `npm run build`, `npm run lint`, `npm run typecheck`, `npm test`, `npm audit --omit=dev`
- [x] 139 pages : aucune erreur axe dans les trois thèmes, aucun lien interne cassé, aucun débordement de 320 à 1280 px
- [x] Parcours complet avec une vraie base Supabase locale : inscription, carte, leçon, doute avec photo, réponse, invitation, retrait d'un proche
- [x] Relecture complète du code et des textes français : lecture facile, déconnexion (rien de personnel ne reste), liens d'e-mail trop anciens, copie de papiers dans la page d'urgence, vérification du nom avant un virement, mentions légales
- [x] Sécurité : lecture protégée sur chaque table, clé secrète jamais envoyée au navigateur, aucun secret dans l'historique, liens sans provenance, limites par compte (testés automatiquement)
- [x] Clavier, impression, hors ligne, stockage bloqué, appareil sans voix

## Reste à faire

- [x] Comparer les pages officielles les plus importantes : faux dépannage, piratage de compte, CPF, abonnements cachés, faux votes, virements, carte (1er janvier 2027)
- [ ] Ouvrir à la main les dernières pages, moins urgentes (voir `HANDOFF.md`)
- [ ] Essayer la voix et les notifications sur de vrais téléphones (testées seulement avec une voix et un service simulés)
- [ ] Faire relire l'anglais par une personne dont c'est la langue
- [ ] Faire essayer le site par quelques personnes du public visé
- [ ] Rendre le dépôt public (licence « tous droits réservés » dans `LICENSE`)
- [x] Importer le dépôt dans Vercel (1er janvier 2027)
- [x] Ouvrir les comptes, et les essayer sur le vrai site : inscription, e-mail, numéro d'élève, leçon visible dans le suivi (1er janvier 2027)
- [x] Réveil de la base tous les six jours par GitHub
- [x] Notifications : clés dans Vercel, alerte d'un doute reçue pour de vrai dans Chrome sur ordinateur (1er janvier 2027)
- [x] Créer la base Supabase à Paris, régler la connexion et l'envoi des e-mails (1er janvier 2027)
- [x] Adresse de contact dans `CONTACT_EMAIL`, et Git Fork Protection activé
- [ ] Déclarer le site à Google et à Bing, puis écrire à trois ou quatre lieux (voir `DIFFUSION.md`)
- [x] Ajouter l'adresse du site dans le README
- [ ] Ajouter l'adresse du site dans « About », sur GitHub
- [x] Vérifier qu'un nouveau push redéploie le site
