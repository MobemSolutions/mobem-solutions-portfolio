// Ressources : articles pratiques par métier, écrits pour répondre à des recherches précises.
// Règle éditoriale : pas de chiffre client inventé. Les durées citées sont des ordres de grandeur, présentés comme tels.

export interface ArticleSection {
  heading: string
  paragraphs: string[]
  list?: string[]
}

export interface Article {
  slug: string
  /** Slug du métier (lib/automation-content.ts), ou "tous" */
  trade: "organismes-de-formation" | "courtiers-assurance" | "cabinets-comptables"
  title: string
  metaTitle: string
  description: string
  /** Date de publication (AAAA-MM-JJ) */
  date: string
  intro: string
  sections: ArticleSection[]
  /** Ce qui reste entre les mains de l'équipe */
  human: string
  takeaways: string[]
  /** Outils compatibles évoqués (slugs de lib/tools-content.ts) */
  tools: string[]
  faq: { question: string; answer: string }[]
}

export const ARTICLES: Article[] = [
  /* ─── Organismes de formation ─────────────────────────── */
  {
    slug: "qualiopi-automatiser-collecte-preuves",
    trade: "organismes-de-formation",
    title: "Qualiopi : automatiser la collecte des preuves, session après session",
    metaTitle: "Qualiopi : automatiser la collecte des preuves de formation",
    description:
      "Convocations, émargements, évaluations, questionnaires : comment faire en sorte que chaque preuve Qualiopi se range d'elle-même, sans changer de logiciel.",
    date: "2026-12-01",
    intro:
      "Un audit Qualiopi se prépare rarement la veille. Il se prépare session après session, à condition que chaque preuve soit produite, datée et rangée au moment où elle existe. ==C'est précisément le genre de travail qu'une automatisation fait mieux qu'une personne pressée.==",
    sections: [
      {
        heading: "Pourquoi les preuves se perdent entre deux audits",
        paragraphs: [
          "Le référentiel national qualité compte 7 critères et 32 indicateurs. Une bonne partie d'entre eux se prouve avec des documents très ordinaires : une convocation envoyée, une feuille d'émargement signée, une évaluation des acquis, un questionnaire de satisfaction, un échange avec un financeur.",
          "**Le problème n'est pas de savoir produire ces documents.** C'est qu'ils naissent à des endroits différents (la messagerie, un outil de signature, un formulaire en ligne, un tableur) et que personne n'a le temps de les rassembler au fil de l'eau. Quelques mois plus tard, à l'approche de l'audit de surveillance, il faut tout retrouver.",
        ],
      },
      {
        heading: "Ce qu'on peut automatiser, et ce qu'on ne doit pas automatiser",
        paragraphs: [
          "L'automatisation sert à **déclencher, collecter et ranger**. Elle ne remplace pas le jugement pédagogique : c'est toujours le formateur qui évalue, et l'équipe qui décide quoi faire d'une réclamation.",
        ],
        list: [
          "L'envoi de la convocation et du programme dès l'inscription, avec un rappel la veille.",
          "La collecte des émargements par demi-journée, et la relance des signatures manquantes.",
          "L'envoi des questionnaires à chaud et à froid, puis la relance des retardataires.",
          "Le classement de chaque document dans un dossier par session, nommé toujours de la même façon.",
          "Un tableau de suivi qui indique, pour chaque session, ce qui est complet et ce qui manque.",
        ],
      },
      {
        heading: "Un dossier par session, rangé par indicateur",
        paragraphs: [
          "La structure compte autant que l'automatisation. Nous partons d'une arborescence simple, un dossier par session avec des sous-dossiers par étape, dans votre propre espace de stockage (Google Drive, SharePoint ou un serveur de fichiers). Chaque document reçu y est déposé et renommé selon une règle fixe : date, session, type de pièce.",
          "Le jour de l'audit, vous n'ouvrez pas dix outils : vous ouvrez ==le dossier de la session tirée au sort et le tableau qui montre qu'il est complet==.",
        ],
      },
      {
        heading: "Le tableau qui montre ce qui manque",
        paragraphs: [
          "Le vrai gain n'est pas seulement le temps de classement. C'est de voir en continu les trous : une session sans questionnaire à froid, un stagiaire qui n'a pas signé l'après-midi, un financeur qui n'a pas reçu l'attestation. Ces écarts remontent dans un tableau (ou dans un e-mail récapitulatif chaque lundi), et se corrigent quand il est encore temps.",
        ],
      },
      {
        heading: "Par où commencer",
        paragraphs: [
          "Inutile de tout automatiser d'un coup. Nous conseillons de commencer par **la tâche la plus répétitive et la plus facile à mesurer**, souvent les questionnaires ou les émargements, sur une seule formation. Une fois que le gain est mesuré, on étend aux autres sessions.",
        ],
      },
    ],
    human:
      "L'évaluation des acquis, l'analyse des réclamations, les décisions d'amélioration et le dialogue avec l'auditeur restent entre vos mains. L'automatisation prépare la matière, elle ne signe rien à votre place.",
    takeaways: [
      "Une preuve se range au moment où elle naît, pas la semaine de l'audit.",
      "Un dossier par session, une règle de nommage, un tableau des manques.",
      "Commencer par une seule tâche sur une seule formation, puis étendre.",
    ],
    tools: ["google-workspace", "microsoft-365", "notion"],
    faq: [
      {
        question: "Faut-il un logiciel de gestion de formation pour automatiser Qualiopi ?",
        answer:
          "Non. Beaucoup d'organismes fonctionnent avec un tableur, une messagerie et un espace de stockage. L'automatisation se branche sur ces outils. Si vous avez déjà un logiciel de gestion, nous partons de ce qu'il permet d'exporter ou de déclencher.",
      },
      {
        question: "Une automatisation peut-elle garantir la réussite de l'audit ?",
        answer:
          "Non, et personne ne devrait le promettre. Elle garantit que les documents sont produits et rangés de façon régulière. La qualité de la formation et la façon de la prouver restent votre métier.",
      },
    ],
  },
  {
    slug: "automatiser-convocations-emargements-formation",
    trade: "organismes-de-formation",
    title: "Convocations et émargements : automatiser le suivi d'une session de formation",
    metaTitle: "Automatiser convocations et émargements de formation",
    description:
      "De l'inscription à l'attestation : les étapes administratives d'une session de formation qui peuvent partir et se ranger toutes seules.",
    date: "2026-12-01",
    intro:
      "Une session de formation, c'est une suite d'envois toujours identiques : la convocation, le rappel, les émargements, l'attestation. Chacun prend quelques minutes, mais multipliés par le nombre de stagiaires et de sessions, ils finissent par occuper des journées entières.",
    sections: [
      {
        heading: "Le déroulé type d'une session",
        paragraphs: ["Avant de parler d'outils, il faut écrire le déroulé tel qu'il est vraiment. Pour la plupart des organismes, il ressemble à ceci :"],
        list: [
          "Inscription du stagiaire (formulaire, e-mail de l'entreprise ou du financeur).",
          "Convocation avec le programme, le lieu ou le lien de visio, les horaires et le règlement intérieur.",
          "Rappel la veille, avec les informations pratiques.",
          "Émargement par demi-journée, en présentiel ou à distance.",
          "Attestation de fin de formation et certificat de réalisation.",
          "Transmission des pièces au financeur.",
        ],
      },
      {
        heading: "Déclencher la convocation dès l'inscription",
        paragraphs: [
          "Le point de départ d'une bonne automatisation est **un événement clair** : une nouvelle ligne dans le tableau des inscrits, un formulaire rempli, un e-mail reçu. À partir de là, la convocation se compose avec les bonnes informations de la session et part immédiatement. Le rappel est programmé pour la veille, sans que personne n'ait à y penser.",
          "Si une information manque (adresse, financeur, date de naissance demandée par l'OPCO), ==c'est l'équipe qui reçoit une alerte, pas le stagiaire un document incomplet==.",
        ],
      },
      {
        heading: "Émargements : collecter, relancer, archiver",
        paragraphs: [
          "Que vous utilisiez des feuilles papier scannées ou un outil de signature électronique, la logique est la même : chaque demi-journée doit avoir sa signature. L'automatisation vérifie ce qui est arrivé, relance le stagiaire ou le formateur pour ce qui manque, puis dépose la feuille complète dans le dossier de la session.",
        ],
      },
      {
        heading: "Attestations et certificats générés à partir des données",
        paragraphs: [
          "Une attestation n'est qu'un modèle rempli avec des données que vous avez déjà : nom, formation, dates, durée. Une fois le modèle validé, elle se génère en PDF à la fin de la session, part au stagiaire et à l'entreprise, et se range au bon endroit.",
        ],
      },
      {
        heading: "Mesurer avant de généraliser",
        paragraphs: [
          "Avant de démarrer, nous chronométrons avec vous le traitement d'une session à la main. Après mise en route, nous refaisons la mesure. C'est ==la seule façon honnête de savoir si l'automatisation vaut ce qu'elle coûte==.",
        ],
      },
    ],
    human:
      "Le choix des formateurs, l'accueil des stagiaires et les cas particuliers (absence, report, situation de handicap) restent traités par l'équipe, avec une alerte quand ils se présentent.",
    takeaways: [
      "Partir d'un événement clair : l'inscription.",
      "Les informations manquantes déclenchent une alerte interne, pas un envoi incomplet.",
      "Mesurer le temps d'une session avant, puis après.",
    ],
    tools: ["google-workspace", "microsoft-365"],
    faq: [
      {
        question: "Les émargements électroniques sont-ils acceptés ?",
        answer:
          "Oui, à condition de permettre d'identifier le signataire et de dater la signature. Nous nous branchons sur l'outil de signature que vous utilisez déjà, ou sur vos scans si vous restez sur papier.",
      },
      {
        question: "Que se passe-t-il si un stagiaire change de session ?",
        answer:
          "Le changement se fait à un seul endroit, dans votre tableau ou votre logiciel. Les envois suivants partent avec les nouvelles dates. Les cas inhabituels remontent à l'équipe.",
      },
    ],
  },
  {
    slug: "questionnaires-satisfaction-chaud-froid-automatiser",
    trade: "organismes-de-formation",
    title: "Questionnaires à chaud et à froid : les envoyer et relancer automatiquement",
    metaTitle: "Automatiser les questionnaires de satisfaction à chaud et à froid",
    description:
      "Envoyer le bon questionnaire au bon moment, relancer les retardataires et consolider les réponses : une automatisation simple, utile pour Qualiopi.",
    date: "2026-12-01",
    intro:
      "Le questionnaire à chaud part souvent bien : on le distribue le dernier jour. **Le questionnaire à froid, envoyé plusieurs semaines plus tard, est celui qui se perd.** C'est pourtant lui qui renseigne le mieux sur l'utilité réelle d'une formation.",
    sections: [
      {
        heading: "Deux questionnaires, deux moments",
        paragraphs: [
          "Le questionnaire à chaud recueille l'avis du stagiaire à la fin de la formation : organisation, contenu, animation. Le questionnaire à froid, envoyé en général quelques semaines ou quelques mois plus tard, mesure ce qui a été mis en pratique. Pour Qualiopi, les appréciations des parties prenantes doivent être recueillies (c'est l'objet de l'indicateur 30), et elles nourrissent l'amélioration continue.",
        ],
      },
      {
        heading: "Programmer les envois à partir des dates de session",
        paragraphs: [
          "Chaque session a une date de fin. À partir de cette date, l'automatisation programme l'envoi du questionnaire à chaud (le jour même) et du questionnaire à froid (au délai que vous choisissez). Personne n'a besoin de tenir un calendrier à part.",
        ],
      },
      {
        heading: "Relancer sans harceler",
        paragraphs: ["==Le taux de réponse dépend surtout des relances.== Une règle simple fonctionne bien :"],
        list: [
          "Une première relance quelques jours après l'envoi, courte et polie.",
          "Une seconde relance une semaine plus tard, puis on s'arrête.",
          "Pas de relance pour ceux qui ont déjà répondu, ce qui paraît évident mais se rate souvent à la main.",
        ],
      },
      {
        heading: "Consolider les réponses sans copier-coller",
        paragraphs: [
          "Les réponses arrivent dans un formulaire en ligne. Elles sont rattachées à la bonne session et à la bonne formation, puis consolidées dans un tableau. Une synthèse par formation peut être générée chaque trimestre, prête à être discutée en réunion ou montrée à l'auditeur.",
          "**Les réponses négatives** ou les commentaires qui ressemblent à une réclamation **sont signalés à l'équipe immédiatement** : ce sont eux qui demandent une action.",
        ],
      },
    ],
    human:
      "La lecture des commentaires, la réponse aux insatisfactions et les décisions d'amélioration restent humaines. L'automatisation fait en sorte que rien ne passe inaperçu.",
    takeaways: [
      "Le questionnaire à froid se programme dès la fin de la session.",
      "Deux relances au plus, jamais pour ceux qui ont répondu.",
      "Les avis négatifs remontent tout de suite à l'équipe.",
    ],
    tools: ["google-workspace", "microsoft-365", "notion"],
    faq: [
      {
        question: "Peut-on garder notre formulaire actuel ?",
        answer: "Oui. Google Forms, Microsoft Forms ou l'outil de votre logiciel de formation : l'automatisation lit les réponses là où elles arrivent.",
      },
      {
        question: "Et pour les financeurs et les entreprises clientes ?",
        answer:
          "Le même mécanisme s'applique : un questionnaire dédié peut partir vers l'entreprise ou le financeur après la session, avec ses propres relances.",
      },
    ],
  },

  /* ─── Courtiers en assurance ─────────────────────────── */
  {
    slug: "courtier-assurance-automatiser-relances-echeances",
    trade: "courtiers-assurance",
    title: "Courtier en assurance : automatiser les relances d'échéances et de renouvellement",
    metaTitle: "Courtier en assurance : automatiser les relances d'échéances",
    description:
      "Échéances de contrats, renouvellements, pièces à mettre à jour : comment un cabinet de courtage peut faire partir ses relances au bon moment, sans changer d'outil.",
    date: "2026-12-01",
    intro:
      "Dans un cabinet de courtage, ==une échéance oubliée coûte plus qu'une relance de trop== : un client mal accompagné, une offre concurrente arrivée avant vous, une garantie qui ne correspond plus. Les relances d'échéance sont pourtant souvent tenues dans un tableur que l'on consulte quand on y pense.",
    sections: [
      {
        heading: "Repartir de la liste des contrats",
        paragraphs: [
          "Tout part d'une liste fiable des contrats avec leur date d'échéance, leur client, leur compagnie et le chargé de clientèle. Elle vit souvent dans votre outil de gestion de cabinet ou dans un tableur. L'automatisation lit cette liste chaque jour : **elle n'en crée pas une deuxième.**",
        ],
      },
      {
        heading: "Un calendrier de relances par type de contrat",
        paragraphs: ["Tous les contrats n'appellent pas la même anticipation. Un exemple de règles, à adapter à votre cabinet :"],
        list: [
          "Contrats d'entreprise : un rappel interne trois mois avant, pour préparer une revue des garanties.",
          "Contrats de particuliers : un message au client un mois avant, avec les pièces à mettre à jour.",
          "Une alerte au chargé de clientèle si aucune réponse n'est arrivée quinze jours avant l'échéance.",
        ],
      },
      {
        heading: "Le bon message, signé par la bonne personne",
        paragraphs: [
          "Les relances partent depuis la boîte du chargé de clientèle, avec sa signature, et reprennent les informations du contrat. Le client reçoit un message qui ressemble à ceux que vous écrivez déjà, pas un e-mail impersonnel. Les réponses arrivent dans la boîte de la personne concernée.",
        ],
      },
      {
        heading: "Garder la trace pour le devoir de conseil",
        paragraphs: [
          "Depuis la directive sur la distribution d'assurances (DDA), le courtier doit pouvoir montrer qu'il a recueilli les besoins de son client et l'a conseillé. Chaque relance envoyée, chaque pièce reçue et chaque réponse peuvent être rattachées automatiquement au dossier client. ==La traçabilité devient un effet de bord, plutôt qu'une tâche supplémentaire.==",
        ],
      },
    ],
    human:
      "La revue des garanties, la négociation avec les compagnies et le conseil au client restent votre métier. L'automatisation s'assure seulement que la conversation commence à temps.",
    takeaways: [
      "Une seule liste de contrats, lue chaque jour.",
      "Un calendrier de relances différent selon le type de contrat.",
      "Chaque échange est rattaché au dossier client, utile pour la DDA.",
    ],
    tools: ["microsoft-365", "google-workspace", "sellsy"],
    faq: [
      {
        question: "Notre outil de gestion de cabinet n'a pas d'API. Est-ce bloquant ?",
        answer:
          "Pas forcément. Un export régulier, un rapport envoyé par e-mail ou un tableur tenu à jour suffisent souvent comme point de départ. Nous regardons ce que votre outil permet pendant le premier échange.",
      },
      {
        question: "Les clients peuvent-ils répondre directement ?",
        answer: "Oui. Les messages partent de la boîte du chargé de clientèle : la réponse lui revient comme d'habitude.",
      },
    ],
  },
  {
    slug: "courtier-collecte-pieces-dossier-client",
    trade: "courtiers-assurance",
    title: "Collecte des pièces client : en finir avec les dossiers incomplets",
    metaTitle: "Courtage : automatiser la collecte des pièces des dossiers clients",
    description:
      "Souscription, sinistre, mise à jour annuelle : comment demander les bonnes pièces, relancer celles qui manquent et ranger le reste sans y passer vos journées.",
    date: "2026-12-01",
    intro:
      "Un dossier de souscription ou de sinistre bloque presque toujours pour la même raison : une pièce qui manque. Le relevé d'information, le Kbis, la déclaration signée, la facture de réparation. Les demander, relancer et vérifier prend un temps considérable, et c'est un travail parfaitement prévisible.",
    sections: [
      {
        heading: "Une liste de pièces par type de dossier",
        paragraphs: [
          "Chaque type de dossier appelle une liste de pièces connue d'avance. L'automatisation commence par cette liste, écrite avec vous : pour une flotte automobile, pour une multirisque professionnelle, pour un sinistre dégât des eaux. Quand un dossier est ouvert, la demande part avec exactement ce qui est attendu.",
        ],
      },
      {
        heading: "Un seul lien pour déposer les documents",
        paragraphs: [
          "Plutôt que des pièces jointes éparpillées dans plusieurs e-mails, le client reçoit **un lien de dépôt**. Chaque document reçu est rangé dans le dossier client et coché dans la liste. Ce qui manque est relancé automatiquement, à un rythme raisonnable.",
        ],
      },
      {
        heading: "Vérifier sans tout ouvrir",
        paragraphs: [
          "Certaines vérifications simples peuvent être faites automatiquement : la pièce est-elle lisible, est-ce bien le bon type de document, la date est-elle récente ? Les doutes sont signalés au gestionnaire, qui garde la décision. Le gain vient surtout du fait de ==ne plus ouvrir chaque pièce pour savoir où la classer==.",
        ],
      },
      {
        heading: "Le dossier complet part vers la compagnie",
        paragraphs: [
          "Quand toutes les pièces sont arrivées, le gestionnaire est prévenu. Le dossier est prêt à être transmis, avec un récapitulatif. Plus besoin de reconstituer l'historique à partir de la messagerie.",
        ],
      },
    ],
    human:
      "L'analyse du risque, le choix de la compagnie et l'accompagnement du client en cas de sinistre restent humains. L'automatisation retire la partie qui consiste à courir après les documents.",
    takeaways: [
      "Une liste de pièces écrite une fois, par type de dossier.",
      "Un lien de dépôt plutôt que des pièces jointes dispersées.",
      "Le gestionnaire n'est sollicité que pour les doutes et le dossier complet.",
    ],
    tools: ["google-workspace", "microsoft-365", "notion"],
    faq: [
      {
        question: "Où sont stockés les documents des clients ?",
        answer:
          "Dans votre propre espace de stockage, et l'hébergement de l'automatisation reste en Europe. Un contrat RGPD encadre notre intervention.",
      },
      {
        question: "Les clients doivent-ils créer un compte ?",
        answer: "Non. Ils reçoivent un lien de dépôt personnel, sans mot de passe à retenir.",
      },
    ],
  },
  {
    slug: "courtier-trier-emails-compagnies",
    trade: "courtiers-assurance",
    title: "Trier les e-mails des compagnies et les ranger dans le bon dossier client",
    metaTitle: "Courtier : trier automatiquement les e-mails des compagnies",
    description:
      "Avenants, avis d'échéance, attestations, demandes de pièces : comment classer automatiquement le courrier des compagnies d'assurance dans les dossiers clients.",
    date: "2026-12-01",
    intro:
      "Une boîte de cabinet de courtage reçoit chaque jour des dizaines de messages des compagnies : avenants, attestations, avis d'échéance, demandes de pièces, notifications de sinistre. Les ouvrir un par un pour savoir à quel client ils se rapportent est une tâche sans valeur ajoutée, et ==c'est là que des documents se perdent==.",
    sections: [
      {
        heading: "Reconnaître l'expéditeur et le type de document",
        paragraphs: [
          "Les compagnies écrivent depuis des adresses connues, avec des objets assez réguliers. Une première couche de tri repose sur ces règles simples. Pour les cas moins nets, un modèle de langage peut lire l'objet et la pièce jointe et proposer une catégorie : attestation, avenant, sinistre, échéance.",
        ],
      },
      {
        heading: "Retrouver le client concerné",
        paragraphs: [
          "Le numéro de contrat, le nom de l'assuré ou la référence du sinistre figurent presque toujours dans le message ou la pièce jointe. L'automatisation les extrait et les rapproche de votre liste de clients. Le document est renommé et déposé dans le bon dossier.",
        ],
      },
      {
        heading: "Ce qui demande une action remonte en premier",
        paragraphs: [
          "Un e-mail d'information n'appelle pas la même réaction qu'une demande de pièce avec un délai. Les messages qui demandent une action sont signalés au chargé de clientèle, avec le dossier déjà retrouvé. Les autres sont simplement rangés.",
        ],
        list: [
          "Rangé sans action : attestations, avenants confirmés, accusés de réception.",
          "Signalé : demande de pièce, refus, sinistre ouvert, échéance proche.",
          "En cas de doute : laissé dans la boîte avec une étiquette « à vérifier ».",
        ],
      },
      {
        heading: "Garder la main sur les erreurs",
        paragraphs: [
          "Aucun tri n'est parfait. Les premiers temps, chaque classement est visible et corrigeable, et les corrections servent à affiner les règles. L'objectif n'est pas zéro intervention humaine, c'est de **ne plus traiter à la main que les messages qui le méritent**.",
        ],
      },
    ],
    human:
      "La réponse aux compagnies, l'arbitrage des situations ambiguës et la relation avec les clients restent entre vos mains.",
    takeaways: [
      "Des règles simples d'abord, un modèle de langage pour les cas flous.",
      "Le document est rattaché au bon client grâce au numéro de contrat.",
      "Seuls les messages qui demandent une action remontent.",
    ],
    tools: ["microsoft-365", "google-workspace"],
    faq: [
      {
        question: "Les e-mails sont-ils lus par un service d'IA externe ?",
        answer:
          "Seulement si vous l'acceptez, et avec un fournisseur dont les conditions conviennent à vos données. Beaucoup de tris se font sans IA, avec de simples règles sur l'expéditeur et l'objet.",
      },
      {
        question: "Fonctionne-t-il avec Outlook ?",
        answer: "Oui, avec Outlook et Microsoft 365 comme avec Gmail et Google Workspace.",
      },
    ],
  },

  /* ─── Cabinets comptables ─────────────────────────── */
  {
    slug: "cabinet-comptable-automatiser-relance-pieces-manquantes",
    trade: "cabinets-comptables",
    title: "Cabinet comptable : automatiser la relance des pièces manquantes",
    metaTitle: "Cabinet comptable : automatiser la relance des pièces manquantes",
    description:
      "Justificatifs absents, relevés en retard, factures non rapprochées : comment relancer automatiquement les clients d'un cabinet comptable, au bon rythme et avec le bon ton.",
    date: "2026-12-01",
    intro:
      "La relance des pièces manquantes est probablement **la tâche la plus répétitive d'un cabinet comptable**. Chaque mois, les mêmes clients, les mêmes justificatifs, les mêmes e-mails. Et c'est souvent un collaborateur qualifié qui y passe ses fins de journée.",
    sections: [
      {
        heading: "Partir de ce qui manque vraiment",
        paragraphs: [
          "==Une relance utile dit précisément ce qui manque.== La liste vient de votre outil de production : opérations bancaires sans justificatif, factures non rapprochées, relevés absents. Si votre logiciel permet de l'extraire (par une API ou un export), l'automatisation la lit directement. Sinon, un tableau tenu par l'équipe suffit pour commencer.",
        ],
      },
      {
        heading: "Un message clair, regroupé par client",
        paragraphs: [
          "Plutôt qu'un e-mail par pièce, le client reçoit un seul message qui liste ce qui manque, avec la date, le montant et le libellé de chaque opération. C'est la différence entre une relance qu'on ignore et une relance qu'on traite en cinq minutes.",
        ],
      },
      {
        heading: "Un rythme de relance raisonnable",
        paragraphs: ["Le bon rythme dépend de votre cabinet et du client. Un exemple de départ :"],
        list: [
          "Une première demande au moment de la révision mensuelle.",
          "Une relance une semaine plus tard pour ce qui manque encore.",
          "Une alerte au collaborateur après la deuxième relance sans réponse, pour décider d'un appel.",
          "Une pause pendant les congés annoncés par le client.",
        ],
      },
      {
        heading: "Les pièces reçues se rangent toutes seules",
        paragraphs: [
          "Quand le client répond, les justificatifs arrivent par e-mail, par un lien de dépôt ou directement dans votre outil. L'automatisation les dépose au bon endroit et retire la ligne correspondante de la prochaine relance. **Le client n'est jamais relancé pour une pièce qu'il a déjà envoyée.**",
        ],
      },
      {
        heading: "Mesurer le temps récupéré",
        paragraphs: [
          "Nous mesurons avec vous le temps passé sur les relances pendant un mois, avant la mise en route, puis le mois suivant. C'est ce chiffre, chez vous, qui dit si l'automatisation vaut son prix.",
        ],
      },
    ],
    human:
      "Le jugement comptable, l'appel au client qui ne répond pas et les échanges délicats restent entre les mains du collaborateur. L'automatisation lui retire la partie répétitive.",
    takeaways: [
      "La liste des pièces manquantes vient de votre outil de production.",
      "Un seul message par client, précis et regroupé.",
      "Pas de relance pour ce qui est déjà arrivé.",
    ],
    tools: ["pennylane", "google-workspace", "microsoft-365"],
    faq: [
      {
        question: "Fonctionne-t-il avec notre logiciel de production ?",
        answer:
          "Si votre logiciel propose une API ou un export régulier, oui. Pennylane, par exemple, dispose d'une API publique. Pour les autres, nous regardons ensemble ce qui est possible pendant le premier échange.",
      },
      {
        question: "Le ton des relances peut-il être personnalisé ?",
        answer: "Oui. Les messages sont écrits avec vous, et peuvent partir de la boîte du collaborateur qui suit le dossier.",
      },
    ],
  },
  {
    slug: "cabinet-comptable-facturation-electronique-automatisation",
    trade: "cabinets-comptables",
    title: "Facturation électronique : ce que l'automatisation change pour un cabinet comptable",
    metaTitle: "Facturation électronique 2026-2027 : automatiser côté cabinet",
    description:
      "Réception obligatoire depuis septembre 2026, émission pour les PME et TPE en septembre 2027 : ce que la réforme change pour les cabinets, et ce qu'il reste à automatiser.",
    date: "2026-12-01",
    intro:
      "La réforme de la facturation électronique change la façon dont les factures circulent entre entreprises. Elle ne supprime pas pour autant le travail administratif d'un cabinet : *elle le déplace*. Accompagner les clients, suivre leur choix de plateforme et gérer les flux qui restent hors du dispositif sont autant de tâches répétitives.",
    sections: [
      {
        heading: "Le calendrier, en deux temps",
        paragraphs: [
          "**Depuis le 1er septembre 2026**, toutes les entreprises assujetties à la TVA en France doivent pouvoir recevoir des factures électroniques, et les grandes entreprises et ETI doivent les émettre. Les PME et micro-entreprises devront les émettre **à partir du 1er septembre 2027**. Les échanges passent par des plateformes agréées.",
          "Ce calendrier est celui fixé par la loi de finances pour 2024. Vérifiez toujours la version en vigueur sur impots.gouv.fr avant d'informer vos clients.",
        ],
      },
      {
        heading: "Ce que la réforme automatise déjà",
        paragraphs: [
          "Pour les factures entre entreprises françaises, la donnée arrive structurée : plus besoin de lire un PDF pour retrouver le montant ou le fournisseur. C'est un vrai progrès pour la saisie.",
        ],
      },
      {
        heading: "Ce qui reste à faire à la main",
        paragraphs: ["Plusieurs tâches restent en dehors du flux électronique, ou apparaissent avec lui :"],
        list: [
          "Suivre, client par client, le choix de la plateforme agréée et la date de bascule.",
          "Relancer les clients qui n'ont pas encore choisi, avec les bonnes informations.",
          "Traiter les justificatifs hors facture : notes de frais, tickets, factures de fournisseurs étrangers.",
          "Rapprocher les flux de plusieurs plateformes quand un client en utilise plus d'une.",
        ],
      },
      {
        heading: "Automatiser le suivi de bascule des clients",
        paragraphs: [
          "Un tableau de suivi par client (plateforme choisie, date de raccordement, points bloquants), alimenté par un court questionnaire, et des relances programmées pour ceux qui n'ont pas répondu : c'est ==un dispositif simple qui évite de passer la rentrée 2027 au téléphone==.",
        ],
      },
    ],
    human:
      "Le conseil au client sur le choix de sa plateforme et l'adaptation de vos lettres de mission restent votre expertise. L'automatisation prend en charge le suivi et les relances.",
    takeaways: [
      "Réception obligatoire depuis septembre 2026, émission PME et TPE en septembre 2027.",
      "La réforme structure les factures, pas les autres justificatifs.",
      "Le suivi de bascule client par client se prête bien à l'automatisation.",
    ],
    tools: ["pennylane", "google-workspace", "microsoft-365"],
    faq: [
      {
        question: "Faut-il attendre 2027 pour automatiser ?",
        answer:
          "Non. Les relances de pièces, la collecte des justificatifs hors facture et le suivi de bascule peuvent être automatisés dès maintenant, indépendamment de la plateforme choisie.",
      },
      {
        question: "Mobem Solutions est-elle une plateforme agréée ?",
        answer: "Non. Nous automatisons le travail administratif autour, sur les outils que vous et vos clients utilisez.",
      },
    ],
  },
  {
    slug: "cabinet-comptable-automatiser-accueil-nouveau-client",
    trade: "cabinets-comptables",
    title: "Accueillir un nouveau client : automatiser lettre de mission et collecte des pièces",
    metaTitle: "Cabinet comptable : automatiser l'accueil d'un nouveau client",
    description:
      "Lettre de mission, pièces d'identification, accès bancaires, documents de l'exercice précédent : automatiser l'entrée en relation d'un cabinet comptable.",
    date: "2026-12-01",
    intro:
      "L'arrivée d'un nouveau client suit toujours le même parcours : la lettre de mission, les pièces d'identification, les documents de l'exercice précédent, les accès. ==Quand ce parcours repose sur la mémoire d'un collaborateur, il prend des semaines et laisse des trous.==",
    sections: [
      {
        heading: "Une liste d'étapes fixe",
        paragraphs: ["L'entrée en relation se décompose en étapes connues d'avance :"],
        list: [
          "Envoi de la lettre de mission pour signature électronique.",
          "Collecte des pièces d'identification du client et de ses bénéficiaires effectifs, au titre de la lutte contre le blanchiment.",
          "Récupération des documents de l'exercice précédent auprès du client ou de l'ancien cabinet.",
          "Mise en place des accès : banque, outil de production, espace de dépôt.",
          "Premier rendez-vous de lancement.",
        ],
      },
      {
        heading: "Déclencher le parcours à la signature",
        paragraphs: [
          "Le point de départ est la décision de travailler ensemble. **Dès que la lettre de mission est signée, la suite part** : demande des pièces avec un lien de dépôt, invitation dans votre outil de production, proposition de créneau pour le rendez-vous de lancement.",
        ],
      },
      {
        heading: "Un dossier complet, vérifiable",
        paragraphs: [
          "Chaque pièce reçue est rangée dans le dossier du client et cochée dans la liste. Ce qui manque est relancé. Pour la lutte contre le blanchiment, le dossier d'identification est constitué de façon régulière et daté, ce qui simplifie les contrôles.",
        ],
      },
      {
        heading: "Un tableau des entrées en cours",
        paragraphs: [
          "L'expert-comptable voit d'un coup d'œil où en est chaque nouveau client : lettre signée, pièces reçues, accès ouverts. **Les dossiers qui stagnent remontent d'eux-mêmes.**",
        ],
      },
    ],
    human:
      "L'évaluation du risque client, l'acceptation de la mission et le premier rendez-vous restent humains. L'automatisation s'occupe de tout ce qui se demande, se relance et se range.",
    takeaways: [
      "Le parcours démarre à la signature de la lettre de mission.",
      "Les pièces d'identification sont collectées et datées de façon régulière.",
      "Un tableau montre où en est chaque entrée en relation.",
    ],
    tools: ["pennylane", "sellsy", "google-workspace", "microsoft-365"],
    faq: [
      {
        question: "Peut-on utiliser notre outil de signature actuel ?",
        answer: "Oui, dans la plupart des cas. Nous partons de vos outils et vérifions ce qu'ils permettent pendant le premier échange.",
      },
      {
        question: "Où sont conservées les pièces d'identification ?",
        answer: "Dans votre propre espace de stockage. L'automatisation est hébergée en Europe et un contrat RGPD encadre notre intervention.",
      },
    ],
  },
]

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug)
export const articlesForTrade = (trade: string) => ARTICLES.filter((a) => a.trade === trade)
export const articlesForTool = (tool: string) => ARTICLES.filter((a) => a.tools.includes(tool))

/** Temps de lecture estimé (environ 220 mots par minute). */
export function readingTime(a: Article) {
  const text = [a.intro, a.human, ...a.sections.flatMap((s) => [...s.paragraphs, ...(s.list ?? [])])].join(" ").replace(/\*\*|==|__/g, "")
  return Math.max(2, Math.round(text.split(/\s+/).length / 220))
}

export const formatDate = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })
