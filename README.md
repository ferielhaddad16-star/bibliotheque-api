# API REST – Gestion de bibliothèque

## 1. Présentation

Ce projet consiste à développer une API REST de gestion de bibliothèque en utilisant Node.js, Express.js et MongoDB.

L'API permet :
- L'inscription et la connexion des utilisateurs.
- L'authentification sécurisée avec JWT.
- L'ajout, la consultation, la modification et la suppression des livres.
- La protection des opérations sensibles grâce à un middleware d'authentification.

## 2. Technologies utilisées

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- jsonwebtoken (JWT)
- dotenv
- Postman

## 3. Architecture du projet

Le projet suit une architecture MVC :

- Models : définition des schémas User et Book.
- Controllers : gestion de la logique métier.
- Routes : définition des endpoints de l'API.
- Middleware : vérification de l'authentification JWT.
- db : connexion à MongoDB.

## 4. Installation et démarrage

1. Installer Node.js.
2. Ouvrir le dossier du projet dans le terminal.
3. Installer les dépendances :

   `npm install`

4. Copier le fichier `.env.example` vers `.env` :

   `Copy-Item .env.example .env`

5. Configurer les variables d'environnement dans `.env`.
6. Démarrer le serveur :

   `npm run dev`

   ou :

   `npm start`

L'API est accessible à l'adresse :

`http://localhost:3000`

## 5. Variables d'environnement

- `PORT` : port du serveur.
- `MONGODB_URI` : URI de connexion à MongoDB.
- `JWT_SECRET` : clé secrète utilisée pour signer les tokens.
- `JWT_EXPIRES_IN` : durée de validité du token.

Ne jamais publier le fichier `.env` contenant les informations confidentielles.

## 6. Modèles de données

### User

- name : nom de l'utilisateur.
- email : adresse email unique.
- password : mot de passe haché avec bcrypt.
- role : rôle de l'utilisateur (user ou admin).
- createdAt et updatedAt : dates de création et de modification.

### Book

- title : titre du livre.
- author : auteur.
- category : catégorie.
- publicationYear : année de publication.
- available : disponibilité du livre.
- createdBy : référence vers l'utilisateur ayant ajouté le livre.
- createdAt et updatedAt : dates de création et de modification.

## 7. Endpoints de l'API

| Méthode | Endpoint | Accès | Description |
|---|---|---|---|
| POST | /users/register | Public | Inscription |
| POST | /users/login | Public | Connexion |
| GET | /users/profile | JWT | Profil utilisateur |
| GET | /books | Public | Liste des livres |
| GET | /books/:id | Public | Détails d'un livre |
| POST | /books | JWT | Ajouter un livre |
| PUT | /books/:id | JWT | Modifier un livre |
| DELETE | /books/:id | JWT | Supprimer un livre |

## 8. Exemples d'utilisation avec Postman

### Inscription

POST `/users/register`

```json
{
  "name": "Sara Ben Ali",
  "email": "sara@example.com",
  "password": "123456"
}
```

### Connexion

POST `/users/login`

```json
{
  "email": "sara@example.com",
  "password": "123456"
}
```

Après la connexion, l'API retourne un token JWT.

Pour accéder aux routes protégées :
- Ouvrir l'onglet Authorization dans Postman.
- Choisir Bearer Token.
- Coller le token obtenu après la connexion.

### Ajouter un livre

POST `/books`

```json
{
  "title": "Les Misérables",
  "author": "Victor Hugo",
  "category": "Roman",
  "publicationYear": 1862,
  "available": true
}
```

### Modifier un livre

PUT `/books/ID_DU_LIVRE`

```json
{
  "available": false
}
```

### Supprimer un livre

DELETE `/books/ID_DU_LIVRE`

Remplacer `ID_DU_LIVRE` par l'identifiant réel du livre.

## 9. Codes HTTP utilisés

- 200 : requête exécutée avec succès.
- 201 : ressource créée avec succès.
- 400 : données invalides.
- 401 : authentification requise ou token invalide.
- 404 : ressource ou route introuvable.
- 409 : adresse email déjà utilisée.
- 500 : erreur interne du serveur.

## 10. Sécurité

- Les mots de passe sont hachés avec bcrypt.
- Les mots de passe ne sont jamais retournés dans les réponses.
- L'authentification utilise JWT.
- Les routes sensibles sont protégées par un middleware.
- Le token possède une durée de validité limitée.
- Les informations confidentielles sont conservées dans `.env`.

## 11. Tests réalisés avec Postman

Les tests suivants ont été effectués :

- Inscription d'un utilisateur.
- Vérification d'un email déjà utilisé.
- Connexion avec des identifiants incorrects.
- Accès au profil sans token.
- Ajout d'un livre sans token.
- Consultation de la liste des livres.
- Consultation d'un livre inexistant.
- Modification avec une année invalide.
- Modification d'un livre avec des données valides.
- Suppression d'un livre.
- Vérification de la suppression.

## 12. Améliorations possibles

- Pagination des livres.
- Recherche par titre, auteur ou catégorie.
- Gestion des emprunts et des retours.
- Tests automatisés.
- Documentation avec Swagger.