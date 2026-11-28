# API REST – Gestion de bibliothèque

## 1. Présentation du projet

Ce projet consiste à développer une API REST de gestion de bibliothèque en utilisant Node.js, Express.js, MongoDB et Mongoose.

L'objectif principal est de faciliter la gestion des livres à travers un service backend permettant aux utilisateurs d'effectuer différentes opérations de manière sécurisée.

L'API permet :

- L'inscription et la connexion des utilisateurs.
- L'authentification sécurisée avec JWT.
- L'ajout de nouveaux livres.
- La consultation de la liste des livres.
- La consultation des détails d'un livre.
- La modification des informations d'un livre.
- La suppression d'un livre.
- La protection des opérations sensibles grâce à un middleware d'authentification.

## 2. Informations sur le projet

- **Nom de l'étudiante :** Feriel Haddad
- **Sujet choisi :** Gestion de bibliothèque
- **Type de projet :** API REST Backend
- **Technologie principale :** Node.js

## 3. Objectifs du projet

Les principaux objectifs de ce projet sont :

- Concevoir une API REST avec Node.js et Express.js.
- Créer et gérer une base de données MongoDB.
- Mettre en place un système d'inscription et de connexion.
- Sécuriser les mots de passe avec bcrypt.
- Utiliser JWT pour authentifier les utilisateurs.
- Protéger les routes sensibles avec un middleware.
- Réaliser les opérations CRUD sur les livres.
- Valider les données envoyées par les utilisateurs.
- Tester les fonctionnalités avec Postman.

## 4. Technologies utilisées

- **Node.js :** environnement d'exécution JavaScript côté serveur.
- **Express.js :** framework pour créer les routes et gérer les requêtes HTTP.
- **MongoDB :** système de gestion de base de données NoSQL.
- **Mongoose :** bibliothèque permettant de manipuler MongoDB.
- **bcrypt :** bibliothèque utilisée pour le hachage des mots de passe.
- **jsonwebtoken (JWT) :** gestion de l'authentification.
- **dotenv :** gestion des variables d'environnement.
- **CORS :** gestion des requêtes entre différentes origines.
- **Postman :** outil de test des API.

## 5. Architecture du projet

Le projet suit une architecture MVC (Model – View – Controller), adaptée à une API REST.

```text
bibliotheque-api/
│
├── Controllers/
│   ├── userController.js
│   └── bookController.js
│
├── Models/
│   ├── user.js
│   └── book.js
│
├── Routes/
│   ├── userRouter.js
│   └── bookRouter.js
│
├── middleware/
│   └── authMiddleware.js
│
├── db/
│   └── connect.js
│
├── .env.example
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
├── postman_collection.json
└── README.md
```

### Description des dossiers

- **Models :** définition des schémas User et Book.
- **Controllers :** gestion de la logique métier et des opérations CRUD.
- **Routes :** définition des endpoints de l'API.
- **Middleware :** vérification de l'authentification JWT.
- **db :** connexion à la base de données MongoDB.
- **index.js :** point d'entrée de l'application.

## 6. Modèles de données

### 6.1 Modèle User

Le modèle User représente les utilisateurs de l'application.

| Champ | Type | Description |
|---|---|---|
| _id | ObjectId | Identifiant unique généré automatiquement |
| name | String | Nom de l'utilisateur |
| email | String | Adresse email unique et valide |
| password | String | Mot de passe haché avec bcrypt |
| role | String | Rôle : user ou admin |
| createdAt | Date | Date de création |
| updatedAt | Date | Date de modification |

### 6.2 Modèle Book

Le modèle Book représente les livres enregistrés dans la bibliothèque.

| Champ | Type | Description |
|---|---|---|
| _id | ObjectId | Identifiant unique du livre |
| title | String | Titre du livre |
| author | String | Auteur du livre |
| category | String | Catégorie du livre |
| publicationYear | Number | Année de publication |
| available | Boolean | Disponibilité du livre |
| createdBy | ObjectId | Référence vers l'utilisateur ayant ajouté le livre |
| createdAt | Date | Date de création |
| updatedAt | Date | Date de modification |

### 6.3 Relations entre les modèles

La relation entre User et Book est de type un-à-plusieurs (1:N).

- Un utilisateur peut ajouter plusieurs livres.
- Chaque livre est associé à un seul utilisateur.
- Le champ `createdBy` permet d'établir cette relation à l'aide d'une référence ObjectId vers le modèle User.

## 7. Installation et démarrage

### 7.1 Prérequis

Avant de lancer le projet, il faut installer :

- Node.js
- npm
- MongoDB local ou MongoDB Atlas
- Postman

### 7.2 Installation des dépendances

Ouvrir le terminal dans le dossier du projet et exécuter :

```bash
npm install
```

### 7.3 Configuration des variables d'environnement

Créer un fichier `.env` à partir du fichier `.env.example` :

Sous Windows PowerShell :

```powershell
Copy-Item .env.example .env
```

Configurer ensuite les variables dans le fichier `.env` :

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=1h
```

**Important :** Le fichier `.env` contient des informations confidentielles et ne doit jamais être publié sur GitHub.

### 7.4 Démarrage du serveur

Pour démarrer le serveur en mode développement :

```bash
npm run dev
```

Ou en mode normal :

```bash
npm start
```

L'API est accessible à l'adresse suivante :

```text
http://localhost:3000
```

## 8. Endpoints de l'API

### 8.1 Authentification

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| POST | /users/register | Public | Inscription d'un utilisateur |
| POST | /users/login | Public | Connexion d'un utilisateur |
| GET | /users/profile | Protégé | Consultation du profil connecté |

### 8.2 Gestion des livres

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| POST | /books | Protégé | Ajouter un livre |
| GET | /books | Public | Consulter tous les livres |
| GET | /books/:id | Public | Consulter un livre par son identifiant |
| PUT | /books/:id | Protégé | Modifier un livre |
| DELETE | /books/:id | Protégé | Supprimer un livre |

**Remarque :** Les routes protégées nécessitent un token JWT valide transmis dans l'en-tête Authorization avec le préfixe Bearer.

## 9. Exemples d'utilisation avec Postman

### 9.1 Inscription

**Méthode :** POST

**Endpoint :**

```text
http://localhost:3000/users/register
```

**Body (JSON) :**

```json
{
  "name": "Sara Ben Ali",
  "email": "sara@example.com",
  "password": "123456"
}
```

### 9.2 Connexion

**Méthode :** POST

**Endpoint :**

```text
http://localhost:3000/users/login
```

**Body (JSON) :**

```json
{
  "email": "sara@example.com",
  "password": "123456"
}
```

Après une connexion réussie, l'API retourne un token JWT.

### 9.3 Accès aux routes protégées

Pour accéder aux routes protégées :

1. Ouvrir l'onglet Authorization dans Postman.
2. Choisir Bearer Token.
3. Coller le token obtenu après la connexion.
4. Envoyer la requête.

### 9.4 Ajouter un livre

**Méthode :** POST

**Endpoint :**

```text
http://localhost:3000/books
```

**Body (JSON) :**

```json
{
  "title": "Les Misérables",
  "author": "Victor Hugo",
  "category": "Roman",
  "publicationYear": 1862,
  "available": true
}
```

### 9.5 Consulter tous les livres

**Méthode :** GET

**Endpoint :**

```text
http://localhost:3000/books
```

Cette requête permet de récupérer la liste des livres enregistrés.

### 9.6 Consulter un livre par son identifiant

**Méthode :** GET

**Endpoint :**

```text
http://localhost:3000/books/ID_DU_LIVRE
```

Remplacer `ID_DU_LIVRE` par l'identifiant réel du livre.

### 9.7 Modifier un livre

**Méthode :** PUT

**Endpoint :**

```text
http://localhost:3000/books/ID_DU_LIVRE
```

**Body (JSON) :**

```json
{
  "available": false
}
```

### 9.8 Supprimer un livre

**Méthode :** DELETE

**Endpoint :**

```text
http://localhost:3000/books/ID_DU_LIVRE
```

Remplacer `ID_DU_LIVRE` par l'identifiant réel du livre.

## 10. Authentification et sécurité

L'API utilise un système d'authentification basé sur JWT.

Le fonctionnement est le suivant :

1. L'utilisateur crée un compte avec son nom, son email et son mot de passe.
2. Le mot de passe est haché avec bcrypt avant son enregistrement.
3. L'utilisateur se connecte avec son email et son mot de passe.
4. Le serveur vérifie les informations de connexion.
5. Le serveur génère un token JWT contenant l'identifiant de l'utilisateur.
6. Le client transmet le token dans l'en-tête Authorization.
7. Le middleware vérifie la validité et l'expiration du token.
8. L'utilisateur authentifié est associé à `req.user`.

Mesures de sécurité mises en place :

- Hachage des mots de passe avec bcrypt.
- Protection des mots de passe dans les réponses API.
- Authentification avec JWT.
- Vérification des tokens sur les routes protégées.
- Durée de validité limitée des tokens.
- Utilisation des variables d'environnement pour les informations confidentielles.
- Validation des données reçues.

## 11. Codes HTTP utilisés

| Code HTTP | Signification |
|---|---|
| 200 | Requête exécutée avec succès |
| 201 | Ressource créée avec succès |
| 400 | Données invalides |
| 401 | Authentification requise ou token invalide |
| 404 | Ressource ou route introuvable |
| 409 | Adresse email déjà utilisée |
| 500 | Erreur interne du serveur |

## 12. Tests réalisés avec Postman

Les fonctionnalités de l'API ont été testées avec Postman.

Les tests réalisés comprennent :

- Inscription d'un nouvel utilisateur.
- Vérification du refus d'une inscription avec un email déjà utilisé.
- Connexion avec des identifiants valides.
- Vérification du refus d'une connexion avec des identifiants incorrects.
- Consultation du profil sans token.
- Vérification du refus d'un accès avec un token invalide.
- Ajout d'un livre avec authentification.
- Vérification du refus d'ajout d'un livre sans token.
- Consultation de la liste des livres.
- Consultation d'un livre par son identifiant.
- Consultation d'un livre inexistant.
- Modification d'un livre avec des données valides.
- Vérification du refus d'une année de publication invalide.
- Suppression d'un livre.
- Vérification de la suppression avec une réponse 404.

Une collection Postman est fournie dans le dépôt sous le nom :

```text
postman_collection.json
```

## 13. Dépôt GitHub

Le code source du projet est disponible sur GitHub :

[API REST – Gestion de bibliothèque](https://github.com/ferielhaddad16-star/bibliotheque-api)

Le dépôt contient le code source, les modèles, les contrôleurs, les routes, le middleware, les fichiers de configuration et la documentation du projet.

## 14. Limites et améliorations possibles

Plusieurs fonctionnalités peuvent être ajoutées pour améliorer l'application :

- Gestion des emprunts et des retours de livres.
- Pagination des résultats.
- Recherche par titre, auteur ou catégorie.
- Filtrage et tri des livres.
- Gestion avancée des rôles et des autorisations.
- Ajout de tests automatisés.
- Documentation de l'API avec Swagger/OpenAPI.
- Ajout d'une fonctionnalité de réservation des livres.

## 15. Conclusion

Ce projet a permis de mettre en pratique les concepts fondamentaux du développement backend avec Node.js, Express.js et MongoDB.

Il a également permis de comprendre la création d'une API REST, la gestion des données avec Mongoose, l'authentification avec JWT, la sécurisation des mots de passe et la protection des routes.

L'application constitue une base fonctionnelle pour la gestion des livres d'une bibliothèque et peut être améliorée par l'ajout de nouvelles fonctionnalités.

---

**Réalisé par : Feriel Haddad**