# Application de gestion des assignments

## Description

Application web permettant de gérer des assignments (ajout, modification, suppression, consultation) avec authentification utilisateur et base de données MongoDB.

---

##  1. Cloner le projet

```bash
git clone  https://github.com/Sagrelle/assignment-frontend-SINGBO.git
git clone  https://github.com/Sagrelle/assignment-backend-SINGBO.git
```

---

## 2. Prérequis

Installer :

* Node.js (>= 18)
* npm
* Angular CLI
* MongoDB (local ou MongoDB Atlas)

```bash
npm install -g @angular/cli
```

---

## 3. Import des 1000 assignments 

Le fichier de données est déjà fourni dans le projet :

```
backend/data/MOCK_DATA_SINGBO.json
```

### Étapes :

1. Se placer dans le dossier backend :

```bash
cd AngularBackEndESATIC2025_2026
```

2. Lancer le script d’import pour pouvoir utiliser mon fichier de 1000 assagnments :

```bash
node importData.js
```


---

## 4. Lancer le backend

```bash
npm install
npm start
```

Serveur disponible sur :

```
http://localhost:8010
```

---

## 5. Lancer le frontend

```bash
cd AngularFrontEndESATIC2025_2026
npm install
ng serve
```

Application disponible sur :

API : http://localhost:8010
Images : http://localhost:8010/images/

---

##  7. Connexion

Compte par défaut :

```
username: admin
password: admin123
```

---

## 🧭 8. Fonctionnalités

* Authentification (login/register)
* Liste des assignments (pagination)
* Ajout / modification / suppression
* Interface Angular Material (toolbar + sidenav)
* Accès sécurisé avec AuthGuard
* Ajout du compte utilisateur de l'admin 
* Photo des enseignants 
---

## 👩‍💻 Contributions

* Développement de frontend Angular
* Développement du backend Express
* Intégration MongoDB
* Authentification utilisateur
* Import de 1000 données via Mockaroo
* Mise en place d’un layout (toolbar + sidenav)

---

## Instructions rapides

1. Cloner le projet
2. Installer les dépendances
3. Configurer MongoDB
4. Lancer `node importData.js`
5. Lancer backend (`npm start`)
6. Lancer frontend (`ng serve`)
7. Accéder à http://localhost:4200

---
