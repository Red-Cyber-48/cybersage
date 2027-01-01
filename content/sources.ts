export type Source = {
  label: string;
  publisher: string;
  url: string;
};

export const sources = {
  fraudReport: {
    label: "Rapport 2025 de l’Observatoire de la sécurité des moyens de paiement",
    publisher: "Banque de France",
    url: "https://www.banque-france.fr/fr/publications-et-statistiques/publications/rapport-de-lobservatoire-de-la-securite-des-moyens-de-paiement-2025",
  },
  bankNeverAsks: {
    label: "Fraude à la carte bancaire : ce qu’un conseiller ne demande jamais",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/actualites/A17437",
  },
  fakeAdviser: {
    label: "L’arnaque au faux conseiller bancaire et au coursier",
    publisher: "Ministère de l’Économie",
    url: "https://www.economie.gouv.fr/node/3241653",
  },
  romanceScam: {
    label: "L’arnaque sentimentale en ligne : la repérer et s’en protéger",
    publisher: "Ministère de l’Économie",
    url: "https://www.economie.gouv.fr/particuliers/mes-droits-conso/eviter-les-arnaques/arnaque-sentimentale-en-ligne-brouteur-comment-les-reperer-et-sen-proteger",
  },
  voiceCloning: {
    label: "Voix imitées par intelligence artificielle : les repérer et s’en protéger",
    publisher: "Ministère de l’Économie",
    url: "https://www.economie.gouv.fr/particuliers/numerique-et-cybersecurite/deepfakes-hypertrucage-et-arnaques-lintelligence-artificielle-comment-les-reperer-et-vous-en-proteger",
  },
  deepfakes: {
    label: "Hypertrucage (deepfake) : se protéger et signaler",
    publisher: "CNIL",
    url: "https://www.cnil.fr/fr/hypertrucage-deepfake",
  },
  blackmail: {
    label: "Réagir en cas de chantage à la webcam",
    publisher: "CNIL",
    url: "https://www.cnil.fr/fr/reagir-en-cas-de-chantage-la-webcam",
  },
  illegalContent: {
    label: "Signaler un contenu illégal sur internet",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31979",
  },
  pharos: {
    label: "Pharos, pour signaler un contenu illégal à la police",
    publisher: "Ministère de l’Intérieur",
    url: "https://www.internet-signalement.gouv.fr",
  },
  fakeChild: {
    label: "Le faux message « Coucou maman, coucou papa »",
    publisher: "Cybermalveillance.gouv.fr",
    url: "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/escroquerie-enfant-probleme-telephone-coucou-papa-maman",
  },
  fakeSupport: {
    label: "L’arnaque au faux support technique",
    publisher: "Cybermalveillance.gouv.fr",
    url: "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/arnaques-au-faux-support-technique",
  },
  phishing: {
    label: "Que faire en cas de phishing ?",
    publisher: "Cybermalveillance.gouv.fr",
    url: "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing",
  },
  fakeOfficialMessages: {
    label: "Faux courriels et faux appels de l’administration, et adresses en .gouv.fr",
    publisher: "Ministère de l’Économie",
    url: "https://economie.gouv.fr/particuliers/numerique-et-cybersecurite/faux-courriels-et-appels-de-ladministration-les-bonnes",
  },
  fines: {
    label: "Attention aux SMS, courriels et sites frauduleux",
    publisher: "ANTAI, l’agence qui traite les amendes",
    url: "https://www.antai.gouv.fr/actualites/attention-aux-sms-courriels-et-sites-frauduleux",
  },
  healthInsurance: {
    label: "SMS frauduleux au nom de l’Assurance Maladie",
    publisher: "Forum des assurés ameli",
    url: "https://forum-assures.ameli.fr/questions/2254613-sms-recu-ameli-frauduleux",
  },
  reporting33700: {
    label: "SMS et appels indésirables ou frauduleux, et le 33700",
    publisher: "Arcep",
    url: "https://www.arcep.fr/mes-demarches-et-services/consommateurs/fiches-pratiques/sms-appels-et-courriers-electroniques-indesirables-et-ou-frauduleux.html",
  },
  fakeVote: {
    label: "Les faux votes pour des concours sur WhatsApp",
    publisher: "Cybermalveillance.gouv.fr",
    url: "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/vigilance-faux-vote-whatsapp",
  },
  stolenAccount: {
    label: "Piratage de compte : que faire ?",
    publisher: "Cybermalveillance.gouv.fr",
    url: "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/piratage-de-compte",
  },
  whatsappRecovery: {
    label: "Récupérer un compte WhatsApp volé",
    publisher: "Centre d’aide WhatsApp",
    url: "https://faq.whatsapp.com/1131652977717250/?locale=fr_FR",
  },
  suspiciousTexts: {
    label: "SMS suspect : ne pas toucher le lien, le transférer au 33700",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F33267",
  },
  cyber17: {
    label: "17Cyber, l’aide en ligne pour les victimes",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/actualites/A18024",
  },
  cardBlocking: {
    label: "La carte de paiement : la bloquer, contester, se faire rembourser",
    publisher: "Banque de France",
    url: "https://www.banque-france.fr/fr/a-votre-service/particuliers/mieux-connaitre-moyens-paiement/carte-paiement",
  },
  cardLost: {
    label: "Perte ou vol de la carte bancaire : la bloquer",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31241",
  },
  perceval: {
    label: "Signaler une fraude à la carte bancaire (Perceval)",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31324",
  },
  thesee: {
    label: "Escroquerie : porter plainte, aussi en ligne (THESEE), et appeler Info Escroqueries",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1520",
  },
  identityTheft: {
    label: "Usurpation d’identité : la repérer et réagir",
    publisher: "Justice.fr",
    url: "https://www.justice.fr/fiche/usurpation-identite",
  },
  payeeCheck: {
    label: "Virement : la banque vérifie que le nom correspond au compte",
    publisher: "ABE Infoservice (Banque de France, ACPR, AMF)",
    url: "https://www.abe-infoservice.fr/fr/actualites/la-verification-de-la-concordance-iban-nom-du-beneficiaire-devient-obligatoire-pour-les-virements",
  },
  victimSupport: {
    label: "Le 116 006, numéro d’aide aux victimes",
    publisher: "Justice.fr",
    url: "https://www.justice.fr/je-suis-victime/116006",
  },
  recoveryScam: {
    label: "Fraudes et arnaques : restez vigilant et protégez-vous (dont les fausses promesses de récupérer l’argent)",
    publisher: "Banque de France, ACPR",
    url: "https://acpr.banque-france.fr/system/files/2026-01/Fraude%20et%20arnaques%20prot%C3%A9gez%20voous.pdf",
  },
  maskedNumbers: {
    label: "Appels depuis l’étranger : pourquoi « numéro masqué » s’affiche",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/actualites/A18719",
  },
  healthEmails: {
    label: "Reconnaître un vrai e-mail de l’Assurance maladie",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/actualites/A18847",
  },
  dataLeaks: {
    label: "Se protéger des conséquences d’une fuite de données",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/actualites/A19052",
  },
  fakeBuyer: {
    label: "Faux acheteur en ligne : la banque doit-elle rembourser ?",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/actualites/A19102",
  },
  unwantedCalls: {
    label: "Démarchage téléphonique, spam vocal ou par SMS : que faire ?",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F33267",
  },
  fakeDraws: {
    label: "Faux jeux-concours au nom de marques, sur les réseaux et les messageries",
    publisher: "Cybermalveillance.gouv.fr",
    url: "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/arnaques-par-message-electronique-comment-identifier-et-dejouer-lhameconnage",
  },
  socialScams: {
    label: "Arnaques sur les réseaux sociaux : comment s’en protéger",
    publisher: "Ministère de l’Économie",
    url: "https://www.economie.gouv.fr/particuliers/eviter-les-arnaques/arnaques-et-cybermenaces-sur-les-reseaux-sociaux-comment-sen",
  },
  hiddenSubscriptions: {
    label: "Abonnements cachés : les éviter et s’en défaire",
    publisher: "DGCCRF",
    url: "https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/abonnements-caches-ou-assurances-liees-comment-les-eviter-et-sen-defaire",
  },
  phishingGuide: {
    label: "Hameçonnage : le reconnaître et réagir",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34800",
  },
  fakeShops: {
    label: "Faux site commercial sur internet : signaler ou porter plainte",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34000",
  },
  shopChecks: {
    label: "Achats en ligne : vérifier qu’un site est fiable",
    publisher: "Ministère de l’Économie",
    url: "https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/achats-en-ligne-comment-verifier-la-fiabilite-dun-site-internet",
  },
  amfCrypto: {
    label: "« Crypto-monnaies » (bitcoin, etc.) : attention aux arnaques",
    publisher: "AMF, l’Autorité des marchés financiers",
    url: "https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/crypto-actifs-bitcoin-etc/crypto-monnaies-bitcoin-etc-attention-aux-arnaques",
  },
  amfBlacklist: {
    label: "Listes noires des sociétés non autorisées, et signaux qui doivent alerter",
    publisher: "AMF, l’Autorité des marchés financiers",
    url: "https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-noires-et-mises-en-garde",
  },
  amfHelp: {
    label: "AMF Épargne Info Service : poser une question, signaler une arnaque",
    publisher: "AMF, l’Autorité des marchés financiers",
    url: "https://www.amf-france.org/fr/espace-epargnants/lamf-et-vous/epargne-info-service",
  },
  cpf: {
    label: "Compte personnel de formation (CPF) : droits, retraite, fraudes et contacts",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10705",
  },
  cpfScam: {
    label: "Arnaque au CPF : protéger son compte formation",
    publisher: "Ministère de l’Économie",
    url: "https://www.economie.gouv.fr/particuliers/numerique-et-cybersecurite/arnaque-au-cpf-comment-proteger-son-compte-formation",
  },
  romanceHelp: {
    label: "Arnaque aux sentiments : escroquerie, chantage, preuves et plainte en ligne",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34124",
  },
  moneyMule: {
    label: "Fraude à la « mule » : ne faites jamais passer l’argent de quelqu’un d’autre",
    publisher: "ABE Infoservice",
    url: "https://www.abe-infoservice.fr/fr/prevention-arnaques/savoir-detecter-une-arnaque/les-differentes-techniques-des-escrocs/fraudes-la-mule-sur-les-reseaux-sociaux-attention-aux-publicites-vous-proposant-de-gagner-de-largent",
  },
  withdrawal: {
    label: "Achat à distance : 14 jours pour changer d’avis",
    publisher: "Service-Public",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10485",
  },
} satisfies Record<string, Source>;

export type SourceId = keyof typeof sources;
