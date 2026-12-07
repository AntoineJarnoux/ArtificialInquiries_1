# Diagramme de classes — Exercice 1 « Draw It Like You See It »

Modèle des données nécessaires pour gérer l'exercice : qui fait l'exercice, quand, et ce qu'il a dessiné et écrit. Les attributs et les liens utilisent les noms du vocabulaire commun `artinq`.

```mermaid
classDiagram
    direction TB

    class Participant {
        +String compte
        +String service
        +String pseudo
        +DateTime dateInscription
    }

    class Enquete {
        +String titre
    }

    class Exercice {
        +String numero
        +String titre [15 langues]
        +String bloc [15 langues]
        +String consigne [15 langues]
    }

    class Question {
        +int ordre
        +String libelle [15 langues]
        +TypeQuestion type
    }

    class TypeQuestion {
        <<enumeration>>
        DESSIN
        TEXTE
    }

    class Passation {
        +DateTime date
        +String moment
    }

    class Reponse {
        <<abstract>>
        +DateTime dateModification
    }

    class ReponseDessin {
        +Image png
        +ajouterTrait(Trait t)
        +annulerDernierTrait()
        +effacer()
    }

    class ReponseTexte {
        +String texte
    }

    class Trait {
        +Outil outil
        +String couleur
        +int epaisseur
    }

    class Outil {
        <<enumeration>>
        CRAYON
        GOMME
    }

    class Point {
        +float x
        +float y
    }

    Enquete "0..*" --> "1" Participant : a comme participant
    Participant "1" --> "0..*" Passation : réalise
    Passation "0..*" --> "0..1" Enquete : fait partie de
    Passation "0..*" --> "1" Exercice : porte sur
    Exercice "0..*" --> "0..*" Exercice : exercices liés
    Exercice "1" *-- "1..*" Question : a pour question
    Passation "1" *-- "1..*" Reponse : a pour réponse
    Reponse "0..*" --> "1" Question : répond à
    Reponse <|-- ReponseDessin
    Reponse <|-- ReponseTexte
    ReponseDessin "1" *-- "0..*" Trait : a pour trait
    Trait "1" *-- "1..*" Point : passe par
    Trait ..> Outil
    Question ..> TypeQuestion
```

## Lecture du diagramme

- Un **Participant** est **commun à tous les exercices de la base** : il est retrouvé par son `compte` (identifiant de connexion, ou e-mail Google) et son `service` (GitHub, Google ou CAS paris 8), au même format que l'item 381 de la base, ou par les formats plus anciens (`artinq:fournisseur` + `artinq:identifiant`, `artinq:compteGithub`). S'il existe déjà, l'exercice 1 le reprend ; il n'en crée un que si la personne n'existe nulle part.
- Une **Enquête** appartient à un participant (format de l'item 380). Elle regroupe les exercices qu'il fait : chaque passation de l'exercice 1 « fait partie » de l'enquête en cours. Un exercice est « fait » dans l'enquête quand un de ses éléments y est relié.
- Un **Participant** réalise plusieurs **Passations** de l'exercice. C'est ce qui permet de refaire l'exercice à différents moments et de comparer.
- Un **Exercice** est relié aux **exercices liés** (pour l'exercice 1 : 2.a, 2.b, 3.a, 5 et 11). Son titre, son bloc, sa consigne et ses questions sont dans la base en 15 langues (anglais du vademecum, traduction française, et 13 autres).
- Un **Exercice** contient ses **Questions**. Pour l'exercice 1 il y en a trois (tableau ci-dessous). Le modèle reste valable pour d'autres exercices du vademecum.
- Une **Passation** contient une **Réponse** par question. Une réponse est soit un **dessin**, soit un **texte** (héritage).
- Un **dessin** est une suite de **Traits** ; un trait a un outil, une couleur, une épaisseur et une suite de **Points**. Garder les traits (et pas seulement l'image) permet d'annuler et de redessiner une réponse quand on la modifie.

### Instances pour l'exercice 1

| Question | ordre | type | libellé |
|---|---|---|---|
| Q1 | 1 | DESSIN | À quoi ressemble un LLM ? |
| Q2 | 2 | DESSIN | À quoi ressemble ton environnement de travail ? |
| Q3 | 3 | TEXTE | En quelques mots, que fais-tu ? |

## Enregistrement dans Omeka S

Chaque classe est un item de la base commune, avec la classe `artinq` du même nom et le modèle de ressource « Ex1 … » :

| Classe | Modèle | Propriétés |
|---|---|---|
| Participant | aucun (comme l'item 381) | `dcterms:title` (« compte - service »), `foaf:account`, `foaf:accountServiceHomepage`, `artinq:pseudo`, `artinq:dateInscription` |
| Enquête | aucun (comme l'item 380) | `dcterms:title` (« Enquête faite par … le jj-mm-aaaa »), `artinq:hasParticipant` |
| Exercice | (item « Exercice 1 » de la base) | `artinq:numero`, `artinq:titre`, `artinq:bloc`, `artinq:consigne` (une valeur par langue, balise `@en`, `@fr`…), `artinq:aPourQuestion`, `dcterms:relation` (exercices liés) |
| Question | Ex1 Question | `artinq:ordre`, `artinq:libelle` (une valeur par langue), `artinq:type` |
| Passation | Ex1 Passation | `dcterms:title`, `artinq:date`, `artinq:moment`, `artinq:realiseePar`, `artinq:porteSur`, `artinq:aPourReponse`, `dcterms:isPartOf` (enquête) |
| ReponseDessin | Ex1 ReponseDessin | `dcterms:title`, `artinq:repondA`, `artinq:aPourTrait`, `artinq:dateModification` + l'image PNG en média |
| ReponseTexte | Ex1 ReponseTexte | `dcterms:title`, `artinq:repondA`, `artinq:texte`, `artinq:dateModification` |
| Trait | Ex1 Trait | `artinq:outil`, `artinq:couleur`, `artinq:epaisseur`, `artinq:points` |

Le relais ajoute à chaque item écrit `dcterms:creator` = `fournisseur:identifiant` de la personne connectée (par exemple `github:AntoineJarnoux`) : il ne laisse modifier ou supprimer un item qu'à son auteur. Les anciens participants « Ex1 Participant » (`artinq:fournisseur` + `artinq:identifiant`) reçoivent `foaf:account` et `foaf:accountServiceHomepage` à la connexion suivante de leur auteur : ils deviennent son participant commun.

Les **Points** d'un trait ne sont pas des items : ils sont dans `artinq:points`, en JSON (liste de couples `[x, y]` sur un carré de 900 × 900) :

```json
{ "artinq:outil": "CRAYON", "artinq:couleur": "#232a38", "artinq:epaisseur": 7,
  "artinq:points": "[[120.5,340.0],[131.2,338.4],[145.0,335.9]]" }
```
