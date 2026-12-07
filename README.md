# ArtificialInquiries_1 — « Draw It Like You See It »

Transformation en outil numérique de l'**exercice 1** du vademecum *Artificial Inquiries: A Vademecum for Workers in the Age of AI* (Alcaras, Ricci, Prinetti, de Vries, médialab Sciences Po, 2025 — [https://hal.science/hal-05327878](https://hal.science/hal-05327878)).

**Page en ligne : [https://artificialinquiries1.vercel.app/](https://artificialinquiries1.vercel.app/)** (l'ancienne adresse [https://antoinejarnoux.github.io/ArtificialInquiries_1/response.html](https://antoinejarnoux.github.io/ArtificialInquiries_1/response.html) y renvoie).

---

## 1. L'exercice

**Bloc 01 — Qualifying, exercice 1 (p. 6-7).** C'est le premier exercice du livre : avant de documenter son usage des LLM, on fixe sa représentation de départ.

Sur papier, la page contient :

- **deux carrés à dessiner**, de tête, sans faire de recherche :
  1. à quoi ressemble un LLM (comment on imagine son fonctionnement) ;
  2. à quoi ressemble son environnement de travail ;
- **une question écrite** : « En quelques mots, que fais-tu ? ».

L'intérêt est de **comparer les deux dessins** : est-ce que le LLM apparaît dans le dessin du travail ? Qu'est-ce qui revient dans les deux ?

## 2. Pourquoi un outil numérique

Sur papier, on n'a qu'une page et on ne la refait pas. En numérique :

- on peut **refaire l'exercice à plusieurs moments** (avant les autres exercices, après un bloc, à la fin de l'enquête) et voir comment sa vision évolue ;
- les réponses sont **enregistrées dans la base Omeka S commune du cours**, avec le vocabulaire commun `artinq`, à côté de celles des autres exercices ;
- on peut **regarder les réponses des autres** et comparer.

## 3. Utiliser la page

### Se connecter

On arrive sur l'écran de connexion. Trois boutons, rien à remplir :

| Méthode | Ce qui se passe |
|---|---|
| **GitHub** | page « Authorize » de GitHub, puis retour sur l'exercice |
| **Google** | choix du compte Google, puis retour sur l'exercice |
| **Université Paris 8 (CAS)** | page de connexion de la fac, puis retour sur l'exercice |
| **Sans compte** (lien « Voir les réponses sans compte ») | lecture seule : on voit les réponses de tout le monde |

Une fois connecté, on peut faire l'exercice, relire, modifier et supprimer **ses** réponses, et regarder celles des autres. Sans compte, rien n'est créé dans la base.

### Participant commun, enquête, exercices liés

Le parcours après la connexion :

1. **Participant commun** : la page cherche le `Participant` de la personne dans **tous les formats** de la base, et le reprend s'il existe ; elle n'en crée un que si la personne n'existe nulle part :
   - format commun de l'[item 381](https://humanum-p8.fr/omk_artificialinquiries/admin/item/381) : `foaf:account` = identifiant de connexion (pour Google : le numéro du compte **ou** l'e-mail, car les exercices n'utilisent pas tous le même), `foaf:accountServiceHomepage` = service (`GitHub`, `Google` ou `CAS paris 8`) ;
   - ancien format de l'exercice 1 : `artinq:fournisseur` + `artinq:identifiant` (la fiche reçoit alors `foaf:account` et le service, pour que les autres exercices la retrouvent) ;
   - format de l'exercice 5 : `artinq:compteGithub`.

   Une fiche créée l'est au format commun : titre « identifiant - service ».
2. **Mes enquêtes** : on choisit une de ses enquêtes ou on en crée une, au même format que l'[item 380](https://humanum-p8.fr/omk_artificialinquiries/admin/item/380) : « Enquête faite par … le jj-mm-aaaa », `artinq:hasParticipant` = son participant.
3. **Enquête en cours** : la liste de tous les exercices de la base, chacun **fait** ou **à faire** dans cette enquête, avec un lien vers sa page. Les **exercices liés** à l'exercice 1 sont marqués.
4. **Exercice 1** : chaque passation enregistrée est reliée à l'enquête en cours (`dcterms:isPartOf`).

L'enquête et la langue passent dans l'adresse (`?enquete=380&lang=fr`) : les liens vers les autres exercices les transmettent, et un lien venu d'un autre exercice ouvre directement l'exercice 1 dans cette enquête (si c'est bien une enquête de la personne connectée).

**Exercices liés à l'exercice 1** (`dcterms:relation` sur l'item « Exercice 1 ») :

| Exercice | Responsable | Pourquoi |
|---|---|---|
| 2.a « All the Things You Do » | [lalaoui-imene](https://github.com/lalaoui-imene/ArtificialInquiries_2.a) | la question « que fais-tu ? » rejoint la liste des tâches |
| 2.b « All the Things You Could Do » | [FarisGue](https://github.com/FarisGue/ArtificialInquiries_2.b) | ce qu'on pourrait faire avec un LLM, à partir de son travail |
| 3.a « Rough Impressions » | [leiticia44](https://github.com/leiticia44/ArtificialInquiries_3.a) | premières impressions sur son usage, aussi possibles en croquis |
| 5 « Subtracting the Machine » | [lakabhakima45-cmd](https://github.com/lakabhakima45-cmd/ArtificialInquiries_5) | la façon de se représenter la machine et son rôle |
| 11 « Tracking Shifts » | [tasnimhassan](https://github.com/tasnimhassan/ArtificialInquiries_11) | comparer ses réponses dans le temps (refaire les dessins) |

Le vademecum ne donne pas de lien explicite depuis l'exercice 1 : ces liens sont thématiques.

### Langues

La page est en **15 langues** (menu en haut, langue du navigateur par défaut, ou `?lang=xx`) : anglais (termes du vademecum), français (ma traduction), espagnol, allemand, italien, portugais, néerlandais, polonais, russe, turc, arabe (de droite à gauche), hindi, chinois, japonais, coréen. Les textes sont dans [i18n.js](i18n.js). Le titre, le bloc, la consigne de l'exercice et ses 3 questions sont aussi dans la base, avec une valeur par langue (balises `@en`, `@fr`…). Les traductions autres que l'anglais et le français sont à faire relire par des locuteurs natifs.

### Pour les autres exercices (convention commune)

Pour que le tableau de l'enquête marque un exercice comme fait, et qu'on passe d'un exercice à l'autre sans perdre l'enquête :

- **participant** : chercher, sinon créer, le `Participant` par `foaf:account` + `foaf:accountServiceHomepage` (mêmes noms de service : `GitHub`, `Google`, `CAS paris 8`) ;
- **enquête** : lire `?enquete=…` (et `?lang=…`) dans l'adresse de sa page ;
- **réponses** : relier l'élément principal de sa réponse à l'enquête (`dcterms:isPartOf` → l'enquête) et à son exercice (`artinq:porteSur` → l'item « Exercice … ») ;
- **liens** : ajouter `dcterms:relation` vers l'item « Exercice 1 » sur son propre item « Exercice ».

### Où sont les secrets

- **Aucun secret dans la page.** La clé API Omeka et le secret GitHub sont des variables d'environnement Vercel, lues seulement par les relais (`api/`).
- **Chaque connexion est vérifiée côté serveur** : le relais GitHub échange le code avec le secret, le relais Google fait vérifier le jeton par Google, le relais CAS vérifie le ticket auprès du CAS de Paris 8. Ensuite il remet à la page un **jeton de session signé** (12 h, gardé seulement dans l'onglet).
- **Le relais `api/omk` écrit avec la clé de Vercel seulement si la page montre une session valide**, et seulement :
  - des éléments des modèles « Ex1 … », son propre participant commun (une seule fois) et ses propres enquêtes ;
  - chaque élément reçoit `dcterms:creator` = `fournisseur:identifiant` de la personne connectée (par exemple `github:AntoineJarnoux`) ;
  - on ne modifie ou supprime que ses propres éléments (et leurs images) ;
  - `foaf:account`, `artinq:hasParticipant` et `dcterms:isPartOf` ne peuvent désigner que soi-même, son participant et ses enquêtes ;
  - on ne peut créer un participant que si la personne n'en a aucun, dans aucun format ; on peut ajouter `foaf:account` et le service à sa propre fiche ;
  - seul l'auteur de l'exercice (`EX1_AUTHORS`, par défaut `github:AntoineJarnoux`) peut mettre à jour l'item « Exercice 1 » et ses questions (bouton « Mettre à jour la fiche dans Omeka » sur l'écran de l'enquête : traductions et exercices liés).
- **Lecture** : sans clé, seulement les éléments publics.
- **« Se déconnecter »** oublie la session. Après une connexion CAS, la page ferme aussi la session du CAS de Paris 8 (`/cas/logout`).
- **Si le relais ne répond plus**, la page le dit ; si c'est la base commune qui ne répond pas, le relais le dit aussi.

### Fonctionnalités

| Fonction | Détail |
|---|---|
| Dessin | 2 carrés, 5 couleurs, gomme ; souris, doigt ou stylet |
| Annuler / effacer | par carré : dernier trait, ou tout |
| Question écrite | « En quelques mots, que fais-tu ? » |
| Moment | avant les autres exercices, après le bloc 02, 03 ou 04, à la fin de l'enquête |
| Enquêtes | choisir ou créer l'enquête en cours ; tableau des exercices faits / à faire, avec lien vers chacun |
| Exercices liés | marqués dans le tableau et rappelés sous les réponses (2.a, 2.b, 3.a, 5, 11) |
| Langues | 15 langues, arabe de droite à gauche |
| Mes réponses | menu « Afficher » : mes réponses de cette enquête, toutes mes réponses, ou celles de tout le monde (sans bouton Modifier ni Supprimer) |
| Exercice en cours | en haut : « Enquête : … › Exercice en cours : Exercice 1 — … » ; « Tu es ici » dans le tableau de l'enquête |
| Traitements longs | fenêtre d'information pendant la connexion, l'enregistrement (avec pourcentage), le chargement des dessins, la suppression, la création d'une enquête |
| Dictée orale | bouton « Dicter » pour la réponse écrite, dans la langue de la page (Chrome, Edge, Safari ; caché dans Firefox, qui ne le gère pas) |
| Documentation | bouton « Documentation » : vademecum, ce README, diagramme de classes, fiche de l'exercice dans la base, API Omeka S |
| Modifier / supprimer | seulement par le participant qui a fait l'exercice (le relais vérifie l'auteur de chaque élément) |
| CRUD | **C**réer (Faire l'exercice), **R**elire (liste), **M**odifier (redessiner, changer la phrase), **S**upprimer (avec confirmation) |

## 4. Solutions techniques

### Architecture

```mermaid
flowchart LR
    U(["Participant"]) --> P["response.html<br/>artificialinquiries1.vercel.app"]
    GP["ancienne adresse<br/>GitHub Pages"] -.->|"renvoie"| P
    subgraph V["Vercel (même adresse) — secrets : clé Omeka, secret GitHub"]
        P
        R1["Relais api/omk<br/>écrit avec la clé, règles « Ex1 »"]
        R2["Relais api/cas"]
        R3["Relais api/github"]
        R4["Relais api/google"]
    end
    R2 & R3 & R4 -.->|"jeton de session signé"| P
    P -->|"API Omeka S + session"| R1
    R1 --> O[("Base Omeka S commune<br/>humanum-p8.fr")]
    P -->|"ticket CAS"| R2
    R2 --> C["CAS Paris 8"]
    P -->|"code GitHub"| R3
    R3 --> G["GitHub OAuth"]
    P -->|"jeton Google"| R4
    R4 --> GG["Google (tokeninfo)"]
```

- **Page** : HTML / CSS / JavaScript sans framework, dans `response.html`, avec les textes des 15 langues dans `i18n.js`. Vercel la sert à la racine du site (`vercel.json` : `/` → `response.html`), donc on arrive directement sur l'écran de connexion. `.vercelignore` fait que Vercel ne publie que la page, `i18n.js`, les relais et `lib/`. L'ancienne page GitHub Pages renvoie vers Vercel.
- **Pourquoi des relais** : la base commune n'envoie pas d'en-tête CORS, et les secrets ne doivent pas être dans la page. Les fonctions Vercel du dossier `api/`, à la même adresse que la page, font les appels côté serveur. Elles n'acceptent que la page de ce dépôt (et `localhost` pour les tests), et ne relaient que la base commune.
  - `api/omk.mjs` : lit la base (sans clé) ; écrit avec la clé de Vercel (`OMEKA_KEY_IDENTITY`, `OMEKA_KEY_CREDENTIAL`) pour une session valide, avec les règles ci-dessus.
  - `api/github.mjs` : échange le code GitHub contre un jeton avec le secret de l'application OAuth (`GITHUB_CLIENT_SECRET`), lit le nom public et renvoie la session. L'adresse de retour déclarée chez GitHub est restée l'ancienne page GitHub Pages, qui renvoie aussitôt vers Vercel avec le code.
  - `api/google.mjs` : fait vérifier le jeton Google (`tokeninfo`), contrôle qu'il a été émis pour notre Client ID, et renvoie la session.
  - `api/cas.mjs` : vérifie le ticket du CAS de Paris 8 (`serviceValidate`) et renvoie la session.
  - `lib/session.mjs` : fabrique et vérifie le jeton de session (HMAC-SHA256 avec `SESSION_SECRET`, ou à défaut `GITHUB_CLIENT_SECRET`).
  - `lib/accounts.mjs` : noms de service du participant commun et auteurs de l'exercice.
- **Dessin** : Canvas 2D + Pointer Events (souris, doigt, stylet). Chaque trait est gardé comme `{outil, couleur, epaisseur, points[]}`, ce qui permet d'annuler et de redessiner.

### Les données dans Omeka S

- Le modèle est décrit dans **[diagram_class.md](diagram_class.md)**.
- Vocabulaire commun `artinq` ([artificial_inquiries.ttl](artificial_inquiries.ttl) en reprend les termes utilisés) et 7 modèles de ressource **« Ex1 … »** ([resource-template/](resource-template/)).
- Un participant = 1 item `Participant` commun à tous les exercices (format de l'item 381) ; une enquête = 1 item `Enquete` (format de l'item 380).
- Une passation = 1 item `Passation`, relié à son `Participant`, à l'item « Exercice 1 », à ses 3 réponses et à l'enquête en cours (`dcterms:isPartOf`). Un dessin = 1 item `ReponseDessin` avec son image PNG (média) et un item `Trait` par trait (les points sont dans `artinq:points`, en JSON).
- Chaque élément écrit par la page porte `dcterms:creator` = `fournisseur:identifiant` de son auteur : c'est ce que le relais vérifie avant une modification ou une suppression.
- Si un modèle « Ex1 … » manque, la page le crée (le relais n'accepte que les modèles « Ex1 … » absents).

## 5. Structure du dépôt

```
ArtificialInquiries_1/
├── response.html              la page (interface + CRUD)
├── i18n.js                    textes de la page en 15 langues
├── vercel.json                la racine du site Vercel affiche response.html
├── .vercelignore              Vercel ne publie que la page et api/
├── api/
│   ├── omk.mjs                relais de l'API Omeka S : lecture, et écriture avec la clé de Vercel (règles « Ex1 »)
│   ├── github.mjs             connexion GitHub OAuth → session
│   ├── google.mjs             connexion Google (jeton vérifié par Google) → session
│   └── cas.mjs                connexion CAS Paris 8 (ticket vérifié) → session
├── lib/
│   ├── session.mjs            jeton de session signé, partagé par les relais
│   └── accounts.mjs           participant commun (noms de service) et auteurs de l'exercice
├── resource-template/         les 7 modèles « Ex1 … » (export Omeka S)
├── artificial_inquiries.ttl   termes du vocabulaire artinq utilisés
├── diagram_class.md           diagramme de classes Mermaid
├── cas/validate.php           ancien relais CAS pour un Omeka local (XAMPP)
├── omk.sql                    export de la base locale de développement
└── README.md
```

## 6. Mise en place (pour refaire le déploiement)

1. **Vercel** : importer le dépôt (préréglage « Other »). La page est servie à la racine `https://<projet>.vercel.app/` et les fichiers de `api/` deviennent les relais `https://<projet>.vercel.app/api/...`. Variables d'environnement (Settings → Environment Variables) : `OMEKA_KEY_IDENTITY` et `OMEKA_KEY_CREDENTIAL` (clé API du compte qui écrit dans la base commune), `GITHUB_CLIENT_SECRET`, et si on veut `SESSION_SECRET` (sinon le secret GitHub sert aussi à signer les sessions) et `EX1_AUTHORS` (comptes autorisés à mettre à jour la fiche de l'exercice, par défaut `github:AntoineJarnoux`). Puis « Redeploy ».
2. **GitHub Pages** sur la branche `main` (racine) : garde l'ancienne adresse, qui renvoie vers Vercel (script en tête de `response.html`).
3. **GitHub OAuth** : créer une application OAuth (GitHub → Settings → Developer settings → OAuth Apps) avec comme *callback URL* l'adresse GitHub Pages de `response.html` (`GITHUB_CALLBACK` dans la page, `REDIRECT_URI` dans `api/github.mjs`), mettre son Client ID dans `response.html` (`DEFAULTS.github`) et `api/github.mjs`, et son secret dans la variable Vercel `GITHUB_CLIENT_SECRET`.
4. **Google** : un Client ID OAuth « Application Web » avec l'origine `https://<projet>.vercel.app` dans « Origines JavaScript autorisées », dans `DEFAULTS.google`.

## 7. Tests

La page a été testée de bout en bout sur un Omeka S 4.2.1 de test, avec les relais, un faux CAS et un faux GitHub / Google (63 vérifications, plus 6 pour l'adresse Vercel) :

- écran de connexion : GitHub, Google, l'université et le lien « sans compte », aucun champ à remplir ;
- sans compte : lecture seule de toutes les réponses, rien de créé dans la base ;
- connexion GitHub, Google et CAS (avec annulation, code refusé, jeton Google d'une autre application) ;
- Create, Read, Update et Delete (avec les images et les traits), tout étiqueté par le relais ;
- règles du relais : écriture refusée sans session ou avec une session inventée, hors modèles « Ex1 », pour un participant au nom de quelqu'un d'autre, sur l'item « Exercice », ou sur la réponse (ou l'image) de quelqu'un d'autre ; message clair si la clé n'est pas réglée sur Vercel ;
- participant commun : repris dans tous les formats (ancien format de l'exercice 1 sans auteur, format de l'exercice 5, fiche Google créée par un autre exercice avec l'e-mail, participant CAS créé « par un autre exercice »), aucune nouvelle fiche dans ces cas, doublon refusé par le relais ;
- fenêtre d'information pendant l'enregistrement, fil d'Ariane et « Tu es ici », bouton Documentation, dictée orale (avec une fausse reconnaissance vocale) ;
- enquêtes : création au format de l'item 380, choix, tableau fait / à faire, passation reliée à l'enquête, `?enquete=` d'une autre personne refusé, lien venu d'un autre exercice ;
- fiche de l'exercice : 15 langues et 5 exercices liés écrits par l'auteur, refusés pour un autre compte ;
- langues : français par défaut pour un navigateur français, `?lang=en`, arabe de droite à gauche, changement de langue pendant l'exercice ;
- adresse Vercel : écran de connexion à la racine, renvoi depuis github.io, retour GitHub, CAS, lien `?enquete=…&lang=en` depuis un autre exercice.

**Avec le vrai CAS de Paris 8** (`cas.univ-paris8.fr`), le 24/11/2026 :

| Étape | Résultat |
|---|---|
| « Se connecter avec l'université » | la page de connexion du CAS s'ouvre et accepte l'adresse de `response.html` comme service |
| Vérification du ticket par le relais `api/cas` | le relais interroge bien le vrai CAS : un faux ticket est refusé (`INVALID_TICKET`, « le ticket … est inconnu ») |
| Déconnexion | `/cas/logout?service=…` ferme la session du CAS et renvoie sur `response.html` |

## 8. Références

- Alcaras G., Ricci D., Prinetti T., de Vries Z. (2025). *Artificial Inquiries*. Éditions Annexes / médialab Sciences Po. [https://hal.science/hal-05327878](https://hal.science/hal-05327878)
- API Omeka S : [https://omeka.org/s/docs/developer/api/](https://omeka.org/s/docs/developer/api/)
- Mermaid, diagramme de classes : [https://mermaid.js.org/syntax/classDiagram.html](https://mermaid.js.org/syntax/classDiagram.html)
