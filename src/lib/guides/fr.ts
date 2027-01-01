import { atlasGuide } from "../atlas-bleed-guide.ts";
import { spriteGuide } from "../sprite-grid-guide.ts";
import { gltfGuide } from "../gltf-accessor-guide.ts";
import { mipGuide } from "../mipmap-guide.ts";
import { dibGuide } from "../dib-stride-guide.ts";
import { pcmGuide } from "../pcm-offset-guide.ts";
import { sectorGuide } from "../sector-boundary-guide.ts";
import type { ToolId } from "../catalog.ts";
import type { GuideLabels, ToolGuide } from "../guide-schema.ts";

export const guideLabelsFr = {
  "usage": "Mode d’emploi",
  "example": "Exemple et interprétation",
  "exampleInput": "Exemple d’entrée",
  "exampleResult": "Signification du résultat",
  "limitations": "Entrées prises en charge et limites",
  "languages": "Langue de la page",
  "allTools": "Tous les outils",
  "useTool": "Utiliser l’outil sur cette page",
  "javascript": "Vous pouvez lire le guide et les exemples sans JavaScript. Activez JavaScript pour utiliser l’outil.",
  "availability": "Ce guide est disponible que l’outil soit activé ou désactivé. L’espace de travail interactif respecte les préférences enregistrées dans ce navigateur.",
  "disabledTitle": "Cet outil est désactivé",
  "disabled": "Cet outil est désactivé dans ce navigateur. Activez-le dans les paramètres pour l’utiliser. L’ouverture de son guide ne modifie pas vos préférences.",
  "privacy": "Les entrées de l'outil restent dans la mémoire du navigateur ; elles ne sont jamais transmises, enregistrées ni ajoutées à l'URL de la page. L'application stocke uniquement les préférences. Aucun outil d'analyse ni de télémétrie n'est utilisé."
} satisfies GuideLabels;

export const toolGuidesFr = {
  "sqlite-varint": {
    "introduction": "Un rowid négatif occupe neuf octets. Les huit bits du neuvième portent des données.",
    "steps": [
      "Modifiez un champ pour actualiser l’autre.",
      "Saisissez un entier signé sur 64 bits (20 caractères maximum).",
      "Saisissez un varint SQLite minimal (1 à 9 paires hexadécimales, espace simple facultatif)."
    ],
    "exampleInput": "300",
    "exampleResult": "300 occupe deux octets, 82 2C.",
    "limitations": [
      "Une seule valeur. La saisie est effacée au-delà de 26 caractères."
    ]
  },
  "iso-week": {
    "introduction": "La semaine commence le lundi (1). La semaine 1 contient le premier jeudi de l’année.",
    "steps": [
      "Saisissez YYYY-MM-DD ou YYYY-Www-D.",
      "Sélectionnez un jour pour voir sa date de semaine."
    ],
    "exampleInput": "2021-01-01",
    "exampleResult": "2020-W53-5 correspond au vendredi de la semaine 53 de 2020.",
    "limitations": [
      "La saisie est effacée au-delà de 10 caractères.",
      "Un tiret indique les dates hors de 0001–9999."
    ]
  },
  "a1-range": {
    "introduction": "Les indices commencent à zéro. Le début est inclus et la fin exclue.",
    "steps": [
      "Saisissez B2:D5 ou $A$1 sans nom de feuille.",
      "Vérifiez le nombre de cellules et copiez le JSON."
    ],
    "exampleInput": "B2:D5",
    "exampleResult": "4 lignes × 3 colonnes = 12 cellules.",
    "limitations": [
      "La saisie est effacée au-delà de 25 caractères.",
      "Indices uniquement. Ajoutez sheetId et vérifiez la taille de la feuille avant utilisation."
    ]
  },
  "atlas-bleed": atlasGuide("fr"),
  "sprite-grid": spriteGuide("fr"),
  "gltf-accessor": gltfGuide("fr"),
  "mipmap": mipGuide("fr"),
  "dib-stride": dibGuide("fr"),
  "pcm-offset": pcmGuide("fr"),
  "sector-boundary": sectorGuide("fr"),
  "cpu-affinity": {
    "introduction": "Le bit 0 sélectionne le CPU 0. Les chevauchements comptent une seule fois.",
    "steps": [
      "Saisissez 0-3,8 ou 0x10. La valeur 10 désigne le CPU 10.",
      "Vérifiez le nombre et copiez le masque ou la liste."
    ],
    "exampleInput": "0-3,8,10-11",
    "exampleResult": "0xd0f sélectionne sept CPU.",
    "limitations": [
      "La saisie est effacée au-delà de 1024 caractères.",
      "Aucune détection du matériel ni modification de l’affinité."
    ]
  },
  "css-width": {
    "introduction": "Si min-width dépasse max-width, min-width prévaut.",
    "steps": [
      "Saisissez 1 à 4 chiffres (0–9999 px). max-width accepte aussi none.",
      "Indiquez le remplissage et la largeur de bordure pleine par côté.",
      "Comparez la largeur du contenu et la largeur totale des deux boîtes."
    ],
    "exampleInput": "width: 400px; min-width: 320px; max-width: 280px; padding: 16px; border: 2px solid;",
    "exampleResult": "Le minimum de 320 px prévaut. La largeur totale vaut 356 px en content-box et 320 px en border-box.",
    "limitations": [
      "Dimensions fixes en pixels pour un bloc normal. Les barres utilisent la même échelle, hors marges.",
      "La boîte de bordure ne peut pas être plus étroite que la somme des remplissages et des bordures."
    ]
  },
  "stacking-context": {
    "introduction": "A crée un contexte d’empilement. A et B forment un bloc face à C. B est peint sur le fond de A.",
    "steps": [
      "A contient B. C suit A au même niveau.",
      "Saisissez auto ou 1 à 4 chiffres, précédés éventuellement du signe moins.",
      "Basculez A entre 0 et auto et comparez la superposition."
    ],
    "exampleInput": "A: 0, B: 999, C: 1",
    "exampleResult": "C est au premier plan. Quand A passe à auto, B passe devant.",
    "limitations": [
      "Seules ces trois boîtes en position absolue sont modélisées. À niveau égal dans un contexte, l’ordre de l’arbre prévaut."
    ]
  },
  "object-fit": {
    "introduction": "Testez une mise en page de miniature avec un paysage synthétique. Aucun fichier image n’est requis.",
    "steps": [
      "Saisissez les dimensions intrinsèques de l’image et de la boîte de contenu en pixels CSS.",
      "Choisissez un mode d’ajustement et déplacez les curseurs horizontal et vertical.",
      "Comparez les deux vues et copiez les déclarations dans la règle CSS de votre image."
    ],
    "exampleInput": "1600 × 900 → 600 × 600 · cover · 50% 50%",
    "exampleResult": "Un cover centré affiche les 900 × 900 pixels centraux, à partir de x = 350.",
    "limitations": [
      "Chaque axe accepte de 0 à 100 % par pas de 1 %. Définissez la taille de l’élément séparément.",
      "Les valeurs sont arrondies à 3 décimales. Les zones très fines peuvent disparaître à l’échelle de l’aperçu."
    ]
  },
  "dns-serial": {
    "introduction": "Vérifiez une modification SOA proposée avant de publier une zone.",
    "steps": [
      "Saisissez le numéro de série SOA actuel.",
      "Saisissez le numéro de série proposé en décimal.",
      "Vérifiez l’ordre et les plages de numéros de série plus récents."
    ],
    "exampleInput": "4294967294 → 1",
    "exampleResult": "1 est plus récent de 3 pas car 0 suit 4294967295.",
    "limitations": [
      "Seuls les deux nombres fournis sont comparés. Aucune requête DNS n’est envoyée.",
      "La RFC 1982 considère comme plus récentes les distances vers l’avant de 1 à 2147483647. À 2147483648, l’ordre est indéfini."
    ]
  },
  "pg-numeric": {
    "introduction": "Vérifiez une colonne PostgreSQL NUMERIC(p,s) ou DECIMAL(p,s) avant d’importer des données ou de réduire sa précision.",
    "steps": [
      "Saisissez un nombre décimal signé ou non signé avec des chiffres ASCII et un point décimal si besoin.",
      "Définissez la précision p et l’échelle s. Lorsque s dépasse p, seules les valeurs fractionnaires proches de zéro tiennent.",
      "Comparez le candidat arrondi avec la limite de la colonne. Copier n’est disponible que lorsque la valeur tient."
    ],
    "exampleInput": "NUMERIC(5, 2)\n999.995",
    "exampleResult": "999.995 s’arrondit à 1000.00, au-delà de la limite de 999.99. Augmentez p à 6 pour le stocker avec la même échelle.",
    "limitations": [
      "Jusqu’à 2 048 caractères. Pas de notation scientifique, de valeurs spéciales, de SQL, de connexion à une base de données ni d’autres contraintes de colonne.",
      "PostgreSQL 15+ arrondit d’abord à l’échelle en s’éloignant de zéro en cas d’égalité. Une échelle négative arrondit à gauche de la virgule décimale."
    ]
  },
  "frame-timecode": {
    "introduction": "Repérez une coupe dans un logiciel de montage ou une séquence d’images numérotées. La première image a l’indice 0 et le numéro 1.",
    "steps": [
      "Choisissez la fréquence vidéo. À 29.97 ou 59.94, sélectionnez DF (drop-frame) ou NDF (non-drop-frame).",
      "Saisissez un indice de 1–7 chiffres à partir de 0, ou utilisez HH:MM:SS:FF (HH:MM:SS;FF pour DF).",
      "Avancez ou reculez image par image pour vérifier la coupe. Copier ne copie que l’indice ou le timecode converti."
    ],
    "exampleInput": "29.97 DF\n1799",
    "exampleResult": "L’indice 1799 correspond à 00:00:59;29. Avancez d’une image pour atteindre l’indice 1800 à 00:01:00;02.",
    "limitations": [
      "Uniquement fréquence constante, départ à zéro et cycle unique de timecode de 24 heures. Aucun fichier vidéo ni piste timecode n’est lu.",
      "Le temps écoulé correspond au début de l’image, arrondi à la milliseconde. Une étiquette de timecode n’est pas un chronomètre.",
      "DF saute des étiquettes, pas des images. Sauf toutes les dix minutes, la première image de chaque minute porte le numéro 02 (29.97 DF) / 04 (59.94 DF)."
    ]
  },
  "cidr-aggregate": {
    "introduction": "Réduisez une liste de préfixes enregistrée en un ensemble équivalent minimal sans élargir sa couverture d'adresses.",
    "steps": [
      "Saisissez des CIDR IPv4 ou IPv6 alignés sous forme de tableau JSON de chaînes. Utilisez une seule famille et un préfixe décimal explicite ; les bits d'hôte sont rejetés.",
      "Les doublons et les blocs inclus ne comptent qu'une fois. La fusion n'a lieu que lorsque l'union exacte reste inchangée ; les trous ne sont jamais comblés et les bits d'hôte ne sont jamais masqués silencieusement. La sortie est triée numériquement et minimale. L'IPv6 mappé IPv4 reste en IPv6 et conserve la notation mixte existante.",
      "Copiez ou téléchargez explicitement la liste complète des CIDR terminée par un saut de ligne ou le rapport JSON complet. Le JSON inclut la famille, le nombre d'entrées, chaque préfixe et borne, ainsi que le décompte décimal exact des adresses."
    ],
    "exampleInput": "[\n  \"192.0.2.0/25\",\n  \"192.0.2.128/25\",\n  \"192.0.2.64/26\",\n  \"192.0.2.0/25\",\n  \"198.51.100.0/24\"\n]",
    "exampleResult": "Cinq entrées IPv4 se réduisent à 192.0.2.0/24 et 198.51.100.0/24, soit un total de 512 adresses distinctes. L'exemple IPv6 se réduit à 2001:db8::/64 avec exactement 18446744073709551616 adresses.",
    "limitations": [
      "Union d'ensembles d'adresses uniquement, pas une politique de routage ou de pare-feu. Les décomptes incluent toutes les adresses, et non les seuls hôtes utilisables. Aucune vérification d'accessibilité, de propriété, d'ordre ACL, de permissions ou de déploiement. Les intervalles bruts, la soustraction et l'intersection sortent du périmètre de cet outil ; les familles mixtes sont rejetées.",
      "De 1 à 128 chaînes JSON ; entrée UTF-8 brute de 8 192 octets ; chaque CIDR de 64 caractères ASCII maximum. Exige un préfixe décimal explicite, sans espaces, zones, crochets, masques réseau ni zéros initiaux IPv4. Tout élément invalide bloque toute sortie ; sa première position est affichée. Jusqu'à 2 048 unités UTF-16, la mise à jour est immédiate ; au-delà, elle attend 800 ms ou une application manuelle, avec annulation. Au maximum 128 préfixes complets, 128 Kio de JSON et 8 Kio de texte brut ; aucune troncature. Les imports et collages avec CR/CRLF conservent les octets d'origine dans un aperçu en lecture seule ; remplacez pour modifier à nouveau.",
      "L'entrée, les fichiers et les résultats restent en mémoire et sont effacés lors du changement d'outil ou de langue ou lors du rechargement. Aucune API, requête réseau, télémétrie, police externe, état d'entrée dans l'URL ni stockage persistant. La copie et le téléchargement ont lieu uniquement sur demande."
    ]
  },
  "git-status": {
    "introduction": "Collez la sortie de git status --porcelain=v1. Ajoutez --ignored pour inclure les entrées ignorées.",
    "steps": [
      "Utilisez le format porcelain v1 ligne par ligne sans en-têtes de branche ni de stash. Git n'affiche rien lorsqu'il n'y a aucune entrée à signaler.",
      "Les guillemets et les séquences d'échappement par barre oblique inverse sont conservés tels que Git les a affichés. La flèche sépare le chemin d'origine de la destination.",
      "Une entrée peut compter à la fois comme indexée (staged) et non indexée (unstaged). Les conflits sont comptés séparément, et chaque répertoire compte pour une seule entrée."
    ],
    "exampleInput": "MM src/app.ts\nA  tests/app.test.ts\nR  \"old -> notes.md\" -> \"release notes.md\"\nUU src/config.ts\n?? scratch/\n!! build/",
    "exampleResult": "Six entrées, dont trois indexées (staged), une non indexée (unstaged), une non suivie, une ignorée et une en conflit.",
    "limitations": [
      "Jusqu'à 32 Kio de texte UTF-8 et 200 entrées. Les fins de ligne LF et CRLF sont prises en charge."
    ]
  },
  "git-branch": {
    "introduction": "Vérifiez des noms de branches littéraux et obtenez l'explication des syntaxes invalides sans contacter de dépôt.",
    "steps": [
      "Saisissez un tableau JSON de chaînes. Les espaces, la casse et la graphie Unicode sont conservés exactement.",
      "Les branches littérales autorisent les noms à un seul niveau et U+0040, mais rejettent HEAD et un tiret initial. Rejettent les composants vides, préfixés par un point ou suffixés par .lock, les points consécutifs, un point final, la syntaxe reflog, les caractères de contrôle ASCII/espace/DEL ainsi que ~ ^ : ? * [ ou la barre oblique inverse. Aucun rognage, aucune correction ni normalisation.",
      "Copiez ou téléchargez explicitement le JSON complet : noms d'origine, tailles en octets UTF-8, validité, références complètes (null si invalide), codes d'erreur stables et décomptes sur toute l'entrée."
    ],
    "exampleInput": "[\n  \"feature/checkout\",\n  \"release/v2.1\",\n  \"HEAD\",\n  \"topic..draft\",\n  \"build.lock/job\",\n  \"@\",\n  \"refs/heads/main\"\n]",
    "exampleResult": "Sept noms : quatre valides, trois invalides. HEAD est réservé ; topic..draft et build.lock/job enfreignent la syntaxe. U+0040 est un nom de branche littéral valide. Un nom ressemblant déjà à une référence complète reçoit un préfixe refs/heads/ supplémentaire.",
    "limitations": [
      "Syntaxe uniquement : aucune vérification d'existence, de permissions, de règles d'hébergement distant, de collisions de préfixes, de portabilité sur le système de fichiers ou de sûreté pour le shell. Aucune expansion d'historique ni exécution de commande. Les références qui semblent complètes sont des noms littéraux : refs/heads/main devient refs/heads/refs/heads/main. Un nom valide ne prouve pas que la création de la branche réussira.",
      "De 1 à 128 chaînes JSON, entrée brute de 8 192 octets UTF-8, chaque nom de 512 octets maximum ; ce sont des limites de l'outil, pas de Git. Les demi-codets isolés (lone surrogates), le BOM, le JSON mal formé, les valeurs autres que des chaînes et les dépassements de limites échouent sans sortie partielle. Jusqu'à 2 048 unités UTF-16, la mise à jour est immédiate ; au-delà, elle attend 800 ms ou une application manuelle et peut être annulée. Le tableau prévisualise 32 lignes ; le JSON complet est limité à 128 Kio. Le collage ou l'import avec CR/CRLF conserve les octets d'origine dans un aperçu en lecture seule ; remplacez pour reprendre l'édition.",
      "L'entrée et les résultats restent en mémoire et sont effacés lors du changement d'outil ou de langue ou lors du rechargement. Les fichiers sont lus localement. Aucun dépôt, API, télémétrie ni police externe n'est contacté. L'entrée et les résultats ne sont jamais placés dans une URL ni dans un stockage persistant. Copie et téléchargement sur demande uniquement."
    ]
  },
  "csv-key-diff": {
    "introduction": "Utilisez cet outil pour auditer deux exports après une migration ou un import. Consultez d'abord le résumé du schéma, puis inspectez les lignes pour voir quelles valeurs ont changé.",
    "steps": [
      "Collez ou importez les deux tableaux. Définissez chaque format, puis sélectionnez une ou plusieurs colonnes communes comme clé.",
      "Le téléchargement inclut toutes les modifications. Les textes ressemblant à des formules et les valeurs commençant par une apostrophe reçoivent une apostrophe de protection. Importez les colonnes au format texte pour préserver les identifiants dans les tableurs."
    ],
    "exampleInput": "Before\nid,name,legacy\n001,Ada,x\n002,Lin,y\n\nAfter\nid,name,region\n003,Jo,EU\n001,Ada Lovelace,UK",
    "exampleResult": "Le champ name pour 001 a changé, 002 a été supprimé et 003 a été ajouté. La colonne legacy a été supprimée et region a été ajoutée.",
    "limitations": [
      "L'ordre des lignes et des colonnes n'affecte pas la mise en correspondance. Les colonnes ajoutées et supprimées sont listées séparément et leurs cellules comptent comme des modifications sur les lignes correspondantes.",
      "Chaque entrée autorise jusqu'à 256 Kio, 5 000 enregistrements de données, 32 colonnes et 20 000 cellules de données. Les comparaisons plus volumineuses attendent 800 ms ou peuvent être appliquées manuellement et annulées.",
      "Les données restent dans la mémoire du navigateur. Seul le téléchargement CSV explicite écrit les résultats dans un fichier."
    ]
  },
  "binary-hex": {
    "introduction": "Inspectez les octets exacts d'un fichier sans l'ouvrir comme texte ni l'envoyer ailleurs. Copiez la page actuelle sous forme de vidage hexadécimal en texte brut, et sélectionnez le décalage d'une correspondance pour y accéder directement.",
    "steps": [
      "Ouvrez un fichier binaire local ou collez des paires d'octets hexadécimales complètes. Seuls l'espace ASCII, la tabulation, CR et LF peuvent séparer les paires.",
      "Utilisez le format décimal ou hexadécimal 0x. Chaque page commence au décalage exact et affiche jusqu'à 512 octets.",
      "Choisissez un début et une longueur en octets au format décimal ou hexadécimal 0x. La recherche ne couvre que cette plage, jusqu'à 4 Mio, et inclut les correspondances qui se chevauchent."
    ],
    "exampleInput": "41 72 6D 79 20 4B 6E 69 66 65 00 FF 20 E6 97 A5 E6 9C AC 0A C2 A9",
    "exampleResult": "L'octet 10 est NUL (00). L'octet 11 est FF, ce qui constitue de l'UTF-8 invalide. La recherche de E6 à partir de l'octet 0 sur 22 octets trouve 0x0000000d et 0x00000010.",
    "limitations": [
      "Fichiers jusqu'à 1 Tio. Texte hexadécimal jusqu'à 65 536 caractères, séparateurs compris.",
      "Saisissez de 1 à 256 paires d'octets complètes, jusqu'à 1 024 caractères, séparateurs compris.",
      "Chaque page est décodée séparément. Les séquences mal formées ou coupées produisent . Les caractères de contrôle et de formatage sont affichés sous forme de séquences d'échappement. Les octets ASCII non imprimables apparaissent sous forme de points dans le vidage.",
      "L'affichage ne lit que la tranche demandée, au maximum 512 octets. Les recherches jusqu'à 4 Kio s'exécutent immédiatement. Les recherches plus grandes utilisent un délai automatique de 800 ms ou une application manuelle, avec annulation et un délai d'expiration de 5 secondes. Les 64 premiers décalages correspondants sont affichés et le décompte couvre toute la plage demandée.",
      "L'entrée et les résultats restent dans la mémoire du navigateur. Une copie explicite ne contient que la page hexadécimale/ASCII actuelle."
    ]
  },
  "gitignore": {
    "introduction": "Prévisualisez quels chemins non suivis Git ignorerait. Utilisez le numéro de règle signalé pour trouver les correspondances inattendues ou voir quel répertoire parent empêche une négation de prendre effet.",
    "steps": [
      "Collez le fichier .gitignore racine et un chemin relatif par ligne. Utilisez / entre les composants et terminez un chemin de répertoire par /.",
      "Traiter les barres obliques inverses dans les chemins candidats comme des séparateurs Windows",
      "Télécharger le rapport JSON"
    ],
    "exampleInput": "Root .gitignore rules\n# Build artifacts\nbuild/\n!build/keep.txt\n*.log\n!keep.log\n/docs/**/draft?.md\n\nCandidate paths\nbuild/keep.txt\nlogs/run.log\nlogs/keep.log\ndocs/notes/draft1.md\ndocs/guide.md",
    "exampleResult": "build/keep.txt est ignoré car build/ est ignoré à la ligne 2. logs/keep.log est inclus par la ligne 5, et docs/notes/draft1.md est ignoré par la ligne 6.",
    "limitations": [
      "La dernière règle correspondante l'emporte pour chaque chemin. Si un parent est ignoré, le répertoire ignoré le plus proche de la racine décide du résultat. Ce test sensible à la casse applique un seul fichier de règles racine aux chemins non suivis. Les règles imbriquées et globales, les fichiers suivis et les liens symboliques sortent de son périmètre.",
      "Les chemins comportent jusqu'à 32 composants et ne peuvent pas contenir de composants vides, « . » ou « .. ». Les espaces sont significatifs. Pour les chemins Windows, activez la conversion des séparateurs pour les candidats uniquement et omettez les lettres de lecteur ainsi que les préfixes UNC.",
      "Les deux entrées acceptent l'UTF-8 avec LF ou CRLF. Un BOM au début du fichier de règles est ignoré. Les exécutions volumineuses utilisent un worker annulable avec application automatique après 800 ms, application manuelle et délai d'expiration de 5 secondes. Le dépassement de la limite de traitement ne produit aucun rapport.",
      "L'entrée et les résultats restent dans la mémoire du navigateur. Utilisez le téléchargement JSON pour enregistrer une copie localement."
    ]
  },
  "hreflang": {
    "introduction": "Utilisez cet outil avant de publier des pages localisées ou pour déboguer un lien de retour manquant. Copiez la balise head réelle de chaque version que vous souhaitez comparer.",
    "steps": [
      "Saisissez l'URL HTTP(S) absolue de chaque page et collez sa section head HTML ou le document complet.",
      "Aucune des deux sources ne peut vérifier les liens de retour provenant de destinations extérieures à cette paire."
    ],
    "exampleInput": "Page A\nhttps://example.test/ja/\n<head>\n<link rel=\"alternate\" hreflang=\"ja\" href=\"https://example.test/ja/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"ko\" href=\"https://example.test/ko/\">\n</head>\n\nPage B\nhttps://en.example.test/guide/?edition=2&view=full\n<link rel=\"alternate\" hreflang=\"ja\" href=\"https://example.test/ja/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"ko\" href=\"https://example.test/ko/\">",
    "exampleResult": "Les deux pages listent les mêmes destinations japonaise et anglaise. La page par défaut (x-default) partage l'URL anglaise. La destination coréenne n'est pas vérifiée.",
    "limitations": [
      "Les formats de langue, d'écriture et de région sont vérifiés. L'attribution des codes, les pages en ligne, les en-têtes HTTP, les sitemaps et l'indexation sortent du cadre de cette vérification.",
      "Chaque source HTML est limitée à 64 Kio et 64 déclarations. Les URL et les valeurs de langue sont limitées respectivement à 2 048 et 64 octets UTF-8. Au-delà de 4 096 unités UTF-16 au total, l'inspection attend 800 ms ou peut être appliquée manuellement et annulée.",
      "L'entrée et les résultats restent dans la mémoire du navigateur. Aucun HTML n'est rendu et aucune ressource n'en est demandée."
    ]
  },
  "icalendar": {
    "introduction": "Inspectez les événements, les identifiants de fuseau horaire et les définitions de récurrence depuis un fichier iCalendar (.ics) local ou du texte collé.",
    "steps": [
      "Ouvrez un fichier .ics en UTF-8 ou collez son contenu. Développez un événement pour voir ses champs et son occurrence de récurrence d'origine.",
      "Il s'agit d'un inspecteur d'événements RFC 5545. Il affiche les dates enregistrées et les définitions de récurrence sans convertir les fuseaux horaires ni développer les occurrences. Les diagnostics couvrent une sélection de champs. Vérifiez le fichier d'origine pour les autres propriétés et composants.",
      "Copiez ou téléchargez le rapport d'inspection complet. Les limites de prévisualisation et les éventuels diagnostics omis sont affichés ci-dessus."
    ],
    "exampleInput": "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Army Knife//Synthetic Calendar//EN\nBEGIN:VTIMEZONE\nTZID:Example/Office\nBEGIN:STANDARD\nDTSTART:20260101T000000\nTZOFFSETFROM:+0900\nTZOFFSETTO:+0900\nEND:STANDARD\nEND:VTIMEZONE\nBEGIN:VEVENT\nUID:planning@example.invalid\nDTSTAMP:20261101T000000Z\nDTSTART;TZID=Example/Office:20261125T090000\nSUMMARY:Planning\\,\n  review\nRRULE:FREQ=WEEKLY;COUNT=4\nEXDATE;TZID=Example/Office:20261202T090000\nEND:VEVENT\nBEGIN:VEVENT\nUID:planning@example.invalid\nDTSTAMP:20261101T000000Z\nRECURRENCE-ID;TZID=Example/Office:20261209T090000\nDTSTART;TZID=Example/Office:20261209T110000\nSUMMARY:Moved planning\nEND:VEVENT\nBEGIN:VEVENT\nUID:all-day@example.invalid\nDTSTAMP:20261101T000000Z\nDTSTART;VALUE=DATE:20261126\nDTEND;VALUE=DATE:20261127\nSUMMARY:Office closure\nEND:VEVENT\nEND:VCALENDAR",
    "exampleResult": "L'exemple contient un événement hebdomadaire, une occurrence déplacée, une fermeture sur toute la journée et le fuseau horaire Example/Office.",
    "limitations": [
      "Les limites sont de 256 Kio en entrée, 8 192 lignes physiques, 8 192 unités UTF-16 par ligne dépliée, 512 composants, une profondeur d'imbrication de 8 et 1 Mio de JSON. Au-delà de 4 096 unités UTF-16, l'entrée attend 800 ms ou peut être appliquée manuellement. L'exécution du worker expire après 5 secondes et peut être annulée.",
      "L'entrée et les résultats restent en mémoire et sont effacés lors de la navigation ou du rechargement. Le fichier est lu localement. Aucune ressource distante ni aucun service de calendrier n'est contacté."
    ]
  },
  "redis-slots": {
    "introduction": "Calculez les slots et les balises de hachage (hash tags) de clés UTF-8 enregistrées, et comparez leur placement sans vous connecter à Redis.",
    "steps": [
      "Saisissez un tableau JSON de chaînes. Utilisez une chaîne vide pour une clé vide ; les espaces et les caractères de contrôle échappés font partie de la clé.",
      "Hachez le texte non vide compris entre la première accolade ouvrante et l'accolade fermante suivante ; sinon, hachez la clé entière. Une première paire vide empêche la recherche d'une balise ultérieure. CRC16/XMODEM modulo 16384 donne les slots 0–16383. Le texte n'est jamais rogné ni normalisé.",
      "Copiez ou téléchargez explicitement le rapport JSON complet, incluant les clés d'origine, les balises sélectionnées, le nombre d'octets, le CRC16 hexadécimal sur quatre chiffres, les slots entiers et les totaux par slot pour toute l'entrée."
    ],
    "exampleInput": "[\"{user1000}.following\", \"{user1000}.followers\", \"foo{}{bar}\", \"foo{{bar}}zap\", \"\"]",
    "exampleResult": "Les deux premières clés d'exemple sélectionnent user1000 et partagent le slot 3443. Une première paire d'accolades vide entraîne le hachage de la clé entière ; les accolades imbriquées sélectionnent le premier contenu intérieur. La clé vide donne le slot 0.",
    "limitations": [
      "Arithmétique locale de slots uniquement. Des slots égaux peuvent entrer en collision et ne prouvent ni l'égalité des clés, ni leur existence, ni leur placement sur un nœud, ni leur disponibilité, ni le succès d'une commande. Clés texte UTF-8 uniquement ; les clés binaires arbitraires et l'optimisation de slots par motifs glob sortent du périmètre de cet outil.",
      "De 1 à 128 chaînes JSON ; entrée brute de 8 192 octets UTF-8 ; chaque clé décodée de 1 024 octets maximum. Les clés vides et les séquences échappées NUL/CR/LF sont prises en charge. Les demi-codets isolés, le BOM, le JSON mal formé et les valeurs autres que des chaînes sont rejetés sans sortie partielle. Jusqu'à 2 048 unités UTF-16, l'application est immédiate ; au-delà, elle attend 800 ms ou une application manuelle, avec annulation. Le tableau étiqueté affiche 32 lignes ; le JSON complet est limité à 64 Kio. Les collages et imports avec CR/CRLF conservent les octets d'origine dans un aperçu protégé en lecture seule ; utilisez le remplacement pour reprendre l'édition.",
      "L'entrée et les résultats restent en mémoire et sont effacés lors du changement d'outil ou de langue ou lors du rechargement. Les fichiers sont lus localement ; le BOM est conservé afin d'être rejeté. Aucun serveur, outil d'analyse ou télémétrie n'est contacté. Aucune entrée ni aucun résultat n'est enregistré dans une URL ou un stockage persistant. La copie et le téléchargement n'ont lieu que sur demande."
    ]
  },
  "websocket-accept": {
    "introduction": "Calculez l'en-tête Sec-WebSocket-Accept attendu à partir d'une clé client enregistrée et comparez une réponse localement, sans ouvrir de connexion.",
    "steps": [
      "Collez les valeurs des champs sans les noms d'en-tête. Laissez la réponse complètement vide pour calculer uniquement. Les petites modifications s'appliquent immédiatement.",
      "Copiez ou téléchargez séparément le rapport JSON complet et l'en-tête de réponse attendu. L'en-tête seul ne constitue pas une réponse HTTP complète."
    ],
    "exampleInput": "Sec-WebSocket-Key → dGhlIHNhbXBsZSBub25jZQ==\nSec-WebSocket-Accept → s3pPLMBiTxaQ9kYGzzhZRbK+xOo=",
    "exampleResult": "La clé d'exemple publique de la RFC 6455 dGhlIHNhbXBsZSBub25jZQ== produit s3pPLMBiTxaQ9kYGzzhZRbK+xOo=. La réponse d'exemple enregistrée correspond ; aucune requête réseau n'est effectuée.",
    "limitations": [
      "Accept = Base64(SHA-1(Key encodée + GUID)). Hachez le texte Base64 ASCII de la clé, et non le nonce décodé. SHA-1 est l'étape fixe du protocole RFC 6455.",
      "Seules ces deux valeurs de champ enregistrées sont vérifiées. Une correspondance ne valide ni une négociation complète, ni l'identité du pair, ni le caractère aléatoire du nonce, ni TLS, ni HTTP/2 extended CONNECT, ni la connectivité, ni les trames. Aucun socket n'est ouvert et aucune clé n'est générée.",
      "Chaque entrée brute : 128 octets UTF-8. Clé : Base64 standard canonique avec remplissage pour 16 octets (24 caractères). Réponse : 20 octets (28 caractères). Seuls les espaces et tabulations ASCII en début et fin sont supprimés. Les bits de remplissage non nuls, Base64URL, le remplissage manquant, les sauts de ligne, les noms d'en-tête, les listes et les autres espaces blancs sont rejetés. Une réponse composée uniquement d'espaces blancs est invalide ; seul un champ strictement vide omet la comparaison.",
      "L'annulation interrompt l'attente et ignore les résultats tardifs ; elle ne peut pas interrompre le calcul d'empreinte natif lui-même.",
      "Les entrées et les rapports restent en mémoire et sont effacés lors du changement d'outil ou de langue ou lors du rechargement. Les fichiers UTF-8 déposés explicitement sont lus localement ; un BOM est conservé et rejeté. Aucune requête, aucun journal, aucune URL ni aucun stockage persistant pour les entrées ou les résultats. La copie et le téléchargement exigent des actions explicites."
    ]
  },
  "http-accept": {
    "introduction": "Comparez les plages Accept enregistrées avec les Content-Type proposés : poids q exacts, priorité des jokers et exclusions, sans envoyer de requêtes.",
    "steps": [
      "Saisissez la valeur Accept et un Content-Type proposé par ligne. Un champ présent mais vide diffère d'un champ absent.",
      "La spécificité détermine q avant de classer les offres. Un q=0 exact l'emporte sur un joker positif ; un q manquant vaut 1. Les poids utilisent des millièmes exacts.",
      "Comparez les plages déterminantes et les valeurs exactes de q, puis copiez ou téléchargez explicitement le rapport JSON complet si nécessaire."
    ],
    "exampleInput": "text/*;q=0.5, text/html;q=0, application/json, application/*;q=0.8, */*;q=0.1\n\ntext/html\ntext/plain; charset=utf-8\napplication/problem+json\napplication/json\nimage/png",
    "exampleResult": "application/json est en premier avec q=1. text/html est exclu par son q=0 spécifique malgré text/*;q=0.5.",
    "limitations": [
      "Modèle de paramètres ASCII littéral : les noms, type/sous-type et valeurs de charset ignorent la casse ; les autres valeurs correspondent exactement après suppression des guillemets. Aucun paramètre par défaut, sémantique de registre, alias de suffixe/charset, ni négociation de langue ou d'encodage. Seuls les jokers */* et type/* sont pris en charge. Des valeurs q conflictuelles de spécificité égale effacent le rapport comme ambigu.",
      "Les offres positives sont classées par q, l'ordre des propositions servant à départager les égalités dans cet aperçu. Cela ne garantit pas le choix d'un serveur.",
      "L'absence de correspondance ne garantit pas un code HTTP 406 : un serveur peut ignorer Accept. Aucun serveur n'est contacté ni testé.",
      "Chaque entrée brute : 8 KiB UTF-8. Au plus 32 plages / 64 emplacements séparés par des virgules, 32 offres / 64 emplacements de ligne LF ou CRLF, 16 paramètres uniques / 32 emplacements séparés par des points-virgules par entrée. Les emplacements vides comptent. Au-delà de 2 048 caractères cumulés : délai de 800 ms, application manuelle ou annulation de l'attente. Aucun résultat partiel.",
      "L'entrée et les rapports restent en mémoire et sont effacés lors de la navigation, du changement de langue ou du rechargement. Seule une copie ou un téléchargement explicite exporte le JSON. Aucune entrée dans les requêtes, URL, stockage ou journaux."
    ]
  },
  "http-link": {
    "introduction": "Inspectez localement les cibles de pagination enregistrées, les relations et les paramètres Link ordonnés, sans récupérer d'URL.",
    "steps": [
      "Collez une valeur de champ combinée sans Link: ni retours à la ligne. Joignez plusieurs valeurs par des virgules. Les petites modifications s'appliquent immédiatement.",
      "Lisez la cible non résolue, le premier rel et chaque paramètre. Copiez ou téléchargez le JSON explicitement si nécessaire."
    ],
    "exampleInput": "<https://api.example.invalid/items?page=2&per_page=20>; rel=\"next\"; title=\"Next, page\", <?page=9>; rel=\"last\"; type=\"application/json\", </assets/site.css>; rel=\"preload stylesheet\"; as=style",
    "exampleResult": "Trois cibles enregistrées : page suivante, dernière page et un lien preload/stylesheet. La virgule entre guillemets reste dans title ; les cibles relatives restent inchangées.",
    "limitations": [
      "Inspection de structure uniquement. Les cibles et anchor restent non résolus ; la validité des URI, les entrées de registre, le décodage de title* et la sémantique des attributs ne sont pas vérifiés. Aucun lien n'est suivi.",
      "UTF-8 brut : 8 KiB ; 32 liens ; 64 emplacements séparés par des virgules, vides inclus ; 32 paramètres par lien. Au-delà de 2 048 caractères : délai de 800 ms / application manuelle, avec annulation en attente. Aucun rapport partiel.",
      "L'entrée et les résultats restent en mémoire. La navigation, les changements de langue et le rechargement les effacent. Seule une copie ou un téléchargement explicite exporte les résultats."
    ]
  },
  "chrome-trace": {
    "introduction": "Chaque tâche confirmée inclut sa position d'événement, les identifiants de processus et de thread, l'horodatage de trace et la durée écoulée.",
    "steps": [
      "Enregistrez une capture depuis le panneau Performance de Chrome DevTools, puis ouvrez son fichier .json ou .json.gz ici. L'analyse s'exécute dans cet onglet.",
      "Choisissez Appliquer pour exécuter immédiatement, ou laissez l'application automatique activée. Vérifiez la durée et tout enregistrement incertain."
    ],
    "exampleInput": "{\n  \"metadata\": {\n    \"source\": \"DevTools\",\n    \"dataOrigin\": \"TraceEvents\"\n  },\n  \"traceEvents\": [\n    {\n      \"ph\": \"M\",\n      \"cat\": \"__metadata\",\n      \"name\": \"thread_name\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"args\": {\n        \"name\": \"CrRendererMain\"\n      }\n    },\n    {\n      \"ph\": \"M\",\n      \"cat\": \"__metadata\",\n      \"name\": \"thread_name\",\n      \"pid\": 202,\n      \"tid\": 7,\n      \"args\": {\n        \"name\": \"CrBrowserMain\"\n      }\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"ts\": 100000,\n      \"dur\": 50001\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"ts\": 200000,\n      \"dur\": 50000\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 202,\n      \"tid\": 7,\n      \"ts\": 100000,\n      \"dur\": 60000\n    }\n  ]\n}",
    "exampleResult": "La tâche du renderer de 50 001 µs est comptabilisée. La tâche d'exactement 50 000 µs et la tâche du thread navigateur sont exclues.",
    "limitations": [
      "Jusqu'à 8 MiB de JSON, 4 MiB d'entrée gzip, 8 MiB après décompression, 50 000 événements, 250 000 valeurs JSON et 10 secondes de traitement.",
      "Utilise les métadonnées thread_name du renderer et les événements complets RunTask. Le chronométrage utilise des microsecondes entières exactes. Suit ensemble tous les renderers identifiés, y compris ceux de frames ou de pages distinctes."
    ]
  },
  "json-patch": {
    "introduction": "JSON Patch adresse des valeurs individuelles avec JSON Pointer. Chaque opération voit le document laissé par la précédente, ce qui vous permet de vérifier les index de tableau et les préconditions avant d'appliquer un patch ailleurs.",
    "steps": [
      "Collez un document JSON de base et un tableau d'opérations de patch. Les modifications légères s'appliquent immédiatement. Les entrées plus longues ou complexes attendent 800 ms ou peuvent être appliquées manuellement.",
      "La suppression de la racine est rejetée car elle ne laisse aucun document JSON. Les entrées et résultats restent dans cet onglet du navigateur. Copier et Télécharger ne sont disponibles qu'une fois toutes les opérations réussies."
    ],
    "exampleInput": "Baseline JSON\n{\"items\":[\"a\",\"b\",\"c\"],\"meta\":{\"x/y\":{\"n\":1}}}\n\nJSON Patch operations\n[\n  {\n    \"op\": \"move\",\n    \"from\": \"/items/0\",\n    \"path\": \"/items/2\"\n  },\n  {\n    \"op\": \"test\",\n    \"path\": \"/items/0\",\n    \"value\": \"b\"\n  },\n  {\n    \"op\": \"copy\",\n    \"from\": \"/meta/x~1y\",\n    \"path\": \"/meta/snapshot\"\n  },\n  {\n    \"op\": \"replace\",\n    \"path\": \"/meta/x~1y/n\",\n    \"value\": 2\n  }\n]",
    "exampleResult": "{\"items\":[\"b\",\"c\",\"a\"],\"meta\":{\"x/y\":{\"n\":2},\"snapshot\":{\"n\":1}}}",
    "limitations": [
      "Prend en charge add, remove, replace, move, copy et test. Les chemins utilisent JSON Pointer. \"\" pointe vers la racine, et \"/\" pointe vers un membre ayant une clé vide.",
      "Les clés dupliquées et les nombres qui perdent en précision sont rejetés.",
      "Chaque entrée accepte jusqu'à 16 KiB UTF-8 et 2 000 valeurs JSON. Maximum 128 opérations, profondeur 32, 4 000 valeurs de résultat et 128 KiB de JSON compact à chaque étape."
    ]
  },
  "json-merge-patch": {
    "introduction": "Prévisualisez la fusion d'objets RFC 7396, la suppression de membres null et le remplacement complet de tableaux à partir d'une cible et d'un patch, sans envoyer de requêtes.",
    "steps": [
      "Saisissez un document JSON cible et un document JSON Merge Patch dans leurs champs respectifs. Les petites modifications s'appliquent immédiatement ; les plus grandes utilisent les contrôles différés ou manuels.",
      "Vérifiez le document fusionné, en particulier les clés supprimées et les tableaux remplacés. Copiez ou téléchargez explicitement le JSON résultant si nécessaire."
    ],
    "exampleInput": "Target JSON:\n{\n  \"title\": \"Draft\",\n  \"owner\": { \"name\": \"Aoi\", \"contact\": \"test@example.invalid\" },\n  \"tags\": [\"old\", \"keep?\"],\n  \"archived\": false\n}\n\nMerge Patch JSON:\n{\n  \"title\": \"Published\",\n  \"owner\": { \"contact\": null },\n  \"tags\": [\"new\"]\n}",
    "exampleResult": "title devient Published ; owner.name et archived restent ; owner.contact est supprimé ; tags devient uniquement [new].",
    "limitations": [
      "Un membre d'objet null supprime sa clé ; une clé non mentionnée reste intacte. Les tableaux sont remplacés dans leur intégralité, y compris les éléments null. Un patch null au niveau racine produit null. Les patches d'objet appliqués à des non-objets partent d'un objet vide.",
      "Aperçu local des valeurs RFC 7396 uniquement. N'applique pas les opérations RFC 6902 JSON Patch, n'envoie pas de HTTP PATCH, ne modifie aucun fichier, ne valide pas de schéma et ne prédit pas le comportement d'un serveur.",
      "Les clés dupliquées et les nombres qui perdent des chiffres décimaux sont rejetés. Les entiers non sûrs, le dépassement et le soupassement ne sont pas pris en charge. Le formatage, l'ordre des clés d'objet, l'écriture des nombres et celle du zéro négatif peuvent changer.",
      "Chaque entrée UTF-8 brute : 16 KiB, 2 000 valeurs JSON, profondeur 32 (racine 0). Résultat : 4 000 valeurs, profondeur 32, 128 KiB de JSON formaté. Entrée combinée supérieure à 2 048 caractères : délai de 800 ms ou application manuelle avec annulation. Toute erreur efface l'ensemble du résultat ; rien n'est tronqué.",
      "Les entrées et le résultat restent en mémoire et sont effacés lors de la navigation, du changement de langue ou du rechargement. Seule une copie ou un téléchargement explicite exporte le document fusionné. Aucune entrée dans les URL, le stockage, les journaux ou les requêtes."
    ]
  },
  "content-range": {
    "introduction": "Inspectez un en-tête Content-Range d'octets enregistré avec les comptages exacts d'intervalle, de total, de préfixe et de suffixe, sans contacter de serveur.",
    "steps": [
      "Collez une valeur de champ ou une ligne Content-Range:. Ce calcul borné se met à jour immédiatement, même lorsque l'application automatique différée est désactivée.",
      "Copiez ou téléchargez explicitement le rapport JSON complet. Les comptages de préfixe/suffixe et la couverture globale sont des descriptions arithmétiques, et non une preuve que les octets ont été reçus."
    ],
    "exampleInput": "Content-Range: bytes 9007199254740993-9007199254741992/9007199254742993",
    "exampleResult": "L'exemple synthétique commence à 9007199254740993, au-delà de Number.MAX_SAFE_INTEGER. Son intervalle inclusif et son suffixe final font exactement 1000 octets chacun ; aucun entier n'est arrondi.",
    "limitations": [
      "Syntaxe et arithmétique de champ d'octets enregistré uniquement. Les décalages commencent à 0 et incluent les deux bornes. Les comptages concernent la représentation sélectionnée (octets encodés lorsqu'un codage de contenu s'applique), et non la progression du téléchargement ni le cadrage réseau. Aucune validation de statut, de correspondance de requête, de Content-Length, de corps, de multipart, de décompression ou de reprise sécurisée n'est effectuée.",
      "Pour la forme bytes */length, seule la longueur complète déclarée est disponible. Aucun intervalle n'est présent ; cela n'implique pas un corps de réponse de zéro octet ni ne valide la requête d'origine.",
      "Entrée brute : 256 octets UTF-8. Chaque partie décimale : 1 à 40 chiffres ASCII, y compris les zéros en tête ; les comptages dérivés peuvent compter 41 chiffres. Uniquement bytes first-last/length, bytes first-last/* et bytes */length. Une espace ASCII après bytes ; les espaces/tabulations ASCII périphériques et un préfixe Content-Range: facultatif sont acceptés. Aucun repliement de ligne, champ supplémentaire, autre unité ou résultat partiel. Les entiers sont exportés sous forme de chaînes décimales exactes ; null signifie inconnu ou inapplicable.",
      "Les entrées et les rapports restent en mémoire et sont effacés lors du changement d'outil ou de langue, ou lors du rechargement. Les fichiers UTF-8 déposés explicitement sont lus localement ; un BOM est conservé et rejeté par la grammaire ASCII. Aucune requête, journalisation, URL ni stockage persistant des entrées ou résultats. La copie et le téléchargement sont explicites."
    ]
  },
  "http-vary": {
    "introduction": "Comparez deux requêtes enregistrées à l'aide du champ Vary de la réponse mise en cache pour vérifier si les en-têtes désignés correspondent.",
    "steps": [
      "Collez l'en-tête Vary de la réponse stockée ainsi que les en-têtes de la requête d'origine et de la requête ultérieure.",
      "Collez une liste séparée par des virgules, une ou plusieurs lignes Vary:, ou laissez vide s'il est absent. Jusqu'à 2 KiB et 64 positions séparées par des virgules.",
      "Collez un en-tête Name: value par ligne. Un champ vide représente une requête sans en-têtes. Jusqu'à 8 KiB et 64 lignes."
    ],
    "exampleInput": "Stored response’s Vary field\nVary: Accept-Language, Accept-Encoding, X-Region, X-View\n\nOriginal request headers\nAccept-Language: EN-US\nAccept-Language: fr;q=0.5\nAccept-Encoding: gzip\nX-View: compact\n\nLater request headers\naccept-language: en-us, FR;q=0.500\nAccept-Encoding: br\nX-View: Compact",
    "exampleResult": "Accept-Language correspond après normalisation. Accept-Encoding diffère, X-Region est absent des deux requêtes et X-View est incertain.",
    "limitations": [
      "La comparaison porte sur la condition Vary. La réutilisation du cache dépend également de l'URI, de la méthode, de la fraîcheur et de la validation.",
      "Les valeurs sont comparées dans cet onglet et effacées lors de la navigation ou du rechargement. Le résultat affiche les noms de champs, le nombre de lignes et les motifs sans exposer les valeurs."
    ]
  },
  "css-grid-placement": {
    "introduction": "Saisissez le nombre de pistes explicites ainsi que les valeurs grid-row et grid-column pour un élément.",
    "steps": [
      "Utilisez 1 à 12 pistes explicites par axe. Saisissez un placement numérique tel que 2, -2 / 4 ou -6 / span 3.",
      "La zone grisée représente l'élément. Le contour en pointillés délimite la grille explicite. Les étiquettes indiquent les numéros de ligne positifs et négatifs lorsque les deux s'appliquent."
    ],
    "exampleInput": "grid-template-rows: repeat(3, 1fr)\ngrid-template-columns: repeat(3, 1fr)\ngrid-row: -6 / span 3\ngrid-column: 2 / 6",
    "exampleResult": "L'élément s'étend sur trois lignes et quatre colonnes. Deux lignes implicites apparaissent avant les lignes explicites, et deux colonnes implicites apparaissent après les colonnes explicites.",
    "limitations": [
      "Le schéma utilise des pistes égales, une écriture horizontale et une direction de gauche à droite. Il couvre un élément dans le flux avec une ligne définie sur chaque axe. Les lignes nommées, le placement automatique et le dimensionnement des pistes CSS sortent du cadre de cet aperçu.",
      "Chaque champ accepte jusqu'à 48 caractères. L'aperçu prend en charge jusqu'à 24 pistes au total par axe et utilise des entiers exacts."
    ]
  },
  "svg-viewbox": {
    "introduction": "Saisissez les dimensions de viewBox et de la fenêtre d'affichage (viewport), puis essayez différents alignements et modes d'ajustement.",
    "steps": [
      "Utilisez un point décimal ASCII et jusqu'à six décimales. Chaque champ accepte jusqu'à 24 caractères. Les dimensions doivent être positives.",
      "meet ajuste toute la zone. slice remplit le viewport et peut rogner la zone. none étire chaque axe indépendamment."
    ],
    "exampleInput": "viewBox=\"0 0 100 100\"\nwidth=\"240\" height=\"120\"\npreserveAspectRatio=\"xMidYMid meet\"",
    "exampleResult": "Avec xMidYMid meet, un viewBox de 100 × 100 dans un viewport de 240 × 120 a une échelle de 1.2 et une translation X de 60.",
    "limitations": [
      "Dans SVG matrix(a b c d e f), a et d sont les échelles X et Y, et e et f sont les translations X et Y. Les valeurs utilisent l'arithmétique à virgule flottante binaire. Les décimales affichées conservent les valeurs calculées et peuvent comporter de légères erreurs d'arrondi.",
      "Les régions très fines peuvent être trop petites pour être visibles à cette taille d'aperçu.",
      "Les calculs restent dans cet onglet. L'aperçu dessine un rectangle synthétique à partir des nombres."
    ]
  },
  "css-selector": {
    "introduction": "Collez un fragment HTML et un sélecteur CSS. L'outil analyse le fragment sous forme de données et liste les éléments correspondants dans l'ordre de l'arbre.",
    "steps": [
      "Commencez par .price pour voir tous les prix. Utilisez un sélecteur d'attribut ou :has() pour restreindre la correspondance à une carte spécifique.",
      "Utilisez le chemin numéroté pour localiser une correspondance. La numérotation commence à 1 et compte tous les éléments frères à chaque niveau. Copier exporte le nombre et les lignes visibles au format JSON."
    ],
    "exampleInput": "article.product:has(> [data-sku=\"tea\"]) > .price\n\n<article class=\"product\">\n  <h2 data-sku=\"tea\">Green tea</h2>\n  <span class=\"price\">$12</span>\n</article>\n<article class=\"product\">\n  <h2 data-sku=\"cup\">Ceramic cup</h2>\n  <span class=\"price\">$24</span>\n</article>",
    "exampleResult": "L'exemple ne correspond qu'au prix du thé vert ($12). Supprimez l'article du thé vert et exécutez le même sélecteur pour obtenir zéro correspondance, la tasse en céramique étant toujours présente.",
    "limitations": [
      "Utilisez des sélecteurs de balise, d'ID, de classe, d'attribut, de relation ou structurels tels que :has() et :first-child. Cette vérification statique utilise l'arbre analysé. La mise en page, l'état interactif, les pseudo-éléments, les espaces de noms et le contenu imbriqué des balises template sortent de son champ d'application. La correspondance et la validation syntaxique du navigateur peuvent différer de cette vérification statique.",
      "Le code HTML reste dans cet onglet. Les scripts et gestionnaires d'événements restent inactifs, et les ressources du fragment ne sont jamais récupérées."
    ]
  },
  "svg-path": {
    "introduction": "Les points finaux relatifs sont résolus en coordonnées absolues, et chaque commande implicite obtient sa propre ligne.",
    "steps": [
      "Collez le contenu de l'attribut d d'un chemin (path), ou chargez l'exemple.",
      "Vérifiez le tracé et les limites, puis suivez les points finaux absolus dans l'ordre des commandes."
    ],
    "exampleInput": "M 15 80 Q 35 20 55 70 t 40 0 A 22 32 35 0 1 125 90 L 125 105 H 15 Z",
    "exampleResult": "L'exemple trace un contour fermé avec des courbes quadratiques et un arc. Sa commande de fermeture revient au point (15, 80).",
    "limitations": [
      "Jusqu'à 8 192 unités de code UTF-16 et 256 groupes de commandes. Les valeurs et les coordonnées résolues doivent rester comprises dans ±1 000 000. Tout nombre non nul en entrée doit avoir une valeur absolue d'au moins 0.000001.",
      "Les points finaux utilisent l'arithmétique à virgule flottante. Les limites utilisent la géométrie SVG du navigateur en unités utilisateur et excluent le contour (stroke). Les valeurs affichées sont arrondies à neuf chiffres significatifs.",
      "L'entrée reste dans cet onglet. Collez uniquement les données de chemin, sans aucun balisage SVG."
    ]
  },
  "css-font-weight": {
    "introduction": "Saisissez la graisse calculée et les graisses disponibles pour une famille après correspondance de la largeur et du style.",
    "steps": [
      "Saisissez normal (400), bold (700) ou un nombre décimal de 1 à 1000 comportant jusqu'à trois chiffres après la virgule. Utilisez un point décimal ASCII. Limite : 32 octets UTF-8.",
      "Une fonte par ligne. Saisissez une graisse ou deux bornes inclusives séparées par une espace ou une tabulation. Les bornes acceptent normal et bold, et l'ordre inversé est normalisé. Limite : 64 lignes et 2 048 octets UTF-8."
    ],
    "exampleInput": "Requested weight\n450\n\nAvailable face weights\n449\n475.25 500\n501",
    "exampleResult": "475.25 l'emporte à la ligne 2 car la recherche à partir de 450 monte d'abord jusqu'à 500, même si 449 est numériquement plus proche.",
    "limitations": [
      "Le résultat couvre uniquement la correspondance de graisse. Le chargement des polices, la couverture des glyphes, la synthèse et d'autres étapes de correspondance du navigateur peuvent influencer le rendu final.",
      "Les entrées et les résultats restent dans cet onglet. Quitter ou recharger l'outil les efface."
    ]
  },
  "pg-text-array": {
    "introduction": "Convertissez localement des valeurs text[] PostgreSQL et des tableaux JSON tout en préservant les valeurs null, les chaînes vides, les guillemets et les barres obliques inverses.",
    "steps": [
      "Sélectionnez le format d'entrée. Jusqu'à 2 048 caractères, la mise à jour est immédiate ; au-delà, elle utilise une application automatique après 800 ms ou manuelle. Changer de mode efface l'entrée.",
      "Copiez ou téléchargez explicitement l'une ou l'autre des sorties complètes. Les valeurs d'apparence numérique restent des chaînes. Les guillemets et les espaces sont normalisés ; l'écriture d'origine n'est pas conservée. Une entrée PostgreSQL contenant CR/CRLF utilise un aperçu en lecture seule ; remplacez le texte ou importez un nouveau fichier pour modifier. Annuler arrête le traitement en attente ; le calcul synchrone borné ne peut pas être interrompu une fois démarré."
    ],
    "exampleInput": "{\"a,b\",NULL,\"NULL\",\"\",\"a\\\"b\",\"c\\\\d\",\"日本語\"}",
    "exampleResult": "Les sept éléments incluent une valeur null, la chaîne littérale NULL, une chaîne vide, une virgule incluse, un guillemet, une barre oblique inverse et du texte japonais. JSON préserve les chaînes sans conversion numérique ; le texte canonique de tableau met chaque chaîne entre guillemets.",
    "limitations": [
      "Uniquement des valeurs text[] vides ou unidimensionnelles délimitées par des virgules, en supposant array_nulls=on. Aucune connexion à une base de données ni inférence de type. Les préfixes de dimension, les tableaux imbriqués, les autres types d'éléments, les délimiteurs de chaîne SQL, les conversions de type (casts) et les expressions ARRAY ne sont pas pris en charge. La sortie est du texte de paramètre de tableau, et non un littéral de chaîne échappé pour SQL.",
      "NULL sans guillemets ni échappement équivaut à null, sans tenir compte de la casse ; NULL entre guillemets ou échappé est une chaîne. La barre oblique inverse protège littéralement le caractère suivant, donc \\n signifie n. Les espaces ASCII en bordure hors guillemets sont ignorés ; les espaces entre guillemets ou échappés sont préservés. JSON n'accepte que les chaînes et null. L'encodage place chaque chaîne entre guillemets.",
      "Un tableau PostgreSQL vide possède zéro dimension. Il correspond à un tableau JSON vide, et non à un tableau null.",
      "Entrée UTF-8 brute : 8 KiB ; 256 éléments ; 32 KiB par sortie complète. NUL et les substituts UTF-16 non appariés sont rejetés. Le tableau prévisualise 32 éléments ; les conversions ne sont jamais tronquées ni partiellement acceptées. 1 KiB = 1 024 octets.",
      "L'entrée et les résultats restent en mémoire et sont effacés lors d'un changement de mode, d'outil, de langue ou d'un rechargement. Les fichiers UTF-8 sélectionnés ou déposés sont lus localement ; leur BOM est préservé et rejeté en dehors d'une valeur. Les entrées et résultats ne sont ni envoyés, ni journalisés, ni placés dans les URL, ni conservés."
    ]
  },
  "dns-txt": {
    "introduction": "Découpez du texte UTF-8 en fragments DNS TXT de 255 octets, ou restaurez du texte joint à partir de données RDATA entre guillemets sans requête DNS.",
    "steps": [
      "Choisissez découper ou restaurer, puis saisissez du texte ou des RDATA TXT entre guillemets. Jusqu'à 2048 caractères, l'application est immédiate ; une entrée plus volumineuse utilise l'application automatique après 800 ms ou le bouton Appliquer manuel.",
      "Copiez ou téléchargez explicitement l'une ou l'autre des sorties complètes. Les limites de fragments sont préservées lors de la restauration. Le calcul synchrone borné ne peut pas être interrompu une fois démarré."
    ],
    "exampleInput": "verification=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxあ",
    "exampleResult": "L'exemple comporte 257 octets de données répartis en fragments de 255 et 2 octets. Le RDATA fait 259 octets avec deux octets de longueur. Le caractère UTF-8 final chevauche les deux fragments et est restauré à l'identique.",
    "limitations": [
      "Un seul RDATA TXT uniquement ; sans propriétaire, TTL, classe, mot-clé TXT, commentaires ni requêtes DNS. La jonction n'ajoute pas d'espaces. Cela ne valide pas SPF/DKIM ni une sémantique applicative TXT quelconque ; les formulaires des fournisseurs peuvent attendre un autre type de guillemets.",
      "Restaurez les chaînes ASCII entre guillemets séparées par des espaces ou tabulations. Les fragments multilignes nécessitent une paire externe de parenthèses. Utilisez \\DDD (trois chiffres décimaux, 000–255) pour les octets ; \\n signifie n. Les octets sont d'abord joints, puis décodés en UTF-8 strict, en préservant le BOM.",
      "Limites de l'outil : texte 8 KiB UTF-8 ; RDATA brut 64 KiB ; 64 fragments ; 255 octets de données par fragment ; données jointes 8 KiB. 1 KiB = 1024 octets. Le TXT binaire non UTF-8 est rejeté. Aucune troncature ni résultat partiel. La taille en octets du RDATA exclut les en-têtes RR et les paquets DNS.",
      "Les entrées et les résultats restent en mémoire et sont effacés lors du changement d'outil ou de langue, ou lors du rechargement. Les fichiers UTF-8 déposés explicitement sont lus localement. Aucune entrée ni aucun résultat n'est envoyé, enregistré dans les URL ou conservé ; l'exportation est explicite."
    ]
  },
  "pg-identifier": {
    "introduction": "Comparez les noms issus d'un plan de migration pour les tables, index ou contraintes. Une différence vers la fin d'un nom long peut disparaître lorsque PostgreSQL le tronque.",
    "steps": [
      "Saisissez un nom par ligne. Les résultats se mettent à jour au fil de la frappe.",
      "Saisissez les noms déjà décodés. Les guillemets, les points et les espaces sont pris littéralement. L'Unicode est conservé tel que saisi.",
      "Commencez par une lettre ASCII ou un tiret bas (underscore). Poursuivez avec des lettres ASCII, chiffres, tirets bas ou signes dollar. A–Z devient a–z. Cette comparaison ne vérifie pas les mots-clés SQL."
    ],
    "exampleInput": "customer_activity_daily_summary_by_region_for_partner_exports_東\ncustomer_activity_daily_summary_by_region_for_partner_exports_西\nOrders\norders",
    "exampleResult": "En mode preserve, les deux noms longs sont tronqués avant le dernier caractère multioctet et partagent un même aperçu. Les noms Orders et orders ne correspondent qu'en mode ASCII fold.",
    "limitations": [
      "Utilise la limite standard de 63 octets pour les serveurs UTF-8. Des aperçus identiques signalent une collision de noms possible dans le même espace de noms. L'outil ne vérifie ni la syntaxe SQL ni les objets de la base de données.",
      "Jusqu'à 8 192 octets UTF-8, 64 lignes et 512 octets par nom. LF et CRLF sont pris en charge. Les lignes vides sont ignorées.",
      "Les noms sont affichés entre guillemets afin que les espaces en bordure soient visibles. Les caractères de contrôle et de formatage sont affichés sous forme de séquences d'échappement.",
      "Les noms et les résultats restent dans la mémoire du navigateur. Quitter la page ou la recharger les efface."
    ]
  },
  "mcp-tools-list": {
    "introduction": "Les résultats sont traités dans cet onglet. L'outil ne se connecte pas aux serveurs, n'appelle pas d'outils, ne récupère pas de références ni d'icônes, et ne stocke pas d'enregistrements.",
    "steps": [
      "Collez un résultat tools/list dans l'Enregistrement A. Collez un second résultat dans l'Enregistrement B pour comparer.",
      "Vérifiez la présence d'un marqueur de pagination dans chaque enregistrement avant d'interpréter la comparaison."
    ],
    "exampleInput": "{\n  \"jsonrpc\": \"2.0\",\n  \"id\": \"example-list\",\n  \"result\": {\n    \"tools\": [\n      {\n        \"name\": \"find_planet\",\n        \"inputSchema\": {\n          \"type\": \"object\",\n          \"required\": [\n            \"query\"\n          ]\n        }\n      },\n      {\n        \"name\": \"list_moons\",\n        \"inputSchema\": {\n          \"type\": \"object\"\n        }\n      }\n    ],\n    \"nextCursor\": \"example-next-page\"\n  }\n}",
    "exampleResult": "Cet enregistrement contient deux outils. find_planet requiert explicitement query, et le curseur de pagination indique que d'autres résultats peuvent suivre.",
    "limitations": [
      "La comparaison utilise des noms exacts sensibles à la casse et uniquement les entrées explicites inputSchema.required de premier niveau. Les autres règles de schéma et la compatibilité sortent de son champ d'application.",
      "Une capture peut être partielle ou dépendre des autorisations. La pagination peut également affecter les noms qui apparaissent. Un nom absent d'un enregistrement est considéré comme non observé dans cet enregistrement.",
      "Chaque enregistrement prend en charge jusqu'à 16 KiB en UTF-8, 64 outils, 64 noms requis par outil, une profondeur JSON de 32 et 4 096 valeurs."
    ]
  },
  "pg-bind": {
    "introduction": "Identifiez les paramètres positionnels manquants, inutilisés et répétés dans une requête PostgreSQL.",
    "steps": [
      "Collez une instruction PostgreSQL contenant des références positionnelles telles que $1.",
      "Saisissez le nombre d'arguments transmis au pilote (0–128). Les arguments de type tableau comptent pour un seul emplacement chacun."
    ],
    "exampleInput": "SELECT $3::text[], '$9', $1, $3, $5 /* $8 */",
    "exampleResult": "Avec 4 arguments, $3 apparaît deux fois, $5 est manquant, et $2 et $4 sont inutilisés.",
    "limitations": [
      "Analyse lexicale uniquement pour les paramètres PostgreSQL $n, avec standard_conforming_strings activé. Les commentaires et les chaînes entre guillemets sont ignorés. La syntaxe SQL, les types, les paramètres nommés et les liaisons ? sortent du champ d'application.",
      "Limites : 8 192 octets UTF-8, positions 1–128, 256 références.",
      "Le code SQL reste dans cet onglet. Seuls les nombres d'arguments et les numéros de référence sont utilisés dans le rapport."
    ]
  },
  "lsp-position": {
    "introduction": "Un serveur de langage et un éditeur peuvent compter le même emoji comme quatre octets UTF-8, deux unités UTF-16 ou une unité UTF-32.",
    "steps": [
      "Collez le document tel qu'il est vu par l'éditeur. Saisissez la ligne et le caractère issus d'un diagnostic LSP.",
      "La ligne et le caractère commencent tous deux à 0. Sélectionnez l'encodage de position utilisé par le serveur de langage. La valeur par défaut est UTF-16."
    ],
    "exampleInput": "start\nA😀界z",
    "exampleResult": "À la ligne 1, le décalage UTF-16 3 se trouve juste avant 界. Son décalage UTF-8 est 5 et son décalage UTF-32 est 2.",
    "limitations": [
      "Jusqu'à 16 Kio d'UTF-8. Importez un fichier pour préserver les fins de ligne d'origine et le BOM.",
      "Les décalages comptent les unités de code. Les tabulations et les marques combinantes ne suivent pas la largeur d'affichage à l'écran. Un BOM initial est compté s'il est présent.",
      "La conversion s'exécute dans cet onglet sans contacter de serveur de langage ni enregistrer votre texte."
    ]
  },
  "git-mailmap": {
    "introduction": "Prévisualisez les alias d'auteurs avant de fusionner les statistiques des contributeurs. Testez les adresses partagées comportant plusieurs noms.",
    "steps": [
      "Collez ou ouvrez un fichier .mailmap. Une correspondance sur le nom et l'e-mail est prioritaire sur l'e-mail seul.",
      "Saisissez un auteur par ligne, par exemple la sortie de git log --format='%an <%ae>'.",
      "Comparez les auteurs d'origine et les auteurs résultants. La copie inclut tous les résultats dans l'ordre de l'entrée."
    ],
    "exampleInput": ".mailmap rules\nMira Chen <mira@example.test> <team@example.test>\nRen Ito <ren@example.test> R. Ito <team@example.test>\n\nCommit authors\nR. ITO <TEAM@example.test>\nM. Chen <team@example.test>\nAlex <alex@example.test>",
    "exampleResult": "La règle 2 associe R. ITO à Ren Ito. La règle 1 associe M. Chen à Mira Chen. Alex reste inchangé.",
    "limitations": [
      "Seules les règles fournies s'appliquent. Le traitement reste dans cet onglet et ne modifie pas l'historique Git.",
      "Chaque entrée accepte jusqu'à 16 Kio d'UTF-8 et 100 entrées. Chaque ligne peut contenir jusqu'à 512 octets.",
      "Utilise les quatre formes documentées par Git et ignore la casse ASCII. Utilisez LF ou CRLF sans BOM. Commencez les lignes de commentaire par # en colonne 1. Les lignes non prises en charge arrêtent la prévisualisation."
    ]
  },
  "webvtt": {
    "introduction": "Chaque réplique (cue) définit le moment où un sous-titre apparaît et disparaît. Deux locuteurs peuvent avoir des répliques actives simultanément.",
    "steps": [
      "Collez le texte commençant par WEBVTT ou importez un fichier .vtt local. Séparez les répliques par des lignes vides.",
      "Corrigez la première erreur à la ligne indiquée. Les temps de début peuvent être égaux, et chaque fin doit être postérieure à son début."
    ],
    "exampleInput": "WEBVTT\n\n00:01.000 --> 00:03.000\nReady?\n\n00:02.500 --> 00:04.000\nReady!\n\n00:04.000 --> 00:05.000\nGo!\n",
    "exampleResult": "Les lignes 3 et 6 se chevauchent pendant 500 ms. La ligne 9 commence exactement lorsque la deuxième réplique se termine, elles ne se chevauchent donc pas.",
    "limitations": [
      "Vérifie uniquement la synchronisation des sous-titres. Le texte des répliques, les paramètres et les règles de chapitre sortent du cadre de cette vérification.",
      "Cet onglet vérifie les temps en mémoire sans envoyer de données ni effectuer le rendu du balisage des sous-titres.",
      "UTF-8 jusqu'à 32 Kio et 200 répliques. Utilisez mm:ss.sss ou hh:mm:ss.sss avec 2 à 6 chiffres pour les heures."
    ]
  },
  "pg-sequence": {
    "introduction": "Le rapport indique quelles séquences s'arrêtent à leur limite configurée et lesquelles redémarrent à la borne opposée.",
    "steps": [
      "Exécutez la requête d'exportation dans votre client PostgreSQL. Ajustez le filtre de schéma si nécessaire et collez uniquement le CSV, en-tête inclus.",
      "Les séquences ayant le moins de valeurs restantes avant la limite apparaissent en premier. Celles dont la marge est inconnue apparaissent en dernier."
    ],
    "exampleInput": "schemaname,sequencename,min_value,max_value,increment_by,cycle,last_value\npublic,orders_id_seq,1,9223372036854775807,2,f,9223372036854775802\npublic,descending_seq,-10,10,-3,t,-8\npublic,unseen_seq,1,2147483647,1,f,",
    "exampleResult": "La séquence croissante peut allouer encore deux valeurs avant de s'arrêter. La séquence décroissante reboucle à 10 lors de sa prochaine allocation. Un champ last_value vide laisse la marge inconnue.",
    "limitations": [
      "Les comptages commencent après la valeur last_value enregistrée. Celle-ci peut être en avance sur les valeurs émises lorsque la mise en cache est activée, et l'état réel peut évoluer après l'exportation.",
      "Le calcul utilise uniquement le CSV présent dans cet onglet et n'envoie aucune donnée. Une valeur last_value indisponible peut refléter des permissions insuffisantes, une séquence inutilisée ou une séquence unlogged sur un serveur réplica (standby).",
      "Jusqu'à 16 KiB d'UTF-8 et 100 enregistrements de séquences. Utilisez des entiers décimaux signés sur 64 bits et t ou f pour cycle. Conservez l'en-tête dans l'ordre indiqué."
    ]
  },
  "pg-lsn": {
    "introduction": "Comparez des positions WAL enregistrées avec des distances exactes signées en octets et des décalages de segment, sans connexion à PostgreSQL.",
    "steps": [
      "Saisissez deux LSN issus du même cluster et du même historique WAL. Toutes les modifications s'appliquent immédiatement ; B moins A détermine le signe.",
      "Copiez ou téléchargez explicitement le rapport JSON complet et exact. Les deux positions et la taille sélectionnée sont incluses."
    ],
    "exampleInput": "A: 0/FF000000\nB: 1/01000000\n16 MiB",
    "exampleResult": "A = 0/FF000000, B = 1/01000000 : B − A vaut 33 554 432 octets (32 MiB). Avec des segments de 16 MiB, A est le segment 255 et B est le 257, tous deux au décalage 0.",
    "limitations": [
      "Comparaison arithmétique uniquement. Vérifiez vous-même que le cluster et l'historique WAL sont communs : les LSN ne contiennent pas de timeline. La distance correspond à des octets WAL, et non à un décalage temporel, des modifications de lignes ou l'état de la réplication.",
      "Les numéros de segment correspondent à floor(position en octets / taille sélectionnée). À une limite, le segment suivant a un décalage de 0. Ce n'est pas la convention du fichier précédent de pg_walfile_name ; aucun nom de fichier ni nombre de fichiers conservés n'est déduit.",
      "0/0 est la sentinelle de pointeur d'enregistrement invalide de PostgreSQL. Sa valeur arithmétique est zéro ; il n'identifie aucun enregistrement WAL réel.",
      "Chaque entrée brute : 64 octets UTF-8 ; 1 à 8 chiffres hexadécimaux de chaque côté de /. Espaces/tabulations ASCII externes uniquement. Taille de segment : puissances de deux de 1 à 1024 MiB ; 16 par défaut. 1 MiB = 1 048 576 octets. Positions exactes non signées sur 64 bits ; les valeurs en octets sont exportées sous forme de chaînes JSON.",
      "Les entrées et les résultats restent en mémoire et sont effacés lors de la navigation, du changement de langue ou du rechargement. Aucune base de données ni ressource distante n'est contactée. Les fichiers UTF-8 explicitement déposés dans un champ sont lus localement. L'exportation n'a lieu que sur demande."
    ]
  },
  "forwarded": {
    "introduction": "Lisez dans l'ordre les éléments Forwarded enregistrés, les paramètres for/by/host/proto et les extensions opaques, sans contacter aucun hôte.",
    "steps": [
      "Collez une valeur de champ sans le nom de l'en-tête. Mettez entre guillemets les valeurs contenant des deux-points ou des crochets. Les petites modifications s'appliquent immédiatement.",
      "Comparez les paramètres enregistrés de chaque élément ; copiez ou téléchargez le JSON complet uniquement si nécessaire."
    ],
    "exampleInput": "for=192.0.2.1;proto=https;host=\"example.test:8443\", for=\"[2001:db8::1]:4711\";by=_edge;note=\"synthetic, recorded\"",
    "exampleResult": "Deux éléments enregistrés : le premier inclut for, proto et host ; le second contient une valeur IPv6/port entre guillemets, by et une note opaque. Aucune confiance ni validation d'adresse n'est impliquée.",
    "limitations": [
      "Structure ASCII enregistrée uniquement. Chaque valeur est opaque : la validité et l'authenticité des nœuds, adresses, hôtes et schémas ne sont pas vérifiées. Cela n'identifie pas le client réel, les proxys de confiance, le routage ni TLS. Les en-têtes X-Forwarded-* sont hors périmètre.",
      "Les positions suivent l'ordre d'origine des virgules ; les espaces vides signalent des éléments vides. Les paramètres manquants ne sont pas déduits. Il ne s'agit pas d'un décompte de sauts réseau réels.",
      "UTF-8 brut ≤ 8 KiB ; 32 éléments non vides / 64 positions séparées par des virgules ; 16 paramètres uniques / 32 positions séparées par des points-virgules par élément, positions vides incluses. Au-delà de 2 048 caractères : délai de 800 ms ou application manuelle, avec annulation en attente. L'analyse synchrone bornée ne peut pas être interrompue en cours d'appel. Les erreurs effacent tout le rapport.",
      "Les entrées et les rapports restent en mémoire et sont effacés lors de la navigation, du changement de langue ou du rechargement. Le JSON peut contenir des adresses enregistrées et des valeurs opaques ; seuls une copie ou un téléchargement explicite l'exportent. L'entrée n'est jamais placée dans les URL, le stockage, les journaux ou les requêtes."
    ]
  },
  "hsts": {
    "introduction": "Inspectez une valeur Strict-Transport-Security enregistrée : durée de vie exacte, indicateur de sous-domaine, doublons et extensions opaques, sans requêtes.",
    "steps": [
      "Collez une valeur de champ sans le nom de l'en-tête. Les petites modifications s'appliquent immédiatement ; les modifications plus longues utilisent les contrôles différés ou manuels.",
      "Comparez le nombre exact de secondes, l'opération déclarée et les directives ordonnées. Copiez ou téléchargez le JSON complet uniquement si nécessaire."
    ],
    "exampleInput": "max-age=31536000; includeSubDomains; preload",
    "exampleResult": "31 536 000 secondes = 365 jours exacts ; includeSubDomains affirmé ; marqueur preload présent, sans garantie d'inscription sur la liste.",
    "limitations": [
      "Syntaxe enregistrée uniquement, un sous-ensemble ASCII de RFC 6797. Une politique effective nécessite une réception sécurisée et dépend de l'état et des limites du navigateur, des ancêtres et de l'état preload. Aucune vérification d'hôte, de certificat, de sécurité en direct ou de conformité du navigateur.",
      "max-age=0 supprime uniquement la politique dynamique de cet hôte émetteur, y compris son indicateur de sous-domaine. Cela ne supprime pas les politiques indépendantes des sous-domaines, la couverture des ancêtres ni l'état preload.",
      "preload est une extension, pas une preuve d'inscription sur la liste ou d'éligibilité. Une directive preload avec valeur reste opaque et n'est pas comptée comme ce marqueur. Aucune soumission ni consultation de liste n'a lieu.",
      "Entrée UTF-8 brute : 4 KiB ; 32 directives uniques ; 64 emplacements séparés par des points-virgules, vides inclus ; max-age jusqu'à 40 chiffres. Au-delà de 2 048 caractères : délai de 800 ms ou application manuelle, avec annulation. Une entrée non prise en charge ou invalide efface tout le rapport.",
      "L'entrée et le rapport restent en mémoire et sont effacés lors de la navigation, du changement de langue ou du rechargement. Seule une copie ou un téléchargement explicite exporte le JSON, y compris les valeurs opaques. Aucune entrée dans les URL, le stockage, les journaux ou les requêtes."
    ]
  },
  "trace-context": {
    "introduction": "Inspectez les identifiants traceparent enregistrés, le bit sampled et les entrées fournisseur tracestate ordonnées sans envoyer de requêtes.",
    "steps": [
      "Collez uniquement les valeurs, sans les noms d'en-tête. Les modifications bornées s'appliquent immédiatement ; tracestate est facultatif.",
      "Comparez les identifiants exacts, les bits d'indicateurs et l'ordre des entrées. Copiez ou téléchargez le rapport JSON complet uniquement si nécessaire."
    ],
    "exampleInput": "traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\ntracestate: rojo=00f067aa0ba902b7,congo=t61rcWkgMzE",
    "exampleResult": "Version 00, bit sampled activé, deux entrées opaques ordonnées : rojo puis congo. Les identifiants conservent leurs zéros initiaux.",
    "limitations": [
      "Syntaxe enregistrée uniquement, W3C Trace Context Level 1 version 00. Aucune recherche de trace, télémétrie, génération d'ID ni propagation. Le bit sampled est une recommandation de l'appelant, pas une preuve qu'une trace a été collectée. Les valeurs fournisseur sont opaques.",
      "Identifiants hexadécimaux en minuscules non nuls et longueur exacte de la version 00 requis. Les versions futures ne sont pas prises en charge. Les clés simples commencent par une lettre minuscule ; les clés multi-locataires utilisent tenant@system. Les espaces/tabulations englobants sont ignorés ; les espaces après le signe égal appartiennent à la valeur. Aucun signe égal, virgule ni tabulation interne dans les valeurs. Les membres vides sont autorisés ; les clés dupliquées sont rejetées.",
      "Limites UTF-8 brutes : traceparent 128 octets ; tracestate 512 octets (plafond applicatif), 32 emplacements séparés par des virgules, vides inclus ; clés/valeurs jusqu'à 256 caractères ASCII. Traitement immédiat ; tout échec efface tout le rapport.",
      "Les entrées et les rapports restent en mémoire et sont effacés lors de la navigation, du changement de langue ou du rechargement. Seule une copie ou un téléchargement explicite exporte le JSON, y compris les valeurs fournisseur. Aucune entrée dans les URL, le stockage, les journaux ou les requêtes."
    ]
  },
  "image-reference": {
    "introduction": "Découpez une référence d'image Docker nommée en registre, dépôt, tag et condensat, avec valeurs par défaut explicites et priorité du condensat.",
    "steps": [
      "Collez une référence d'image nommée. Les modifications dans la limite de 1 KiB s'appliquent immédiatement.",
      "Comparez la référence conservée et la sélection d'extraction, inspectez les valeurs par défaut appliquées, puis copiez ou téléchargez explicitement le JSON si nécessaire."
    ],
    "exampleInput": "registry.example:5000/team/app:stable@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
    "exampleResult": "registry.example:5000 / team/app ; stable est conservé, tandis que le condensat SHA-256 fourni détermine la sélection. Aucune valeur par défaut appliquée.",
    "limitations": [
      "Inspection syntaxique uniquement. Aucune consultation de registre, ni vérification de contenu, de plateforme, de signature ou de sécurité. Le texte du port est conservé sans vérifier sa plage numérique ni son accessibilité.",
      "Prend en charge les références Docker nommées et les condensats hexadécimaux sha256/sha512 en minuscules. Les autres algorithmes, identifiants/condensats bruts, URL et commandes ne sont pas pris en charge. Les chemins de dépôt sont en minuscules ; l'orthographe des tags et du registre est conservée. Les adresses IPv6 entre crochets doivent avoir des groupes valides ; les zones et suffixes IPv4 en notation décimale pointée ne sont pas pris en charge.",
      "UTF-8 1 KiB avant suppression des espaces/tabulations ASCII externes ; chemin de dépôt normalisé de 255 caractères (hors registre), tag 128. Traitement immédiat ; les échecs effacent tout le rapport.",
      "Les entrées et les rapports restent en mémoire et sont effacés lors de la navigation, du changement de langue ou du rechargement. Seules les actions explicites copient ou téléchargent le JSON. Aucune entrée dans les URL, le stockage, les journaux ou les requêtes."
    ]
  },
  "etag": {
    "introduction": "Comparez des ETags enregistrés et modélisez If-Match / If-None-Match sans envoyer de requête.",
    "steps": [
      "Saisissez les valeurs de champ, choisissez l'état de la représentation et la méthode, puis activez les conditions à inspecter.",
      "Les champs vides cochés sont des listes vides présentes. Les champs décochés sont absents ; les valeurs conservées ne sont pas utilisées.",
      "Lisez séparément les comparaisons fortes/faibles et les résultats des conditions. If-Match s'exécute en premier ; une garde échouée ou non évaluée ignore If-None-Match."
    ],
    "exampleInput": "{\n  \"current\": \"\\\"revision-2\\\"\",\n  \"exists\": true,\n  \"method\": \"GET\",\n  \"ifMatch\": \"\\\"revision-2\\\"\",\n  \"ifNoneMatch\": \"W/\\\"revision-2\\\", \\\"revision-1\\\"\"\n}",
    "exampleResult": "If-Match fort réussit pour revision-2. If-None-Match faible correspond à la même révision, donnant 304 dans le modèle GET ; passer à PUT donne 412. Ces balises synthétiques ne décrivent pas un serveur réel.",
    "limitations": [
      "Modèle de balises d'entité de serveur d'origine pour GET, HEAD, POST, PUT, PATCH et DELETE. Les vérifications normales de requête sont supposées réussies. Les dates, If-Range, les caches, la négociation et l'autorisation ne sont pas évalués. Les valeurs 304/412 modélisées ne prédisent pas la réponse d'un serveur ; Continue ne signifie pas HTTP 200.",
      "Total des valeurs actives de 8 KiB UTF-8 ; 64 balises et 64 membres vides ignorés par condition ; 512 octets UTF-8 par balise. Au-delà de 2 048 caractères : délai de 800 ms ou application manuelle. La comparaison bornée est synchrone ; Annuler arrête le travail en attente. Une entrée active invalide ne renvoie aucun rapport partiel.",
      "Les entrées et résultats restent en mémoire et sont effacés lors de la navigation ou du rechargement. La copie ou le téléchargement JSON explicite inclut les valeurs de balises actives et omet les valeurs inactives. L'entrée n'est ni envoyée, ni stockée, ni ajoutée à l'URL.",
      "Les valeurs de balises sont affichées sous forme de chaînes JSON ; les octets non imprimables U+0080–009F sont échappés. Aucun décodage ni normalisation : les barres obliques inverses sont littérales et les virgules entre guillemets restent à l'intérieur de la balise."
    ]
  },
  "retry-after": {
    "introduction": "Inspectez un délai de nouvelle tentative enregistré ou une date IMF-fixdate par rapport à une heure explicite de réception de réponse, avec durées exactes et cibles UTC.",
    "steps": [
      "Collez une valeur ou ligne d'en-tête Retry-After et l'heure de réception de la réponse en UTC. Les petites modifications s'appliquent immédiatement.",
      "Comparez les millisecondes exactes et les secondes arrondies au supérieur ; copiez ou téléchargez le rapport JSON si nécessaire."
    ],
    "exampleInput": "Retry-After: Tue, 03 Nov 2026 00:02:00 GMT\nResponse receipt time (UTC): 2026-11-03T00:00:00.250Z",
    "exampleResult": "De 00:00:00.250Z à 00:02:00Z : il reste 119750 millisecondes ; l'attente minimale en secondes entières est de 120 secondes.",
    "limitations": [
      "Arithmétique enregistrée uniquement. Utilisez l'heure de réception de la réponse, pas l'en-tête Date du serveur. La dérive d'horloge, le temps de transit, la politique de nouvelle tentative, la gigue, la gestion des statuts et l'autorisation de réessayer ne sont pas évalués. Aucune requête, minuterie ni nouvelle tentative n'est lancée.",
      "Prend en charge les secondes décimales non négatives et le format strict d'émetteur IMF-fixdate (noms anglais, GMT, jour de la semaine exact, années 1900–9999). Les dates HTTP obsolètes et les secondes intercalaires sont explicitement non prises en charge. Référence : YYYY-MM-DDTHH:mm:ss[.SSS]Z, 1 à 3 chiffres fractionnaires, années 0001–9999. Aucune heure locale ni horloge actuelle implicite.",
      "Champ : 8 KiB UTF-8 ; délai : 40 chiffres ; référence : 64 octets. Seuls les espaces/tabulations ASCII externes sont autorisés dans le champ. Les champs répétés/repliés et les listes sont rejetés. Au-delà de 2 048 caractères cumulés : délai de 800 ms ou application manuelle avec annulation. Les erreurs suppriment toute sortie.",
      "Les entrées et les résultats restent en mémoire et sont effacés lors de la navigation, du changement de langue ou du rechargement. La copie ou le téléchargement JSON est explicite. Aucune entrée n'est placée dans les URL, le stockage, les journaux ou les requêtes."
    ]
  },
  "jwk": {
    "introduction": "Comparez des clés publiques enregistrées, leurs métadonnées, les ID dupliqués et les empreintes SHA-256 sans récupérer d'URL JWKS.",
    "steps": [
      "Collez une JWK ou un JWKS public, ou importez un fichier JSON local. Comparez les identifiants de clé, les vérifications de famille et les empreintes.",
      "Comparez les identifiants SHA-256 complets et les membres publics canoniques. Une correspondance de famille vérifie uniquement la table d'algorithmes documentée ; elle ne valide pas la clé et ne prouve aucune signature. L'export JSON inclut les métadonnées prises en charge et les membres publics."
    ],
    "exampleInput": "{\n  \"keys\": [\n    {\n      \"kty\": \"OKP\",\n      \"crv\": \"Ed25519\",\n      \"x\": \"11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo\",\n      \"kid\": \"rotation-a\",\n      \"alg\": \"EdDSA\",\n      \"use\": \"sig\",\n      \"key_ops\": [\n        \"verify\"\n      ]\n    },\n    {\n      \"kty\": \"OKP\",\n      \"crv\": \"Ed25519\",\n      \"x\": \"11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo\",\n      \"kid\": \"rotation-b\",\n      \"alg\": \"RS256\"\n    }\n  ]\n}",
    "exampleResult": "Les deux identifiants de rotation synthétiques renvoient à la même clé publique d'exemple RFC 8037, avec l'empreinte kPrK_qmxVWaYVA9wwBF6Iuo3vVzz7TxHCTwXBygrS4k. La seconde clé déclare RS256, ce qui ne correspond pas à sa famille OKP. Il s'agit d'un vecteur de test public, pas d'une identité de confiance.",
    "limitations": [
      "Inspection structurelle uniquement. RSA, EC (P-256/384/521) et OKP (Ed25519/Ed448/X25519/X448). Aucune validation mathématique de clé, décision de confiance, vérification de certificat ou de signature, conversion de format ni récupération d'URL. Les clés privées et symétriques rejettent l'ensemble du document.",
      "64 KiB UTF-8 · 32 clés · module RSA ≤ 1 024 octets, exposant ≤ 8 octets · métadonnées ≤ 256 caractères · 8 opérations de clé. Le JSON strict rejette les membres dupliqués et la perte de précision (profondeur 64 / 50 000 nœuds). Au-delà de 2 048 caractères : délai de 800 ms ou application manuelle. SHA-256 dispose d'un délai limite unique de 5 s. Annuler ignore les hachages tardifs ; le calcul natif du condensat lui-même continue. Les erreurs ne renvoient aucun rapport partiel.",
      "L'entrée et les résultats restent en mémoire et sont effacés lors de la navigation ou du rechargement. Les métadonnées prises en charge restent visibles ; ne collez pas de secrets dans kid ou d'autres métadonnées. Les extensions, valeurs de certificat et URL sont omises des résultats et ne sont jamais récupérées. Copier/télécharger nécessite une action explicite."
    ]
  },
  "idn": {
    "introduction": "Comparez les libellés de domaine Unicode et ASCII normalisés par le navigateur, les points de code et les avertissements limités de mélange d'écritures, sans requête DNS.",
    "steps": [
      "Saisissez un domaine ou chargez l'exemple. Sans URL, port, chemin, espace périphérique ni adresse IP. Les modifications courtes s'appliquent immédiatement.",
      "Comparez chaque libellé et ses points de code. Copiez ou téléchargez le JSON uniquement si nécessaire ; le rapport contient le domaine soumis."
    ],
    "exampleInput": "bücher。example",
    "exampleResult": "bücher。example correspond à xn--bcher-kva.example et à la forme normalisée bücher.example. Le caractère ü est U+00FC (Latin). Cela n'établit ni la sécurité ni l'enregistrement du domaine.",
    "limitations": [
      "Aucun verdict de sécurité : même sans avertissement, un domaine peut être trompeur. Rien n'est résolu, ouvert ni vérifié pour la propriété, la disponibilité, le TLS ou la réputation.",
      "Utilise le mappage d'hôte WHATWG URL / UTS #46 de ce navigateur, et non la validation stricte IDNA2008 ou d'enregistrement. La prise en charge des émojis et les données Unicode peuvent varier selon le navigateur. Uniquement des libellés de nom d'hôte ASCII LDH après mappage ; un point racine final éventuel est conservé.",
      "Inventaire d'écritures limité, pas un détecteur complet de caractères confusables ni une analyse Script_Extensions. Common et Inherited sont exclus du mélange ; les combinaisons japonaises Han/Hiragana/Katakana sont autorisées. Les autres écritures sont explicitement non classées.",
      "Entrée : 2 KiB UTF-8. Libellés ASCII : 63 octets ; domaine : 253 octets hors point racine final ; 127 libellés. Au-delà de 128 caractères en entrée, l'application est différée de 800 ms ou manuelle. Annuler interrompt l'attente ; les erreurs suppriment l'ensemble du rapport.",
      "Les entrées et résultats restent en mémoire et sont effacés lors de la navigation ou du rechargement. L'export JSON explicite inclut le domaine soumis. Aucun domaine n'est mis en lien, récupéré, stocké, journalisé ni placé dans l'URL de la page."
    ]
  },
  "http-range": {
    "introduction": "Résolvez les positions d'octets Range enregistrées par rapport à une taille connue ; comparez les décomptes exacts, les suffixes, les membres hors limites et la couverture unique.",
    "steps": [
      "Collez une valeur Range ou une ligne Range: ainsi que la longueur en octets de la représentation sélectionnée. Les petites modifications s'appliquent immédiatement.",
      "Comparez les totaux d'octets des membres et la couverture unique, puis inspectez chaque membre. Copiez ou téléchargez le rapport JSON uniquement si nécessaire."
    ],
    "exampleInput": "Range: bytes=0-99, 900-, -50, 2000-\nRepresentation length (bytes): 1000",
    "exampleResult": "Pour une longueur de 1000 : 0–99, 900–999 et 950–999 sont résolus ; 2000- est insatisfaisable. Total des membres : 250 octets, couverture unique : 200 octets.",
    "limitations": [
      "Arithmétique uniquement : ne prédit ni le statut ni la prise en charge par le serveur. Les serveurs peuvent ignorer, rejeter ou combiner des plages. Utilisez la taille de la représentation encodée lorsque Content-Encoding s'applique ; aucune URL ni aucun fichier n'est récupéré.",
      "Uniquement les plages bytes= fermées, ouvertes et par suffixe. Les espaces/tabulations ASCII autour des membres sont autorisés ; les membres vides, champs repliés/répétés, autres unités et plages inversées sont rejetés. Aucune récupération d'erreur côté destinataire, ni If-Range, préconditions ou cadrage multipart.",
      "Les décalages commencent à zéro et sont inclusifs. Les valeurs Content-Range par membre ci-dessous sont des références arithmétiques, pas une réponse complète ni un en-tête unique suggéré pour une réponse multipart.",
      "Range : 8 KiB UTF-8 / 32 membres. Chaque nombre : 40 chiffres décimaux. Longueur : 56 octets bruts / 40 chiffres, zéro autorisé. Au-delà de 2 048 caractères combinés, l'application est différée de 800 ms ou manuelle ; annuler interrompt l'attente. Les erreurs suppriment l'ensemble du rapport.",
      "Les entrées et résultats restent en mémoire et sont effacés lors de la navigation ou du rechargement. L'export JSON explicite inclut à la fois les membres déclarés et les décalages calculés. Aucune entrée n'apparaît dans les URL, le stockage, les journaux ou les requêtes."
    ]
  },
  "git-patch": {
    "introduction": "Inspectez localement des fichiers de correctifs Git enregistrés, leurs hunks, ajouts, suppressions et métadonnées de renommage.",
    "steps": [
      "Collez une sortie bidirectionnelle git diff --patch. Sélectionnez un fichier et dépliez un hunk pour inspecter ses lignes numérotées.",
      "Copiez ou téléchargez explicitement le rapport JSON borné complet ; la sélection d'un fichier ne filtre pas l'export."
    ],
    "exampleInput": "diff --git a/greeting.txt b/greeting.txt\nindex 1234567..abcdef0 100644\n--- a/greeting.txt\n+++ b/greeting.txt\n@@ -1,2 +1,3 @@ greeting\n Hello\n-world\n+developer\n+Welcome!\ndiff --git a/old.txt b/new.txt\nsimilarity index 100%\nrename from old.txt\nrename to new.txt\n",
    "exampleResult": "2 fichiers, 1 hunk, 2 lignes ajoutées et 1 ligne supprimée ; le deuxième fichier est un renommage.",
    "limitations": [
      "Inspection structurelle en lecture seule, sans garantie d'applicabilité. Aucun correctif n'est appliqué, aucun chemin ouvert et aucune commande exécutée.",
      "Correctifs Git bidirectionnels standard uniquement. Les chemins entre guillemets restent inchangés ; les séparateurs CRLF deviennent LF. Les correctifs binaires, combinés et de messagerie sont rejetés. Les enregistrements inconnus ou hunks incomplets rejettent l'ensemble du résultat.",
      "64 KiB UTF-8 · 2 000 lignes · 50 fichiers · 200 hunks · débuts de plage jusqu'à 20 chiffres. Au-delà de 2 048 caractères : délai de 800 ms ou application manuelle. Annuler stoppe le traitement en attente ; l'analyse bornée est synchrone.",
      "L'entrée et les résultats restent en mémoire. Ils ne sont ni envoyés, ni journalisés, ni stockés dans l'URL ou le stockage du navigateur. Changer d'outil, de langue ou recharger la page les efface."
    ]
  },
  "content-disposition": {
    "introduction": "Inspectez les noms de fichiers de téléchargement, l'encodage filename*, la priorité de repli et les noms suspects sans effectuer de requête.",
    "steps": [
      "Collez une valeur de champ de réponse HTTP ou une ligne Content-Disposition:. Les petites modifications s'appliquent immédiatement.",
      "Comparez le nom préféré et le nom de repli, inspectez les avertissements et dépliez les paramètres. Copiez ou téléchargez le JSON uniquement si nécessaire."
    ],
    "exampleInput": "Content-Disposition: attachment; filename=\"EURO rates.csv\"; filename*=UTF-8'en'%E2%82%AC%20rates.csv",
    "exampleResult": "attachment avec le nom de fichier préféré € rates.csv issu de filename*. EURO rates.csv reste le nom de repli historique.",
    "limitations": [
      "Les noms de fichiers déclarés sont indicatifs. Cet outil ne prédit pas le comportement de téléchargement du navigateur, n'assainit pas les noms, n'inspecte pas le contenu des fichiers et ne garantit pas la sécurité du système de fichiers. Les avertissements couvrent à la fois le nom de repli et le filename* décodé.",
      "Un seul champ autorisé ; les paramètres répétés, les champs combinés et les lignes repliées sont rejetés. Les valeurs étendues doivent être sans guillemets. UTF-8 et l'ancien ISO-8859-1 sont décodés strictement ; les autres jeux de caractères restent non résolus. Le format de la sous-étiquette de langue est vérifié, mais pas le registre BCP 47. Les continuations MIME et multipart/form-data ne sont pas pris en charge.",
      "8 KiB UTF-8, 32 paramètres, 64 caractères par nom, 1 024 par valeur non échappée. Au-delà de 2 048 caractères : délai de 800 ms ou application manuelle. Les erreurs rejettent l'ensemble du rapport.",
      "L'entrée et les résultats restent en mémoire et sont effacés lors de la navigation ou du rechargement. L'export JSON explicite inclut les noms de fichiers et tous les paramètres ; son nom de fichier téléchargé est fixe. L'entrée n'entre jamais dans les URL, le stockage, les journaux ou les requêtes."
    ]
  },
  "cache-status": {
    "introduction": "Lisez la chaîne de cache HTTP signalée par un en-tête Cache-Status enregistré. Visualisez les succès (hits), les motifs de transfert, le statut du saut suivant et la fraîcheur restante par cache.",
    "steps": [
      "Collez une valeur de champ ou plusieurs lignes Cache-Status:. Les entrées courtes se mettent à jour immédiatement. Les entrées plus longues utilisent un délai de 800 ms ou une application manuelle.",
      "Lisez les couches de cache dans l'ordre et dépliez leurs paramètres signalés. Une valeur de fraîcheur négative indique une entrée périmée (stale). Les valeurs omises restent non signalées, y compris le statut du saut suivant lorsque le statut de réponse est indisponible."
    ],
    "exampleInput": "Cache-Status: shield; hit; ttl=-12\nCache-Status: \"Edge cache\"; fwd=stale; fwd-status=304; ttl=60; stored",
    "exampleResult": "Le shield signale un succès périmé (stale hit) avec −12 secondes de fraîcheur. La couche edge a transféré une entrée périmée et reçu un statut 304.",
    "limitations": [
      "Jusqu'à 8 KiB, 32 lignes physiques, 64 caches et 16 paramètres par cache. Accepte les identifiants de cache RFC 9211 et les éléments de paramètres nus RFC 8941. Les noms en double dans un même cache, les lignes repliées et les en-têtes sans rapport sont rejetés.",
      "Le traitement reste dans la mémoire du navigateur. L'export JSON inclut tous les paramètres, y compris toute clé de cache signalée."
    ]
  },
  "cache-age": {
    "introduction": "Calculez l'âge estimé d'une réponse HTTP enregistrée à partir de ses en-têtes et de trois horodatages enregistrés.",
    "steps": [
      "Utilisez la même horloge pour les heures de requête, de réponse et d'évaluation. Les entrées complètes sont calculées immédiatement.",
      "Le calcul conservateur retient la plus grande valeur entre l'âge apparent et l'en-tête Age corrigé."
    ],
    "exampleInput": "Date: Mon, 23 Nov 2026 00:00:00 GMT\nAge: 15\nRequest sent (UTC): 2026-11-23T00:00:11.250Z\nResponse received (UTC): 2026-11-23T00:00:12.500Z\nEvaluation time (UTC): 2026-11-23T00:00:20.875Z",
    "exampleResult": "L'âge corrigé (Age) est de 16,250 s, dépassant l'âge apparent de 12,500 s. L'ajout de 8,375 s de temps de résidence donne 24,625 s.",
    "limitations": [
      "Cette estimation couvre l'âge écoulé. La durée de fraîcheur, la réutilisation du cache et le comportement réel du cache sortent de ce périmètre.",
      "Utilisez une ligne Date au format IMF-fixdate et au plus une ligne Age comportant de 1 à 40 chiffres. Utilisez des horodatages UTC explicites avec jusqu'à trois décimales.",
      "L'entrée et les résultats restent dans la mémoire du navigateur et sont effacés lorsque vous quittez l'outil ou rechargez la page."
    ]
  },
  "git-blob": {
    "introduction": "Calculez les deux identifiants d'objet Git à partir des octets exacts d'un fichier local.",
    "steps": [
      "Sélectionnez un fichier jusqu'à 8 MiB. Les identifiants SHA-1 et SHA-256 sont calculés localement.",
      "Utilisez l'identifiant correspondant au format d'objet de votre dépôt."
    ],
    "exampleInput": "empty.bin (0 B)",
    "exampleResult": "SHA-1 e69de29bb2d1d6434b8b29ae775ad8c2e48c5391\nSHA-256 473a0f4c3be8a93681a267e3b1e9a7dcda1185436fe141f7749120a303721813",
    "limitations": [
      "Utilise les octets bruts du fichier, sans filtres Git ni conversion de fin de ligne. SHA-1 est fourni pour la compatibilité Git."
    ]
  },
  "server-timing": {
    "introduction": "Lisez localement les métriques serveur enregistrées, les durées décimales exactes, les descriptions et les paramètres répétés.",
    "steps": [
      "Collez une valeur de champ ou plusieurs lignes Server-Timing:. Les petites modifications s'appliquent immédiatement ; aucune requête n'est envoyée.",
      "Examinez chaque métrique et dépliez ses listes de paramètres. Copiez ou téléchargez le rapport JSON uniquement si nécessaire ; il inclut les descriptions et les valeurs d'extension."
    ],
    "exampleInput": "Server-Timing: cache;desc=\"hit, edge\", db;dur=53.25\nServer-Timing: app;dur=47.2;desc=\"render\"",
    "exampleResult": "Trois métriques : cache a une description contenant une virgule, db déclare 53.25 et app déclare 47.2. La durée manquante de cache est indisponible. Ces valeurs ne sont pas additionnées.",
    "limitations": [
      "Métriques déclarées uniquement. Les millisecondes sont recommandées, mais le serveur choisit l'unité. Les métriques peuvent se chevaucher : aucun total, heure de début, chronologie ou performance réelle n'est déduit. Les durées manquantes ou non prises en charge restent indisponibles, jamais nulles.",
      "Syntaxe émetteur stricte : noms sous forme de jetons (token) et valeurs sous forme de jetons ou chaînes entre guillemets, avec espaces facultatives autour de =. Aucune tolérance aux erreurs de navigateur, ni lignes de statut, autres en-têtes ou lignes repliées. Les noms et noms de paramètres conservent leur casse ; seuls dur et desc en minuscules sont reconnus.",
      "8 KiB UTF-8 · 32 lignes physiques · 64 métriques · 16 paramètres par métrique · noms de 64 caractères · valeurs décodées de 1 024 caractères. Au-delà de 2 048 caractères : délai de 800 ms ou application manuelle. Les erreurs de syntaxe ou de limite rejettent l'ensemble du rapport.",
      "La durée est en dehors de la notation décimale non signée prise en charge (sans signe ni exposant). Le paramètre brut reste visible ; l'analyse numérique des navigateurs n'est pas simulée.",
      "L'entrée et le rapport restent en mémoire et sont effacés lors de la navigation ou du rechargement. La copie et le téléchargement n'ont lieu que sur demande. Aucune entrée dans les URL, le stockage, les journaux ou les requêtes réseau."
    ]
  },
  "cache-control": {
    "introduction": "Expliquez localement les directives de cache de réponse, les secondes exactes, les arguments en double et les extensions inconnues.",
    "steps": [
      "Collez une seule valeur de champ de réponse ou plusieurs lignes Cache-Control:. L'exemple utilise des en-têtes synthétiques. Les petites modifications se mettent à jour immédiatement ; les entrées plus longues prennent en charge le délai automatique, l'application manuelle et l'annulation.",
      "Examinez chaque directive, les secondes exactes déclarées et les avertissements. Les directives répétées restent séparées ; aucune valeur effective n'est choisie. Copiez ou téléchargez le rapport JSON uniquement si nécessaire."
    ],
    "exampleInput": "Cache-Control: public, max-age=60\nCache-Control: max-age=120, x-cache=\"edge, local\"",
    "exampleResult": "Quatre directives. Les deux entrées max-age sont marquées comme doublons ; la virgule entre guillemets dans x-cache reste à l'intérieur de son unique argument. x-cache est une extension non interprétée.",
    "limitations": [
      "Inspection des directives, pas une simulation de cache. La réutilisation réelle dépend également de la requête, du statut, de Age, Date, Expires, des validateurs, de Vary et de l'implémentation du cache. Aucune garantie de mise en cache ou de confidentialité.",
      "8 KiB UTF-8 · 32 lignes physiques · 128 directives · noms de 64 caractères · valeurs de 1 024 caractères. Au-delà de 2 048 caractères : délai de 800 ms ou application manuelle. Les dépassements de limites rejettent l'ensemble du rapport.",
      "Directives de réponse RFC 9111 plus immutable, stale-while-revalidate et stale-if-error. Jetons et chaînes HTTP entre guillemets uniquement ; syntaxe stricte avec signe égal, sans repliement de ligne obsolète, ligne de statut, autres en-têtes ni évaluation des directives de requête. Les très grands nombres de secondes restent des chaînes exactes ; les caches peuvent plafonner leur plage numérique.",
      "Les extensions inconnues et les arguments connus invalides sont signalés. Les erreurs de syntaxe ou de taille ne renvoient aucun rapport partiel. Les entrées et résultats restent en mémoire, jamais dans les URL, le stockage, les journaux ou les requêtes ; la navigation ou le rechargement les efface. Aucune nouvelle dépendance ni ressource externe n'est chargée."
    ]
  },
  "cors": {
    "introduction": "Analysez un échec Fetch cross-origin à l'aide d'en-têtes de réponse déjà enregistrés. Comparez la réponse réelle et une réponse OPTIONS distincte avec l'origine, la méthode et le mode credentials de votre requête. Aucune requête n'est envoyée vers l'origine fournie.",
    "steps": [
      "Saisissez une origine de requête HTTP(S) sérialisée exacte sans barre oblique finale, ou null. Choisissez la méthode et indiquez si la requête finale utilise credentials: include.",
      "Saisissez les noms des en-têtes de requête non sûrs pour CORS (CORS-unsafe) issus de la requête réelle, et non leurs valeurs. Par exemple, un Content-Type application/json est non sûr. Laisser vide signifie aucun nom non sûr ; cet outil ne déduit pas la liste sûre à partir des valeurs. Forcez le preflight uniquement lorsque l'indicateur use-CORS-preflight s'applique.",
      "Collez les lignes Nom: valeur dans les champs distincts de réponse réelle et de réponse OPTIONS. N'incluez ni lignes de statut ni corps de réponse. Saisissez le statut OPTIONS séparément, puis inspectez le tableau des conditions. Exportez un rapport uniquement si nécessaire."
    ],
    "exampleInput": "Origin: https://app.example\nMethod: PUT\ncredentials: include\nUnsafe names: authorization, content-type\n\nActual response:\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Credentials: true\nVary: Origin\n\nOPTIONS response (204):\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Credentials: true\nAccess-Control-Allow-Methods: PUT\nAccess-Control-Allow-Headers: Authorization, Content-Type\nVary: Origin",
    "exampleResult": "PUT et les deux noms non sûrs exigent un preflight. Avec les deux origines exactes, les deux valeurs credentials à true en minuscules, le statut 204, PUT et les entrées explicites Authorization/Content-Type, les conditions fournies peuvent autoriser l'accès. Remplacer Allow-Origin par * échoue avec credentials: include.",
    "limitations": [
      "Conditions statiques uniquement, sans garantie navigateur ni de sécurité. Suppose un appel Fetch cross-origin. Les redirections, caches preflight, CSP, DNS/TLS, règles de réseau privé et politiques de cookies sortent du périmètre. Un échec CORS n'empêche pas tous les effets de bord d'une requête. Expose-Headers et Max-Age ne sont pas évalués.",
      "Chaque réponse : 16 KiB UTF-8 / 100 lignes physiques. Origine : 2 KiB ; méthode : 32 caractères ASCII ; noms non sûrs : 2 KiB / 32 entrées ; listes de réponse : 128 entrées. Toute entrée trop volumineuse ou mal formée est rejetée, jamais tronquée. Les entrées longues utilisent un délai de 800 ms, une application manuelle et une annulation. Toutes les entrées et résultats restent en mémoire.",
      "Les origines HTTP(S) doivent déjà être sérialisées : utilisez un hôte en minuscules, le punycode et aucun port par défaut. Les noms d'en-têtes contrôlés par le navigateur et de substitution de méthode (method-override) ne sont pas pris en charge. Les méthodes correspondent avec sensibilité à la casse après la normalisation standard de Fetch ; Allow-Headers ignore la casse. Authorization nécessite toujours une entrée Allow-Headers explicite."
    ]
  },
  "html-entities": {
    "introduction": "Encodez du texte en références de caractères HTML et décodez un ensemble documenté de références nommées ou de références numériques valides, sans interpréter le balisage.",
    "steps": [
      "Choisissez le sens et l’échappement minimal ou complet, puis saisissez votre texte.",
      "Examinez et copiez le résultat. Le décodage ne s’effectue qu’en une seule passe."
    ],
    "exampleInput": "<p title=\"Hello\">A & B 👋</p>",
    "exampleResult": "L’encodage minimal donne &lt;p title=&quot;Hello&quot;&gt;A &amp; B 👋&lt;/p&gt;. Le mode complet convertit les caractères non ASCII en références numériques.",
    "limitations": [
      "Max. 64 KiB en entrée. Le décodage nommé ne prend en charge que amp/lt/gt/quot/apos/nbsp/copy/reg/trade/euro/hellip/mdash/ndash/times/divide. Les références invalides ou inconnues restent littérales. Le balisage n’est jamais exécuté."
    ]
  },
  "url-encode": {
    "introduction": "Convertissez des chaînes par encodage en pourcentage selon les règles de composant, de formulaire ou de chemin avec conservation des barres obliques ; aucune URL n’est visitée.",
    "steps": [
      "Choisissez le sens de conversion et le mode d’encodage, puis saisissez une chaîne.",
      "Examinez et copiez le résultat."
    ],
    "exampleInput": "A B/日+?",
    "exampleResult": "Le mode composant encode A B/日+? en A%20B%2F%E6%97%A5%2B%3F ; le mode chemin conserve la barre oblique.",
    "limitations": [
      "Max. 64 KiB en entrée. Seul le mode formulaire traite + comme un espace au décodage. Les échappements incorrects et l’UTF-8 mal formé produisent une erreur. Cet outil n’analyse ni ne charge les URL."
    ]
  },
  "dummy-text": {
    "introduction": "Générez du texte de remplissage reproductible à partir de phrases synthétiques fixes dans six styles linguistiques.",
    "steps": [
      "Choisissez la langue, l’unité (paragraphes, phrases ou caractères), le nombre et la graine.",
      "Copiez ou téléchargez la sortie."
    ],
    "exampleInput": "language=ja; unit=paragraphs; count=3; seed=42",
    "exampleResult": "Japonais / 3 paragraphes / graine 42 produit toujours les trois mêmes paragraphes.",
    "limitations": [
      "Maximum 30 paragraphes, 120 phrases ou 10 000 valeurs scalaires Unicode ; sortie limitée à 64 KiB. Les phrases sont synthétiques et ne contiennent pas de données personnelles réelles."
    ]
  },
  "css-specificity": {
    "introduction": "Comparez la spécificité (a,b,c) des sélecteurs CSS avec le détail de la contribution de chaque jeton.",
    "steps": [
      "Saisissez un ou plusieurs sélecteurs séparés par des virgules.",
      "Examinez les scores des composants et copiez le rapport."
    ],
    "exampleInput": "main#app .card:hover::before, p:where(#preview) > a",
    "exampleResult": "Le premier sélecteur obtient (1,2,2), le second (0,0,2). :where contribue pour zéro.",
    "limitations": [
      "Maximum 4 096 caractères, 32 sélecteurs et 8 niveaux d’imbrication. Un sous-ensemble strict de Selectors 4 est pris en charge ; & imbriqué et les pseudo-fonctions non prises en charge produisent une erreur plutôt qu’une estimation."
    ]
  },
  "fluid-type": {
    "introduction": "Créez une expression CSS clamp par interpolation linéaire à partir de deux couples largeur de fenêtre / taille de police.",
    "steps": [
      "Saisissez les tailles de police et largeurs de fenêtre minimales et maximales, ainsi que la base en px par rem.",
      "Déplacez le curseur de l’aperçu, puis copiez le CSS généré."
    ],
    "exampleInput": "minSize=16px; maxSize=24px; minViewport=320px; maxViewport=1280px; rootSize=16px",
    "exampleResult": "L’exemple produit font-size: clamp(1rem, calc(0.833333vw + 0.833333rem), 1.5rem);",
    "limitations": [
      "Tailles de police de 0,5 à 256 px, largeurs de 240 à 10 000 px, base de 8 à 32 px. Les largeurs de fenêtre doivent être croissantes. Les coefficients CSS sont arrondis à six décimales ; la valeur réelle de rem dépend de la taille de police racine du navigateur."
    ]
  },
  "text-stats": {
    "introduction": "Compte les graphèmes Unicode, les mots, les lignes et les octets ; modifie la casse du texte.",
    "steps": [
      "Saisissez du texte ou chargez l'exemple fourni ; choisissez un mode ou une catégorie lorsque disponible.",
      "Inspectez le résultat, les diagnostics et les limitations. Ne copiez qu'en cas de besoin. L'entrée n'est ni enregistrée ni transmise."
    ],
    "exampleInput": "Hello 👩‍💻\n日本語",
    "exampleResult": "L'emoji composé forme un seul groupe de graphèmes, mais plusieurs unités de code UTF-16 et octets UTF-8.",
    "limitations": [
      "UTF-8 max 128 KiB. Les limites de mots utilisent Intl.Segmenter ; les changements de casse et de séparateur peuvent entraîner une perte d'information.",
      "Les entrées plus volumineuses utilisent le contrôle d'application différé à 800 ms ou manuel ; les plus petites sont mises à jour immédiatement. Les résultats ne sont pas exécutés comme du code ou du HTML."
    ]
  },
  "string-literals": {
    "introduction": "Encode ou décode des littéraux texte stricts en JSON, JS, C, XML, CSV et SQL.",
    "steps": [
      "Saisissez du texte ou chargez l'exemple fourni ; choisissez un mode ou une catégorie lorsque disponible.",
      "Inspectez le résultat, les diagnostics et les limitations. Ne copiez qu'en cas de besoin. L'entrée n'est ni enregistrée ni transmise."
    ],
    "exampleInput": "Hello \"world\"\n日本語",
    "exampleResult": "Le mode JSON ajoute des guillemets doubles englobants et échappe les guillemets internes ainsi que le saut de ligne.",
    "limitations": [
      "Entrée max 64 KiB. JS correspond au sous-ensemble compatible JSON ; le résultat n'est jamais évalué ni rendu.",
      "Les entrées plus volumineuses utilisent le contrôle d'application différé à 800 ms ou manuel ; les plus petites sont mises à jour immédiatement. Les résultats ne sont pas exécutés comme du code ou du HTML."
    ]
  },
  "http-reference": {
    "introduction": "Recherche des codes d'état HTTP et des types de médias intégrés sans effectuer de requête réseau.",
    "steps": [
      "Saisissez du texte ou chargez l'exemple fourni ; choisissez un mode ou une catégorie lorsque disponible.",
      "Inspectez le résultat, les diagnostics et les limitations. Ne copiez qu'en cas de besoin. L'entrée n'est ni enregistrée ni transmise."
    ],
    "exampleInput": "404",
    "exampleResult": "404 Not Found appartient à la classe 4xx ; le comportement de mise en cache dépend de la politique de réponse.",
    "limitations": [
      "Petit sous-ensemble hors ligne sélectionné, pas un registre en direct. Jusqu'à 128 caractères et 20 résultats affichés.",
      "Les entrées plus volumineuses utilisent le contrôle d'application différé à 800 ms ou manuel ; les plus petites sont mises à jour immédiatement. Les résultats ne sont pas exécutés comme du code ou du HTML."
    ]
  },
  "git-conflicts": {
    "introduction": "Recherche les marqueurs de fusion et diff3 non résolus, et compare les deux versions.",
    "steps": [
      "Saisissez du texte ou chargez l'exemple fourni ; choisissez un mode ou une catégorie lorsque disponible.",
      "Inspectez le résultat, les diagnostics et les limitations. Ne copiez qu'en cas de besoin. L'entrée n'est ni enregistrée ni transmise."
    ],
    "exampleInput": "<<<<<<< HEAD\nours\n||||||| base\noriginal\n=======\ntheirs\n>>>>>>> topic",
    "exampleResult": "Affiche séparément ours et theirs, avec l'ancêtre diff3. Aucun des deux côtés n'est sélectionné pour vous.",
    "limitations": [
      "Maximum 256 KiB et 32 conflits complets. Les marqueurs mal formés et imbriqués sont signalés, mais pas résolus automatiquement.",
      "Les entrées plus volumineuses utilisent le contrôle d'application différé à 800 ms ou manuel ; les plus petites sont mises à jour immédiatement. Les résultats ne sont pas exécutés comme du code ou du HTML."
    ]
  },
  "color-converter": {
    "introduction": "Convertit les couleurs sRGB, alpha inclus, et prévisualise la transparence.",
    "steps": [
      "Saisissez du texte ou chargez l'exemple fourni ; choisissez un mode ou une catégorie lorsque disponible.",
      "Inspectez le résultat, les diagnostics et les limitations. Ne copiez qu'en cas de besoin. L'entrée n'est ni enregistrée ni transmise."
    ],
    "exampleInput": "#33669980",
    "exampleResult": "Les canaux sRGB sont (51,102,153), l'alpha est 128/255 ; les deux derniers chiffres HEX encodent l'alpha.",
    "limitations": [
      "Accepte les notations hexadécimales et numériques rgb/hsl/hsv. HSV n'est pas une fonction CSS ; l'arrondi entraîne une perte de précision.",
      "Les entrées plus volumineuses utilisent le contrôle d'application différé à 800 ms ou manuel ; les plus petites sont mises à jour immédiatement. Les résultats ne sont pas exécutés comme du code ou du HTML."
    ]
  },
  "sri": {
    "introduction": "Créez une intégrité de sous-ressource (Subresource Integrity) SHA-256/384/512 pour des octets locaux exacts.",
    "steps": [
      "Sélectionnez un fichier local (y compris un fichier vide) ou saisissez des octets hexadécimaux bruts.",
      "Choisissez SHA-256/384/512, inspectez l'empreinte (digest) et remplacez le chemin de ressource HTML d'exemple."
    ],
    "exampleInput": "Hex: 63 6F 6E 73 6F 6C 65 2E 6C 6F 67 28 31 29 3B 0A",
    "exampleResult": "Les octets exacts produisent une chaîne integrity=sha256-…. Un changement de fin de ligne modifie également l'empreinte.",
    "limitations": [
      "Fichier local ou octets hexadécimaux bruts, 8 MiB max. Le code HTML utilise des chemins indicatifs. Aucune URL n'est récupérée."
    ]
  },
  "encoding": {
    "introduction": "Inspectez les octets bruts UTF-8/UTF-16, le BOM et les fins de ligne CRLF/LF/CR.",
    "steps": [
      "Chargez un fichier texte local en tant qu'octets ; observez l'interprétation stricte de l'encodage et du BOM.",
      "Inspectez les compteurs CRLF/LF/CR. Seul l'Unicode valide peut être converti en UTF-8 sans BOM."
    ],
    "exampleInput": "sample.txt: EF BB BF 41 0D 0A 42 0A 43 0D",
    "exampleResult": "L'échantillon est en UTF-8 avec BOM et contient un CRLF, un LF et un CR.",
    "limitations": [
      "8 MiB max. Les anciens encodages ne sont pas devinés. La conversion stricte d'Unicode vers UTF-8 est optionnelle."
    ]
  },
  "magic": {
    "introduction": "Comparez des signatures de fichiers courantes avec une extension de nom de fichier.",
    "steps": [
      "Sélectionnez un fichier binaire local.",
      "Inspectez les octets de début et de fin, les signatures connues et les incohérences d'extension."
    ],
    "exampleInput": "sample.png: 89 50 4E 47 0D 0A 1A 0A",
    "exampleResult": "Les huit octets de signature indiquent un candidat PNG. Cela seul ne prouve pas que le fichier est valide ou sûr.",
    "limitations": [
      "8 MiB max. Signatures fixes uniquement, pas un analyseur complet de fichiers ni un scanner de logiciels malveillants."
    ]
  },
  "user-agent": {
    "introduction": "Identifiez le navigateur, le moteur, le système d'exploitation, l'appareil et le robot probables à partir d'une chaîne User-Agent.",
    "steps": [
      "Collez une seule chaîne User-Agent ou chargez un exemple synthétique.",
      "Inspectez les jetons détectés et gardez à l'esprit qu'il s'agit d'indices non fiables, potentiellement figés ou usurpés."
    ],
    "exampleInput": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/129.0 Safari/537.36 Edg/129.0",
    "exampleResult": "L'échantillon ressemble à Edge sous Windows utilisant Blink, mais le système d'exploitation et le navigateur réels ne sont pas authentifiés.",
    "limitations": [
      "Heuristiques basées sur jusqu'à 8 KiB de texte, et non une preuve d'identité de l'appareil. Les Client Hints sont absents."
    ]
  },
  "set-cookie": {
    "introduction": "Inspectez les contraintes SameSite, Secure, HttpOnly, Partitioned et de préfixe.",
    "steps": [
      "Collez un en-tête Set-Cookie par ligne. Ne joignez pas plusieurs en-têtes avec des virgules.",
      "Inspectez les indicateurs par cookie, SameSite, les préfixes, les avertissements et les valeurs omises."
    ],
    "exampleInput": "Set-Cookie: __Host-session=sample; Secure; HttpOnly; Path=/; SameSite=Lax",
    "exampleResult": "__Host-session possède Secure, HttpOnly, Path=/ et SameSite=Lax ; sa valeur n'est jamais affichée dans le rapport.",
    "limitations": [
      "Jusqu'à 64 KiB / 64 en-têtes distincts. Les valeurs des cookies ne sont jamais affichées ni exportées. Aucun cookie n'est défini."
    ]
  },
  "cubic-bezier": {
    "introduction": "Ajustez une fonction de temporisation CSS avec une courbe échantillonnée et un aperçu animé.",
    "steps": [
      "Modifiez les réglages ou collez votre saisie. Le traitement reste dans ce navigateur.",
      "Examinez le résultat, puis copiez-le ou téléchargez-le si nécessaire."
    ],
    "exampleInput": "x1=.25, y1=.1, x2=.25, y2=1; duration=600 ms",
    "exampleResult": "cubic-bezier(0.25, 0.1, 0.25, 1)",
    "limitations": [
      "x1/x2 doivent être entre 0 et 1 ; y1/y2 entre −5 et 5 ; durée de 50 à 20 000 ms. La courbe est échantillonnée et l’aperçu respecte la réduction des animations."
    ]
  },
  "css-gradient": {
    "introduction": "Créez des dégradés linéaires et radiaux avec des arrêts de couleur modifiables.",
    "steps": [
      "Modifiez les réglages ou collez votre saisie. Le traitement reste dans ce navigateur.",
      "Examinez le résultat, puis copiez-le ou téléchargez-le si nécessaire."
    ],
    "exampleInput": "linear 90deg; #3366FF 0%, #FF8C00CC 100%",
    "exampleResult": "linear-gradient(90deg, #3366FF 0%, #FF8C00CC 100%)",
    "limitations": [
      "De 2 à 8 arrêts de couleur en HEX à six ou huit chiffres, aux positions de 0 à 100 %. L’interpolation du navigateur suit CSS ; aucun réseau."
    ]
  },
  "svg-placeholder": {
    "introduction": "Créez une image SVG ou PNG avec un libellé, téléchargeable localement.",
    "steps": [
      "Modifiez les réglages ou collez votre saisie. Le traitement reste dans ce navigateur.",
      "Examinez le résultat, puis copiez-le ou téléchargez-le si nécessaire."
    ],
    "exampleInput": "640×360, #2D5B8A, label='640 × 360'",
    "exampleResult": "<svg xmlns=\"http://www.w3.org/2000/svg\" ...>…</svg> (export SVG et PNG)",
    "limitations": [
      "Dimensions de 1 à 4096 px (max. 4 MP) ; libellé limité à 160 octets UTF-8. Le SVG est échappé, sans scripts ni URL."
    ]
  },
  "path-batch": {
    "introduction": "Prévisualisez les modifications de préfixe, de casse, de numérotation et de séparateurs sans toucher aux fichiers.",
    "steps": [
      "Modifiez les réglages ou collez votre saisie. Le traitement reste dans ce navigateur.",
      "Examinez le résultat, puis copiez-le ou téléchargez-le si nécessaire."
    ],
    "exampleInput": "src/Report.txt\nsrc/report.txt; suffix=-new",
    "exampleResult": "src/Report-new.txt / src/report-new.txt ; collision possible si la casse est ignorée",
    "limitations": [
      "Jusqu’à 500 lignes / 64 KiB ; les fichiers ne sont jamais renommés. La détection des collisions ignore la casse et reste approximative hors Windows."
    ]
  },
  "color-palette": {
    "introduction": "Générez des couleurs analogues, complémentaires ou triadiques à partir du modèle HSL.",
    "steps": [
      "Modifiez les réglages ou collez votre saisie. Le traitement reste dans ce navigateur.",
      "Examinez le résultat, puis copiez-le ou téléchargez-le si nécessaire."
    ],
    "exampleInput": "base=#3366FF, count=5, analogous",
    "exampleResult": "Cinq teintes HSL déterministes et des variables CSS à copier",
    "limitations": [
      "De 2 à 8 couleurs sRGB en HEX, avec alpha facultatif. L’harmonie HSL ne garantit pas un contraste conforme aux WCAG."
    ]
  },
  "chmod": {
    "introduction": "Examinez les bits de permissions de fichiers Linux avant de changer un mode. Convertissez les valeurs octales et les cases rwx, prévisualisez des modifications symboliques ciblées et comparez les permissions de création sous umask.",
    "steps": [
      "Saisissez trois ou quatre chiffres octaux, ou choisissez un exemple puis ajustez les bits du propriétaire, du groupe, des autres et les bits spéciaux. Les petits calculs se mettent à jour immédiatement.",
      "Prévisualisez une expression avec catégories explicites telle que u+x,g-w,o=. Choisissez le comportement des répertoires si nécessaire. Appliquez l’aperçu volontairement pour remplacer le mode sélectionné.",
      "Saisissez umask séparément pour consulter des exemples courants de création de fichiers et de répertoires. Copiez la commande GNU/Linux d’exemple uniquement si vous souhaitez l’utiliser ; remplacez ./path avant usage."
    ],
    "exampleInput": "mode: 0644\nsymbolic: u+x,g-w,o=\numask: 022",
    "exampleResult": "0644 correspond à rw-r--r--. L’aperçu symbolique donne 0740 (rwxr-----). Avec les modes de création demandés 0666/0777 et sans ACL par défaut, umask 022 donne 0644 pour un fichier et 0755 pour un répertoire.",
    "limitations": [
      "Cet outil est un calculateur 12 bits, pas un simulateur d’accès effectif ou de système de fichiers. Les commandes ne sont pas exécutées ; les ACL, propriétaires, permissions des parents et options de montage sont hors périmètre.",
      "La saisie symbolique exige u/g/o/a explicite, un opérateur +, - ou = par clause, et rwxst. X, la copie de permissions et les espaces internes ne sont pas pris en charge. Maximum 256 octets UTF-8 et 32 clauses ; les entrées octales / umask sont limitées à 16 caractères bruts.",
      "Pour les répertoires, = préserve setuid/setgid non mentionnés ; u-s/g-s explicites les effacent. L’opérande octal GNU à cinq chiffres copié contrôle tous les bits spéciaux. Les exemples umask sont distincts de chmod."
    ]
  },
  "base64": {
    "introduction": "Encodez du texte UTF-8 en Base64 ou décodez du Base64 en UTF-8. La conversion se déroule entièrement dans votre navigateur.",
    "steps": [
      "Choisissez l’encodage ou le décodage, puis l’alphabet standard ou compatible URL, et saisissez le texte.",
      "Les saisies courtes se mettent à jour immédiatement. Les textes plus longs sont traités dans un Worker après un bref délai ; l’application manuelle est possible.",
      "Copiez ou téléchargez le résultat, ou permutez-le avec l’entrée pour effectuer la conversion inverse."
    ],
    "exampleInput": "こんにちは 👋",
    "exampleResult": "L’encodage standard produit 44GT44KT44Gr44Gh44GvIPCfkYs= et convertit 20 octets UTF-8 en 28 caractères Base64.",
    "limitations": [
      "La saisie est limitée à 256 KiB. La sortie standard utilise le remplissage = ; la sortie compatible URL remplace + et / et omet le remplissage.",
      "Le décodage accepte du texte canonique avec ou sans remplissage, mais pas les espaces, caractères invalides, bits inutilisés non nuls ni l’UTF-8 invalide. Les fichiers binaires arbitraires ne sont pas pris en charge.",
      "Les substituts UTF-16 isolés sont refusés plutôt que remplacés. Les saisies volumineuses utilisent un Worker annulable avec un délai maximal de 5 secondes. La saisie n’est ni enregistrée ni transmise."
    ]
  },
  "timestamp": {
    "introduction": "Convertit des instants RFC 3339, des secondes d'époque Unix signées et des millisecondes Unix sans effectuer de requêtes réseau.",
    "steps": [
      "Sélectionnez le format d'entrée et saisissez une valeur. RFC 3339 exige un décalage de fuseau horaire explicite.",
      "Sélectionnez un fuseau d'affichage IANA. Comparez UTC, les unités d'époque exactes et l'heure locale affichée."
    ],
    "exampleInput": "2026-10-12T12:30:00+09:00",
    "exampleResult": "2026-10-12T03:30:00.000Z en UTC. Changer le fuseau d'affichage ne modifie pas l'époque.",
    "limitations": [
      "Jusqu'à 256 octets en entrée, 80 caractères pour le fuseau, années à quatre chiffres et jusqu'à 3 décimales pour les secondes. Les dates calendaires invalides, les fuseaux inconnus et les valeurs hors de la plage Date de JavaScript sont rejetés. Une heure locale sans décalage ne peut pas être convertie."
    ]
  },
  "jwt": {
    "introduction": "Décode l'en-tête et les revendications d'un JWT sans faire confiance à aucun des deux segments ni vérifier de signature.",
    "steps": [
      "Collez un JWT compact en trois parties. L'en-tête et la charge utile doivent contenir des objets JSON UTF-8 encodés en base64url canonique.",
      "Inspectez l'algorithme non vérifié, les revendications et les dates iat/nbf/exp converties ; ne considérez jamais cet outil comme une vérification d'authentification."
    ],
    "exampleInput": "eyJhbGciOiJub25lIn0.eyJzdWIiOiJkZW1vIiwiZXhwIjoyMDAwMDAwMDAwfQ.",
    "exampleResult": "L'exemple déclare alg=none, le sujet demo, et ne comporte aucune signature. Ses revendications restent non vérifiées.",
    "limitations": [
      "Maximum 64 KiB. Aucune validation d'émetteur, d'audience, de signature, de clé, de politique d'expiration ou de décalage d'horloge ; aucune recherche réseau. Les secrets collés ici restent dans la mémoire du navigateur jusqu'à la fermeture ou la sortie de l'outil."
    ]
  },
  "ids": {
    "introduction": "Crée des identifiants UUID v4, UUID v7 RFC 9562 ou ULID à l'aide de l'aléatoire cryptographique du navigateur. Inspecte les ID contenant un horodatage.",
    "steps": [
      "Sélectionnez un format et générez 1 à 100 identifiants à la fois.",
      "Collez un UUID v4/v7 ou ULID dans l'inspecteur pour vérifier sa structure et afficher tout horodatage UTC intégré."
    ],
    "exampleInput": "Format: UUID v7 / Count: 5",
    "exampleResult": "UUID v7 commence par un horodatage Unix de 48 bits en millisecondes et comporte la version 7 ainsi que les bits de variante RFC.",
    "limitations": [
      "Maximum 100 ID par lot. La génération ne garantit pas des résultats strictement croissants au sein d'une même milliseconde. Les ID sont générés en mémoire et ne sont pas conservés."
    ]
  },
  "password": {
    "introduction": "Génère des mots de passe ou des jetons aléatoires hexadécimaux avec le générateur de nombres aléatoires sécurisé du navigateur et un échantillonnage par rejet sans biais.",
    "steps": [
      "Choisissez les groupes de caractères du mot de passe ou les jetons hexadécimaux, une longueur de 8–128 et une quantité de 1–20.",
      "Générez et copiez explicitement les résultats. Les mots de passe contiennent au moins un caractère de chaque groupe sélectionné."
    ],
    "exampleInput": "Length: 24 / Count: 5 / a-z + A-Z + 0-9",
    "exampleResult": "Avec trois groupes activés, chaque mot de passe généré contient au moins une lettre minuscule, une majuscule et un chiffre.",
    "limitations": [
      "Au maximum 20 résultats, 128 caractères chacun ; jusqu'à 128 caractères exclus. Les groupes sélectionnés vides et les longueurs hexadécimales impaires sont rejetés. L'entropie affichée n'est qu'un plafond approximatif, pas une garantie de sécurité. Les résultats ne sont jamais enregistrés."
    ]
  },
  "og-tags": {
    "introduction": "Génère des balises meta Open Graph et Twitter Card échappées pour un extrait HTML local.",
    "steps": [
      "Saisissez un titre et une URL canonique HTTP(S) ; ajoutez éventuellement une description, une URL d'image, une langue et un type d'article.",
      "Inspectez l'aperçu textuel uniquement et copiez ou téléchargez les balises HTML. Aucune image distante n'est chargée."
    ],
    "exampleInput": "Title: Example & Demo\nURL: https://example.com/\nDescription: A local preview",
    "exampleResult": "Le titre Example & Demo est écrit sous la forme Example &amp; Demo dans l'attribut HTML content.",
    "limitations": [
      "Titre ≤200 caractères, description ≤1 000, chaque URL ≤2 048 et entrée totale ≤8 KiB. Les identifiants dans l'URL et les schémas autres que HTTP(S) sont rejetés. Aucun aperçu par robot d'exploration en direct ni récupération externe."
    ]
  },
  "data-units": {
    "introduction": "Convertissez les bits et les octets avec les facteurs SI/IEC exacts, séparément pour les tailles et les débits.",
    "steps": [
      "Saisissez une valeur ou utilisez le bouton d’exemple. Choisissez le format de conversion et le contexte pertinent, le cas échéant.",
      "Examinez la sortie et le tableau de détails ; utilisez Copier ou Télécharger pour exporter le résultat généré."
    ],
    "exampleInput": "1 (MiB → B)",
    "exampleResult": "1 MiB = 1 048 576 B ; 1 MiB = 8 388 608 b. Le MB du SI diffère du MiB de l’IEC.",
    "limitations": [
      "Valeurs décimales uniquement (jusqu’à 96 caractères, 24 décimales). Le SI utilise 1000 ; l’IEC utilise 1024. Les résultats marqués ≈ sont tronqués après 24 décimales. Les valeurs négatives sont mathématiques, pas des tailles de fichiers valides.",
      "Fonctionne uniquement dans le navigateur. Les données ne sont jamais envoyées à une API ni enregistrées dans les paramètres, l’historique ou les URL."
    ]
  },
  "css-units": {
    "introduction": "Comparez les unités de longueur CSS avec des dimensions explicites pour la racine, l’élément et la fenêtre.",
    "steps": [
      "Saisissez une valeur ou utilisez le bouton d’exemple. Choisissez le format de conversion et le contexte pertinent, le cas échéant.",
      "Examinez la sortie et le tableau de détails ; utilisez Copier ou Télécharger pour exporter le résultat généré."
    ],
    "exampleInput": "16 px; root font 16 px, element font 16 px, viewport 1440 × 900 px",
    "exampleResult": "16 px = 1 rem = 1 em ; 16 px ≈ 1.111111 vw pour cette taille de fenêtre.",
    "limitations": [
      "Saisissez une longueur, les tailles de police supposées de la racine et de l’élément, ainsi que la largeur et la hauteur de la fenêtre, toutes en px CSS. em utilise la taille de police de l’élément indiquée. Les fractions sont arrondies à six décimales ; % et les requêtes de conteneur ne sont pas couverts.",
      "Fonctionne uniquement dans le navigateur. Les données ne sont jamais envoyées à une API ni enregistrées dans les paramètres, l’historique ou les URL."
    ]
  },
  "radix": {
    "introduction": "Convertit exactement des entiers signés entre les bases binaire, octale, décimale, hexadécimale et la base 36.",
    "steps": [
      "Saisissez une valeur ou utilisez le bouton d'exemple. Choisissez le format de conversion et le contexte pertinent, le cas échéant.",
      "Inspectez le résultat et le tableau détaillé ; utilisez Copier ou Télécharger pour exporter le résultat généré."
    ],
    "exampleInput": "9007199254740993 (base 10)",
    "exampleResult": "Base 2 : 100000000000000000000000000000000000000000000000000001 ; base 8 : 400000000000000001 ; base 16 : 20000000000001 ; base 36 : 2GOSA7PA2GX.",
    "limitations": [
      "Jusqu'à 4 KiB. Sélectionnez la base d'entrée ; les chiffres sont insensibles à la casse. Seul un signe optionnel est autorisé : aucun préfixe, espace, séparateur, fraction ni interprétation de largeur en bits.",
      "Fonctionne uniquement dans le navigateur. Les données ne sont jamais envoyées à une API ni enregistrées dans les paramètres, l'historique ou les URL."
    ]
  },
  "unicode-normalize": {
    "introduction": "Comparez les points de code NFC, NFD, NFKC et NFKD sans modifier la source.",
    "steps": [
      "Saisissez une valeur ou utilisez le bouton d’exemple. Choisissez le format de conversion et le contexte pertinent, le cas échéant.",
      "Examinez la sortie et le tableau de détails ; utilisez Copier ou Télécharger pour exporter le résultat généré."
    ],
    "exampleInput": "é (e plus U+0301 COMBINING ACUTE ACCENT)",
    "exampleResult": "NFC produit é (U+00E9) ; NFD conserve U+0065 U+0301. Les formes de compatibilité peuvent modifier d’autres caractères.",
    "limitations": [
      "Jusqu’à 16 KiB de texte UTF-8. Le tableau affiche au plus 32 points de code par forme. La normalisation de compatibilité peut supprimer des distinctions ; JavaScript préserve les substituts UTF-16 isolés.",
      "Fonctionne uniquement dans le navigateur. Les données ne sont jamais envoyées à une API ni enregistrées dans les paramètres, l’historique ou les URL."
    ]
  },
  "slug": {
    "introduction": "Créez des slugs ASCII ou Unicode stables à partir de lignes de texte, avec des suffixes en cas de collision.",
    "steps": [
      "Saisissez une valeur ou utilisez le bouton d’exemple. Choisissez le format de conversion et le contexte pertinent, le cas échéant.",
      "Examinez la sortie et le tableau de détails ; utilisez Copier ou Télécharger pour exporter le résultat généré."
    ],
    "exampleInput": "Hello World\nHello World",
    "exampleResult": "hello-world et hello-world-2. Les collisions sont résolues sur l’ensemble des lignes non vides fournies.",
    "limitations": [
      "Jusqu’à 16 KiB, 100 lignes non vides. Utilise NFKD, puis le passage en minuscules et le remplacement des séparateurs. Le mode ASCII supprime les marques combinatoires, mais ne translittère pas le japonais, le chinois ni les autres écritures. Les slugs répétés reçoivent des suffixes -2 / _2.",
      "Fonctionne uniquement dans le navigateur. Les données ne sont jamais envoyées à une API ni enregistrées dans les paramètres, l’historique ou les URL."
    ]
  },
  "unicode-escape": {
    "introduction": "Encodez et décodez les points de code U+ et les échappements Unicode JavaScript sans évaluer de code.",
    "steps": [
      "Saisissez une valeur ou utilisez le bouton d’exemple. Choisissez le format de conversion et le contexte pertinent, le cas échéant.",
      "Examinez la sortie et le tableau de détails ; utilisez Copier ou Télécharger pour exporter le résultat généré."
    ],
    "exampleInput": "A😀",
    "exampleResult": "En mode U+, l’encodage donne U+0041 U+1F600 ; le décodage strict restitue A😀.",
    "limitations": [
      "Jusqu’à 16 KiB. Le décodage n’accepte que les jetons U+XXXX ou les échappements JS complets, pas du JavaScript arbitraire. Les substituts UTF-16 isolés, les échappements mal formés et les valeurs hors plage produisent des erreurs.",
      "Fonctionne uniquement dans le navigateur. Les données ne sont jamais envoyées à une API ni enregistrées dans les paramètres, l’historique ou les URL."
    ]
  },
  "ndjson": {
    "introduction": "Inspectez indépendamment les lignes, types, clés et erreurs JSONL.",
    "steps": [
      "Collez l'exemple synthétique ou chargez un fichier ; ajustez les options propres à l'outil si disponibles.",
      "Examinez les compteurs, les aperçus de lignes et les avertissements, puis copiez ou téléchargez explicitement le rapport généré. Aucune requête API n'est effectuée."
    ],
    "exampleInput": "{\"id\":1}\n{\"id\":2}\n{bad}",
    "exampleResult": "Inspecteur NDJSON : inspectez indépendamment les lignes, types, clés et erreurs JSONL.",
    "limitations": [
      "Jusqu'à 64 KiB / 2 000 lignes. Les lignes invalides sont conservées dans le décompte des erreurs.",
      "Entrée : 64 KiB (restauration JSON Pointer : 128 KiB), 2 000 lignes/enregistrements/nœuds le cas échéant, 100 lignes d'aperçu, export de 128 KiB. Aucun stockage ni aucune transmission des entrées."
    ]
  },
  "json-pointer": {
    "introduction": "Préservez les tableaux JSON et les conteneurs vides à l'aide de nœuds typés RFC 6901.",
    "steps": [
      "Collez l'exemple synthétique ou chargez un fichier ; ajustez les options propres à l'outil si disponibles.",
      "Examinez les compteurs, les aperçus de lignes et les avertissements, puis copiez ou téléchargez explicitement le rapport généré. Aucune requête API n'est effectuée."
    ],
    "exampleInput": "{\"a/b\":[1,{}],\"~\":null}",
    "exampleResult": "Aplatissement / restauration JSON Pointer : préservez les tableaux JSON et les conteneurs vides à l'aide de nœuds typés RFC 6901.",
    "limitations": [
      "Les nœuds typés préservent la structure : 64 KiB en entrée pour l'aplatissement, 128 KiB en entrée pour la restauration, 2 000 nœuds, profondeur 64.",
      "Entrée : 64 KiB (restauration JSON Pointer : 128 KiB), 2 000 lignes/enregistrements/nœuds le cas échéant, 100 lignes d'aperçu, export de 128 KiB. Aucun stockage ni aucune transmission des entrées."
    ]
  },
  "csv-insert": {
    "introduction": "Générez localement des instructions SQL INSERT échappées sans les exécuter.",
    "steps": [
      "Collez l'exemple synthétique ou chargez un fichier ; ajustez les options propres à l'outil si disponibles.",
      "Examinez les compteurs, les aperçus de lignes et les avertissements, puis copiez ou téléchargez explicitement le rapport généré. Aucune requête API n'est effectuée."
    ],
    "exampleInput": "id,value\n1,\"O'Reilly\"\n2,<NULL>",
    "exampleResult": "CSV vers SQL INSERT : générez localement des instructions SQL INSERT échappées sans les exécuter.",
    "limitations": [
      "Identifiants stricts uniquement, en-tête CSV requis, 64 KiB en entrée. Les cellules restent des chaînes sauf si elles correspondent au jeton NULL.",
      "Entrée : 64 KiB (restauration JSON Pointer : 128 KiB), 2 000 lignes/enregistrements/nœuds le cas échéant, 100 lignes d'aperçu, export de 128 KiB. Aucun stockage ni aucune transmission des entrées."
    ]
  },
  "sqlite-plan": {
    "introduction": "Visualisez les nœuds SCAN / SEARCH / TEMP B-TREE issus de la sortie de EXPLAIN QUERY PLAN.",
    "steps": [
      "Collez l'exemple synthétique ou chargez un fichier ; ajustez les options propres à l'outil si disponibles.",
      "Examinez les compteurs, les aperçus de lignes et les avertissements, puis copiez ou téléchargez explicitement le rapport généré. Aucune requête API n'est effectuée."
    ],
    "exampleInput": "2|0|0|SCAN orders\n4|2|0|SEARCH orders USING INDEX i_orders",
    "exampleResult": "Inspecteur de plan de requête SQLite : visualisez les nœuds SCAN / SEARCH / TEMP B-TREE issus de la sortie de EXPLAIN QUERY PLAN.",
    "limitations": [
      "Accepte des lignes à quatre colonnes séparées par pipe / TSV ou un tableau JSON. Aucune requête SQL n'est exécutée.",
      "Entrée : 64 KiB (restauration JSON Pointer : 128 KiB), 2 000 lignes/enregistrements/nœuds le cas échéant, 100 lignes d'aperçu, export de 128 KiB. Aucun stockage ni aucune transmission des entrées."
    ]
  },
  "jsonl-logs": {
    "introduction": "Agrégez les niveaux et les services, filtrez par identifiant de requête et affichez une chronologie.",
    "steps": [
      "Collez l'exemple synthétique ou chargez un fichier ; ajustez les options propres à l'outil si disponibles.",
      "Examinez les compteurs, les aperçus de lignes et les avertissements, puis copiez ou téléchargez explicitement le rapport généré. Aucune requête API n'est effectuée."
    ],
    "exampleInput": "{\"timestamp\":\"2024-02-01T00:00:00Z\",\"level\":\"info\",\"service\":\"web\",\"requestId\":\"abc\"}",
    "exampleResult": "Analyse de journaux JSONL structurés : agrégez les niveaux et les services, filtrez par identifiant de requête et affichez une chronologie.",
    "limitations": [
      "Utilise level/service, un requestId/traceId sous forme de chaîne ou de nombre, et un horodatage Unix entier en ms ou RFC 3339 avec fuseau explicite (précision à la milliseconde). Les lignes et horodatages invalides sont comptabilisés.",
      "Entrée : 64 KiB (restauration JSON Pointer : 128 KiB), 2 000 lignes/enregistrements/nœuds le cas échéant, 100 lignes d'aperçu, export de 128 KiB. Aucun stockage ni aucune transmission des entrées."
    ]
  },
  "stack-trace": {
    "introduction": "Regroupez les signatures de pile JavaScript, Python, Java et .NET.",
    "steps": [
      "Collez l'exemple synthétique ou chargez un fichier ; ajustez les options propres à l'outil si disponibles.",
      "Examinez les compteurs, les aperçus de lignes et les avertissements, puis copiez ou téléchargez explicitement le rapport généré. Aucune requête API n'est effectuée."
    ],
    "exampleInput": "TypeError: sample\n at handle (/app/a.js:10:2)\n at run (/app/b.js:20:4)",
    "exampleResult": "Regroupement de traces d'appels : regroupez les signatures de pile JavaScript, Python, Java et .NET.",
    "limitations": [
      "Heuristique : l'empreinte n'est pas un identifiant cryptographique ; les chemins et les messages d'exception sont omis des exports.",
      "Entrée : 64 KiB (restauration JSON Pointer : 128 KiB), 2 000 lignes/enregistrements/nœuds le cas échéant, 100 lignes d'aperçu, export de 128 KiB. Aucun stockage ni aucune transmission des entrées."
    ]
  },
  "robots": {
    "introduction": "Comparez les règles Allow / Disallow par rapport à un chemin et un User-Agent simulés.",
    "steps": [
      "Collez l'exemple synthétique ou chargez un fichier ; ajustez les options propres à l'outil si disponibles.",
      "Examinez les compteurs, les aperçus de lignes et les avertissements, puis copiez ou téléchargez explicitement le rapport généré. Aucune requête API n'est effectuée."
    ],
    "exampleInput": "User-agent: *\nDisallow: /private/\nAllow: /private/public/",
    "exampleResult": "Testeur de règles robots.txt : comparez les règles Allow / Disallow par rapport à un chemin et un User-Agent simulés.",
    "limitations": [
      "Approximation hors ligne de la RFC 9309 ; aucune requête réseau, exécution de robot d'indexation ni canonicalisation des chemins encodés.",
      "Entrée : 64 KiB (restauration JSON Pointer : 128 KiB), 2 000 lignes/enregistrements/nœuds le cas échéant, 100 lignes d'aperçu, export de 128 KiB. Aucun stockage ni aucune transmission des entrées."
    ]
  },
  "sitemap": {
    "introduction": "Comptez les URL du sitemap, les doublons, les domaines et les entrées mal formées.",
    "steps": [
      "Collez l'exemple synthétique ou chargez un fichier ; ajustez les options propres à l'outil si disponibles.",
      "Examinez les compteurs, les aperçus de lignes et les avertissements, puis copiez ou téléchargez explicitement le rapport généré. Aucune requête API n'est effectuée."
    ],
    "exampleInput": "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>https://example.com/</loc></url></urlset>",
    "exampleResult": "Inspecteur sitemap.xml : comptez les URL du sitemap, les doublons, les domaines et les entrées mal formées.",
    "limitations": [
      "Prend en charge les espaces de noms d'index de sitemap et de jeu d'URL ; aucune exploration, ni DTD, ni ressource externe, ni requête inter-sites.",
      "Entrée : 64 KiB (restauration JSON Pointer : 128 KiB), 2 000 lignes/enregistrements/nœuds le cas échéant, 100 lignes d'aperçu, export de 128 KiB. Aucun stockage ni aucune transmission des entrées."
    ]
  },
  "iso-duration": {
    "introduction": "Séparez les mois calendaires des secondes fixes et ajoutez-les à un instant UTC.",
    "steps": [
      "Collez l'exemple synthétique ou chargez un fichier ; ajustez les options propres à l'outil si disponibles.",
      "Examinez les compteurs, les aperçus de lignes et les avertissements, puis copiez ou téléchargez explicitement le rapport généré. Aucune requête API n'est effectuée."
    ],
    "exampleInput": "P1M",
    "exampleResult": "Inspecteur de durée ISO 8601 : séparez les mois calendaires des secondes fixes et ajoutez-les à un instant UTC.",
    "limitations": [
      "Les années et mois calendaires ne sont pas des secondes fixes. Arithmétique UTC, jusqu'à 3 chiffres fractionnaires pour les secondes ; pas d'heure d'été locale, de secondes intercalaires ni d'intervalles.",
      "Entrée : 64 KiB (restauration JSON Pointer : 128 KiB), 2 000 lignes/enregistrements/nœuds le cas échéant, 100 lignes d'aperçu, export de 128 KiB. Aucun stockage ni aucune transmission des entrées."
    ]
  },
  "pg-dsn": {
    "introduction": "Analysez les URL PostgreSQL et les DSN par mots-clés en masquant les mots de passe.",
    "steps": [
      "Collez l'exemple synthétique ou chargez un fichier ; ajustez les options propres à l'outil si disponibles.",
      "Examinez les compteurs, les aperçus de lignes et les avertissements, puis copiez ou téléchargez explicitement le rapport généré. Aucune requête API n'est effectuée."
    ],
    "exampleInput": "postgresql://user:example@localhost:5432/app?sslmode=require",
    "exampleResult": "Inspecteur de chaîne de connexion PostgreSQL : analysez les URL PostgreSQL et les DSN par mots-clés en masquant les mots de passe.",
    "limitations": [
      "Ne se connecte jamais. Les champs et options secrets nommés sont masqués dans les rapports ; les autres valeurs restent visibles. Aucun stockage d'identifiants.",
      "Entrée : 64 KiB (restauration JSON Pointer : 128 KiB), 2 000 lignes/enregistrements/nœuds le cas échéant, 100 lignes d'aperçu, export de 128 KiB. Aucun stockage ni aucune transmission des entrées."
    ]
  },
  "csv": {
    "introduction": "Vérifiez un tableau avant de l’importer : repérez les valeurs manquantes, les types mixtes et les en-têtes répétés sans réécrire les cellules. Les profils de colonnes et l’aperçu des lignes aident à localiser les problèmes de qualité des données.",
    "steps": [
      "Collez du texte CSV ou TSV, ou ouvrez un fichier UTF-8. Choisissez le délimiteur et indiquez si la première ligne contient les en-têtes.",
      "Examinez le nombre de lignes et de colonnes, les cellules vides et les types déduits. Appuyez sur Exécuter si l’application automatique est désactivée."
    ],
    "exampleResult": "Avec la virgule comme séparateur et les en-têtes activés, cet exemple contient 3 lignes de données et 2 colonnes. La colonne score comporte 1 cellule vide ; ses autres valeurs sont interprétées comme des entiers.",
    "limitations": [
      "Jusqu’à 16 MiB, 100 000 enregistrements et 256 colonnes. Les types sont déduits ; les valeurs des cellules restent du texte. L’aperçu des lignes et le suivi des valeurs distinctes ont des limites d’affichage ou de suivi."
    ],
    "exampleInput": "name,score\nAda,98\nLinus,\nGrace,99"
  },
  "logs": {
    "introduction": "Réduisez un journal volumineux aux lignes pertinentes, examinez les décomptes par niveau et repérez les messages répétés. Cela aide à identifier les signaux fréquents lors de l’analyse d’un incident.",
    "steps": [
      "Collez les journaux ou ouvrez un fichier UTF-8. Vous pouvez saisir une expression régulière telle que ERROR|WARN.",
      "Examinez les décomptes des correspondances, les niveaux, les lignes répétées et l’aperçu. Activez la recherche insensible à la casse si nécessaire."
    ],
    "exampleResult": "Le filtre ERROR|WARN correspond à 3 lignes. ERROR database timeout apparaît deux fois avec un texte identique, et il y a 1 ligne WARN.",
    "limitations": [
      "Les journaux et le filtre sont limités ensemble à 16 MiB, avec au plus 100 000 lignes de journal. Les filtres utilisent la syntaxe regex de Rust, sans assertions avant/arrière ni références arrière. La détection des niveaux est heuristique et l’aperçu affiché est limité."
    ],
    "exampleInput": "INFO server ready\nERROR database timeout\nWARN retrying\nERROR database timeout"
  },
  "sets": {
    "introduction": "Comparez des listes ligne par ligne comme des ensembles pour extraire les éléments communs, ceux présents dans une seule liste ou leur réunion. Les résultats sans doublons conservent l’ordre de saisie.",
    "steps": [
      "Saisissez un élément par ligne dans les listes A et B. Les marqueurs A: et B: de cet exemple séparent uniquement les entrées ; ne les collez pas.",
      "Choisissez l’intersection, l’union ou une opération de différence. Vérifiez les options pour les lignes vides, les espaces en début et fin et la sensibilité à la casse."
    ],
    "exampleResult": "L’intersection est Rust. L’union est Vue, Rust, Go, dans cet ordre ; Vue n’apparaît qu’une fois même s’il est répété dans A.",
    "limitations": [
      "Les deux listes sont limitées ensemble à 16 MiB et 100 000 lignes. Chaque ligne complète est un élément. Le mode insensible à la casse utilise les minuscules Unicode, sans repli de casse complet. L’aperçu montre les 1 000 premiers éléments ; la copie et le téléchargement incluent tous les résultats."
    ],
    "exampleInput": "A:\nVue\nRust\nVue\n\nB:\nRust\nGo"
  },
  "cidr": {
    "introduction": "Calculez les plages réseau IPv4 et IPv6, les masques et le nombre exact d’adresses à partir de la notation CIDR. Vous pouvez aussi voir si l’adresse fournie contient des bits d’hôte définis.",
    "steps": [
      "Saisissez une adresse IP et une longueur de préfixe, par exemple 192.0.2.130/26.",
      "Examinez l’adresse réseau, la dernière adresse, le masque et le nombre d’adresses. Les plages d’hôtes IPv4 applicables sont également affichées."
    ],
    "exampleResult": "Le réseau est 192.0.2.128/26, la dernière adresse est 192.0.2.191 et le masque est 255.255.255.192. Il contient 64 adresses ; la plage d’hôtes IPv4 habituelle va de .129 à .190.",
    "limitations": [
      "Il s’agit uniquement de calculs de plages : aucune requête DNS ou réseau, ni aucun scan. Les décomptes de diffusion et d’hôtes utilisables d’IPv4 ne sont pas appliqués à IPv6."
    ],
    "exampleInput": "192.0.2.130/26"
  },
  "unicode": {
    "introduction": "Examinez les chaînes qui semblent identiques mais ne correspondent pas, ou repérez les caractères invisibles dans du code collé. Les résultats indiquent les points de code et leurs positions, avec une visualisation légendée des caractères cachés.",
    "steps": [
      "Collez le texte original. Vous pouvez inclure les espaces ordinaires et les sauts de ligne dans l’analyse.",
      "Examinez les points de code, les lignes, les colonnes, les catégories et la visualisation. Déterminez si chaque caractère est intentionnel avant de le supprimer."
    ],
    "exampleResult": "Il y a 1 U+200B ZERO WIDTH SPACE entre user et Name. La chaîne ressemble à userName, mais l’original contient un caractère supplémentaire.",
    "limitations": [
      "Jusqu’à 512 KiB et 1 000 éléments détectés affichés. Cet outil diagnostique le texte sans le corriger automatiquement. Les caractères de liaison et les marques de direction peuvent être intentionnels dans les langues ou les emoji."
    ],
    "exampleInput": "user​Name"
  },
  "json-diff": {
    "introduction": "Comparez la structure et les valeurs JSON sans tenir compte des espaces ni de l’ordre des clés des objets. Les valeurs ajoutées, supprimées et modifiées sont repérées par des chemins JSON Pointer.",
    "steps": [
      "Saisissez le JSON avant et après dans les deux champs. Les marqueurs A: et B: de l’exemple séparent les entrées et ne font pas partie du JSON.",
      "Examinez le type et le chemin de chaque modification. Les structures et valeurs identiques sont signalées comme égales même si la mise en forme diffère."
    ],
    "exampleResult": "/count passe de 1 à 2 et /tag est ajouté avec la valeur new. Le déplacement de la clé active ne crée pas de différence, car sa valeur est inchangée.",
    "limitations": [
      "Chaque entrée est limitée à 512 KiB et à une profondeur de 64. L’ordre des tableaux compte. Les clés en double et les nombres perdant de la précision sont refusés ; atteindre la limite de modifications produit un résultat partiel signalé comme tel."
    ],
    "exampleInput": "A:\n{\"count\":1,\"active\":true}\n\nB:\n{\"active\":true,\"count\":2,\"tag\":\"new\"}"
  },
  "json-format": {
    "introduction": "Validez la syntaxe JSON et produisez une sortie lisible avec indentation ou une sortie compacte. L’outil modifie la mise en forme tout en préservant les clés et les valeurs.",
    "steps": [
      "Collez du JSON ou ouvrez un fichier UTF-8.",
      "Choisissez une indentation de 2, 4 ou 8 espaces, ou sélectionnez Compacter. Examinez la sortie formatée, puis copiez-la ou téléchargez-la."
    ],
    "exampleResult": "Avec une indentation de 2 espaces, name, scores et active sont affichés avec des sauts de ligne et une indentation. Compacter supprime les espaces inutiles en préservant l’ordre des tableaux et les valeurs.",
    "limitations": [
      "Jusqu’à 512 KiB et une profondeur de 64. Les clés en double et les nombres perdant de la précision sont refusés. Les commentaires JSONC et les virgules finales ne sont pas pris en charge."
    ],
    "exampleInput": "{\"name\":\"Ada\",\"scores\":[98,99],\"active\":true}"
  },
  "contrast": {
    "introduction": "Calculez le rapport de contraste entre le premier plan et l’arrière-plan et comparez-le aux seuils WCAG 2.x. L’aperçu permet d’examiner la paire de couleurs sélectionnée.",
    "steps": [
      "Saisissez les couleurs du texte et de l’arrière-plan en hexadécimal sur 3 ou 6 chiffres, par exemple #000000. L’exemple utilise du texte noir sur fond blanc.",
      "Examinez le rapport et les résultats pour le texte normal, le grand texte et les composants d’interface. Modifiez ou permutez les couleurs pour recalculer."
    ],
    "exampleResult": "Le noir et le blanc ont un rapport de contraste de 21:1. Il respecte les seuils AA et AAA pour le texte normal et le grand texte, ainsi que le seuil pour les composants d’interface.",
    "limitations": [
      "Couleurs sRGB hexadécimales opaques uniquement. La transparence, les images d’arrière-plan et les dégradés ne sont pas modélisés. Cette seule vérification ne suffit pas à établir une conformité globale en matière d’accessibilité."
    ],
    "exampleInput": "#000000\n#FFFFFF"
  },
  "har": {
    "introduction": "Lisez un HAR exporté depuis les DevTools du navigateur pour examiner les statuts HTTP, les regroupements par hôte ou type de média et les requêtes lentes. L’outil analyse localement le trafic enregistré.",
    "steps": [
      "Collez le JSON HAR ou ouvrez un fichier HAR en UTF-8. Cet exemple contient des données synthétiques avec une seule requête.",
      "Examinez les nombres de requêtes, les erreurs HTTP, les octets de réponse connus et les durées. Alternez entre les regroupements par hôte et par type de média."
    ],
    "exampleResult": "L’unique requête est comptée comme une erreur HTTP 503. Sa durée enregistrée est de 250 ms et sa taille de réponse connue est de 120 octets : headersSize plus bodySize.",
    "limitations": [
      "Jusqu’à 16 MiB et 100 000 entrées. Les URL enregistrées ne sont jamais appelées. Les tailles et durées inconnues restent inconnues. La somme des durées de requêtes simultanées n’est pas le temps de chargement de la page."
    ],
    "exampleInput": "{\"log\":{\"version\":\"1.2\",\"entries\":[{\"request\":{\"method\":\"GET\",\"url\":\"https://example.test/api\"},\"response\":{\"status\":503,\"headersSize\":100,\"bodySize\":20,\"content\":{\"mimeType\":\"application/json\"}},\"time\":250}]}}"
  },
  "env": {
    "introduction": "Comparez deux configurations .env par clé pour repérer les valeurs modifiées, les clés manquantes, les définitions en double et les lignes mal formées. Les valeurs sont masquées dans le tableau par défaut.",
    "steps": [
      "Saisissez .env A et .env B. Les marqueurs A: et B: de l’exemple séparent les entrées et doivent être omis.",
      "Examinez les clés différentes et les diagnostics. Vous pouvez afficher les valeurs ou inclure les clés inchangées."
    ],
    "exampleResult": "LOG_LEVEL passe de debug à info. OLD_FLAG est uniquement dans A, et CACHE uniquement dans B. APP_NAME est inchangé et n’apparaît pas dans la vue des modifications par défaut.",
    "limitations": [
      "Chaque entrée accepte jusqu’à 256 KiB, 10 000 lignes et 2 000 définitions. Aucune substitution de variable ou de commande n’est exécutée ; la dernière définition valide prévaut. D’autres implémentations de dotenv peuvent différer. La copie et le téléchargement incluent les valeurs masquées."
    ],
    "exampleInput": "A:\nAPP_NAME=demo\nLOG_LEVEL=debug\nOLD_FLAG=true\n\nB:\nAPP_NAME=demo\nLOG_LEVEL=info\nCACHE=true"
  },
  "url": {
    "introduction": "Examinez le schéma, l’hôte, le chemin et le fragment d’une URL, puis modifiez individuellement ses paramètres. L’éditeur conserve les clés en double et l’ordre des entrées tout en affichant l’URL résultante.",
    "steps": [
      "Saisissez une URL absolue contenant un schéma et un hôte. L’outil n’ouvre pas le site de destination.",
      "Examinez les composants, puis modifiez, ajoutez ou supprimez les clés et valeurs des paramètres. Copiez l’URL obtenue lorsque vous êtes prêt."
    ],
    "exampleResult": "L’hôte est example.test, le chemin est /search et le fragment est results. tag possède deux entrées, vue et rust ; q devient hello world car + se décode en espace.",
    "limitations": [
      "Jusqu’à 16 KiB et 200 paramètres. L’analyseur d’URL standard peut normaliser l’adresse. L’éditeur encode les espaces en + et les signes plus littéraux en %2B, et omet les segments & vides. Aucune requête n’est envoyée à l’URL."
    ],
    "exampleInput": "https://example.test/search?tag=vue&tag=rust&q=hello+world#results"
  },
  "shortcuts": {
    "introduction": "Recherchez les raccourcis par défaut documentés des applications dans un dictionnaire local, à partir d’une combinaison ou d’une séquence de touches. Filtrez par système, application et action, puis examinez le contexte et les sources de chaque raccourci.",
    "steps": [
      "Saisissez un raccourci dans le champ manuel, ou placez le focus dans le champ de capture et appuyez sur les touches. Séparez les frappes successives par then ; jusqu’à 4 frappes sont prises en charge.",
      "Choisissez un système et une application, puis une correspondance exacte ou une séquence contenue. Pour chaque résultat, examinez l’action, les conditions de focus, le périmètre de la documentation et la source."
    ],
    "exampleResult": "Avec Windows, Visual Studio Code et la correspondance exacte sélectionnés, cet exemple trouve le raccourci en deux frappes permettant d’ajouter des commentaires de ligne dans l’éditeur. Appuyez sur Ctrl+K puis Ctrl+C ; K et C ne sont pas enfoncés ensemble.",
    "limitations": [
      "Cet outil ne détecte pas les applications en cours d’exécution ni les processus utilisant une touche. L’absence de résultat dans le dictionnaire ne prouve pas qu’un raccourci est inutilisé ou sans conflit. Les réglages personnalisés, versions, focus et dispositions de clavier peuvent modifier le comportement.",
      "Les touches ne sont capturées que lorsque le champ dédié a le focus. Tab déplace le focus et Échap quitte la capture. Saisissez manuellement les touches réservées par le système ou le navigateur. Ctrl et Command sont des modificateurs distincts."
    ],
    "exampleInput": "Ctrl+K then Ctrl+C"
  },
  "explain": {
    "introduction": "Lisez la sortie PostgreSQL EXPLAIN FORMAT JSON pour examiner les nœuds du plan, les lignes estimées et réelles, ainsi que les durées enregistrées. Aucun SQL n’est exécuté et aucune connexion à une base de données n’est établie.",
    "steps": [
      "Collez un JSON EXPLAIN existant. Les lignes réelles et les durées sont disponibles lorsque la sortie d’origine inclut des données ANALYZE.",
      "Examinez la liste des nœuds, avec un filtre facultatif par type de nœud ou nom de relation. Comparez les estimations aux lignes réelles."
    ],
    "exampleResult": "Il y a un nœud Seq Scan pour users. Il estime 1 000 lignes et enregistre 10 lignes réelles par boucle, soit un rapport réel / estimé de 0,01. Le temps d’exécution enregistré est de 0,3 ms.",
    "limitations": [
      "Jusqu’à 512 KiB, profondeur 64, 20 instructions et 1 000 nœuds. Actual Rows et les temps des nœuds sont des moyennes par boucle. Les temps des nœuds parents incluent ceux de leurs enfants ; les temps des nœuds ne sont donc jamais additionnés."
    ],
    "exampleInput": "[{\"Plan\":{\"Node Type\":\"Seq Scan\",\"Relation Name\":\"users\",\"Plan Rows\":1000,\"Actual Rows\":10,\"Actual Loops\":1,\"Actual Total Time\":0.2},\"Execution Time\":0.3}]"
  },
  "html-accessibility": {
    "introduction": "Vérifie un fragment ou un document HTML pour détecter un ensemble restreint de problèmes d'accessibilité courants. Le balisage est analysé dans un modèle détaché ; les scripts ne sont pas exécutés et l'entrée n'est pas insérée dans la page.",
    "steps": [
      "Collez un fragment ou un document HTML, ou chargez l'exemple. Les entrées volumineuses attendent brièvement avant l'analyse automatique ; vous pouvez appliquer ou annuler l'analyse.",
      "Examinez le décompte des règles, chaque emplacement d'élément ou d'ID, ainsi que l'exemple de balisage recommandé. Mettez à jour la source et relancez l'analyse.",
      "Utilisez les résultats comme liste de contrôle lors de la révision. Vérifiez la page finale avec une technologie d'assistance et un processus complet d'accessibilité."
    ],
    "exampleInput": "<main>\n  <h1>Profile</h1>\n  <h3>Contact</h3>\n  <img src=\"/portrait.png\">\n  <label for=\"email\">Email</label><input id=\"email\">\n  <button></button>\n</main>",
    "exampleResult": "L'analyse signale le niveau h2 sauté, l'image sans attribut alt et le bouton sans nom. L'étiquette Email explicitement associée est acceptée.",
    "limitations": [
      "Il s'agit d'une heuristique statique et non d'un résultat de conformité WCAG. Elle vérifie un ensemble limité de motifs HTML et ne calcule ni les noms accessibles du navigateur, ni la visibilité calculée, ni le CSS externe, ni les pseudo-éléments, ni le contenu généré.",
      "L'entrée est limitée à 64 KiB ; au maximum 10 000 éléments sont analysés et 500 lignes de résultats sont retournées. Les résultats plafonnés sont marqués comme incomplets. L'entrée reste en mémoire et n'est ni envoyée, ni enregistrée, ni exécutée, ni placée dans une URL."
    ]
  },
  "pkce": {
    "introduction": "Générez des paires verifier/challenge S256 et un state facultatif, ou vérifiez localement un verifier existant.",
    "steps": [
      "Choisissez Générer, définissez une longueur de verifier et éventuellement une longueur de state, puis générez une nouvelle paire. Copiez chaque champ séparément si nécessaire.",
      "Pour vérifier un verifier existant, sélectionnez cette opération et collez-le, ou chargez l'exemple de test RFC public. Le challenge S256 se met à jour immédiatement."
    ],
    "exampleInput": "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk",
    "exampleResult": "code_challenge: E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM ; code_challenge_method: S256",
    "limitations": [
      "S256 uniquement. Verifier : 43–128 caractères ASCII non réservés ; les chaînes générées utilisent l'alphabet base64url. State : omis ou 16–128 caractères (politique de cet outil). Une paire par action ; hachage d'au plus 128 octets, délai d'expiration de cinq secondes.",
      "La génération utilise Web Crypto dans un contexte sécurisé. Annuler rejette le résultat ; le calcul de condensat natif sous-jacent ne peut pas être interrompu. Les modifications, l'effacement, la navigation et le rechargement suppriment les valeurs. Aucune requête OAuth ni export automatique ; aucune entrée dans les URL, le stockage ou les requêtes.",
      "Conservez le verifier confidentiel et générez une nouvelle paire pour chaque requête. Votre client OAuth doit lier et comparer le state renvoyé. Cet outil n'effectue pas d'autorisation.",
      "L'exemple RFC est une donnée de test publique. Ne l'utilisez jamais comme secret."
    ]
  }
} satisfies Record<ToolId, ToolGuide>;
