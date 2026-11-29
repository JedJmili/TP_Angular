# 📝 Angular CVTech – TP1 / TP2 RT4 (2026/2027)

Application web développée avec **Angular**, dans le cadre des TP1 et TP2 du cours Angular (RT4). Le projet regroupe des exercices sur les composants, le binding, les directives, les services, le routage, les formulaires réactifs/template-driven, les appels HTTP et l'authentification.

> **Enseignant :** Aymen Sellaouti  
> **Groupe :** Groupe 8 -- RT4  
> **Membres:**

    · Jemili Jed
    · Yahyaoui Baha Eddine
    · Amdouni Gaith
    · Lamouchi Seif
    · El Jenzri Yassine
    · Khediri Oussama
    · Rahmouni Mohamed Aziz

---

## 📌 Sommaire

1. [Objectifs](#-objectifs)
2. [Stack technique](#-stack-technique)
3. [Prérequis](#-prérequis)
4. [Installation et lancement](#-installation-et-lancement)
5. [Configuration de l'API](#-configuration-de-lapi)
6. [Architecture du projet](#-architecture-du-projet)
7. [Fonctionnalités TP1](#-fonctionnalités-tp1)
8. [Fonctionnalités TP2](#-fonctionnalités-tp2)
9. [Routage et navigation](#-routage-et-navigation)
10. [Tests et vérifications](#-tests-et-vérifications)
11. [État d'avancement](#-état-davancement)
12. [Ressources](#-ressources)

---

## 🎯 Objectifs

### TP1

- Composants Angular et séparation des responsabilités
- Interpolation, property binding et event binding
- Références locales du DOM (`#reference`) et binding des styles
- Calcul dynamique avec les propriétés et les événements
- `ngStyle` et personnalisation de l'affichage
- Directives personnalisées avec `HostBinding` et `HostListener`
- Services et injection de dépendances
- Gestion d'état et communication entre composants
- Mini plateforme de recrutement et gestion des CV
- Gestion des Todos et des tâches hebdomadaires

### TP2

- Navigation avec Angular Router et composant Header
- Page de détail d'un CV et suppression via API
- Appels HTTP avec `HttpClient`
- Gestion des erreurs HTTP, données de secours (FakeCVs) et notifications Toast
- Formulaire de connexion et validation des champs
- Messages d'erreur conditionnels
- Validateur personnalisé pour les emails blacklistés
- Authentification via l'API distante
- Stockage du token dans `localStorage`
- Guards pour protéger les routes
- Intercepteur HTTP pour ajouter le token aux requêtes API

---

## 🛠 Stack technique

| Technologie                        | Rôle                                    |
| ---------------------------------- | --------------------------------------- |
| [Angular](https://angular.dev/) 20 | Framework frontend                      |
| TypeScript 5.9                     | Langage de développement                |
| Angular Router                     | Navigation et chargement des pages      |
| Angular HttpClient                 | Communication avec l'API REST           |
| Angular Forms                      | Formulaires et validation               |
| Angular Signals                    | Gestion réactive de l'état              |
| RxJS 7.8                           | Traitement des flux HTTP                |
| Vitest 3                           | Tests unitaires                         |
| CSS                                | Mise en page et styles de l'application |

---

## ✅ Prérequis

- **Node.js** compatible avec Angular 20 (Node.js 20.19+ recommandé)
- **npm**
- Un navigateur web récent
- Une connexion Internet pour utiliser l'API distante

Vérifier les versions :

```bash
node --version
npm --version
```

---

## 🚀 Installation et lancement

Depuis le dossier `TP_Angular` :

```bash
# 1. Installer les dépendances
npm install

# 2. Démarrer le serveur de développement
npm start
```

L'application est configurée pour être accessible à l'adresse :

```text
http://127.0.0.1:4200
```

### Commandes disponibles

| Commande        | Description                                     |
| --------------- | ----------------------------------------------- |
| `npm start`     | Lance Angular CLI (`ng serve --host 127.0.0.1`) |
| `npm run build` | Compile l'application pour la production        |
| `npm test`      | Exécute les tests avec Vitest                   |

Pour compiler le projet :

```bash
npm run build
```

Pour exécuter les tests :

```bash
npm test
```

---

## 🌐 Configuration de l'API

Le projet utilise l'API fournie dans le TP2 :

- **Swagger :** https://apilb.tridevs.net/explorer/
- **Base URL :** `https://apilb.tridevs.net/api`
- **Ressource CV :** `/personnes`
- **Login :** `/Users/login`
- **Logout :** `/Users/logout`

La configuration est centralisée dans :

```text
src/app/config/api.config.ts
```

Les principales opérations sont :

| Opération         | Endpoint                |
| ----------------- | ----------------------- |
| Récupérer les CVs | `GET /personnes`        |
| Récupérer un CV   | `GET /personnes/:id`    |
| Supprimer un CV   | `DELETE /personnes/:id` |
| Se connecter      | `POST /Users/login`     |
| Se déconnecter    | `POST /Users/logout`    |

### Gestion des erreurs et FakeCVs

Le `CvService` utilise `HttpClient` pour récupérer la liste et les détails des CVs.

- Si la récupération de la liste échoue, le service retourne `FAKE_CVS` et affiche un Toast d'erreur.
- Si la récupération d'un CV échoue, le service cherche le CV correspondant dans `FAKE_CVS` et affiche une notification.
- La suppression est envoyée à l'API. Un CV de démonstration qui n'existe pas côté serveur ne peut donc pas être supprimé de l'API.

### Authentification

- Le login envoie l'email et le mot de passe à `POST /Users/login`.
- Le token retourné dans la propriété `id` de la réponse est stocké dans `localStorage` sous la clé `token`.
- L'intercepteur ajoute le token dans le header `Authorization` pour les requêtes dirigées vers l'API configurée.
- Le logout tente d'invalider le token côté API puis le retire du stockage local.

> **Remarque :** le stockage d'un token dans `localStorage` est utilisé ici pour répondre à l'exercice pédagogique. Dans une application de production, il faut évaluer les risques XSS et la stratégie de stockage/session avec soin.

---

## 🧱 Architecture du projet

```text
TP_Angular/
├── public/
│   └── avatars/
│       └── candidate.svg
│
├── src/
│   ├── main.ts
│   ├── index.html
│   ├── styles.css
│   │
│   └── app/
│       ├── app.component.ts
│       ├── app.component.html
│       ├── app.config.ts
│       ├── app.routes.ts
│       │
│       ├── header/
│       │   ├── header.component.ts
│       │   ├── header.component.html
│       │   └── header.component.css
│       │
│       ├── color/                  # TP1 – couleur dynamique
│       ├── ttc/                    # TP1 – calculateur TTC
│       ├── mini-word/              # TP1 – ngStyle
│       ├── rainbow/                # TP1 – directive personnalisée
│       │   └── rainbow.directive.ts
│       │
│       ├── cv/                     # TP1 + TP2 – CVTech
│       │   ├── cv.model.ts
│       │   ├── cv.service.ts
│       │   ├── cv.component.ts
│       │   ├── cv-list.component.ts
│       │   ├── cv-item.component.ts
│       │   ├── cv-detail.component.ts
│       │   ├── cv-details-page.component.ts
│       │   ├── embauche.service.ts
│       │   ├── embauche-list.component.ts
│       │   └── fake-cvs.ts
│       │
│       ├── todo/                   # TP1 – Todo et WeekTodo
│       │   ├── todo.model.ts
│       │   ├── todo.service.ts
│       │   ├── todo.component.ts
│       │   └── week-todo.component.ts
│       │
│       ├── auth/                   # TP2 – login et sécurité des routes
│       │   ├── auth.service.ts
│       │   ├── auth.guards.ts
│       │   ├── auth.interceptor.ts
│       │   ├── blacklist-email.validator.ts
│       │   └── login.component.ts
│       │
│       ├── config/
│       │   └── api.config.ts
│       │
│       └── shared/
│           ├── cv-image.pipe.ts
│           ├── toast.service.ts
│           └── toast.component.ts
│
└── tests/
    └── domain.test.ts
```

---

## 🎨 Fonctionnalités TP1

### 1. Couleur dynamique

- Saisie d'une couleur dans un champ texte.
- Mise à jour de la couleur du `div`.
- Bouton permettant de réinitialiser la couleur par défaut.
- Vérification de la validité de la couleur CSS.

### 2. Calculateur TTC

- Valeurs initiales : quantité `1`, prix HT `0`, TVA `18 %`.
- Calcul du prix unitaire TTC et du total TTC.
- Remise de `20 %` pour une quantité comprise entre 10 et 15 inclus.
- Remise de `30 %` pour une quantité supérieure à 15.
- Vérification des valeurs saisies et gestion des entrées invalides.

### 3. CVTech – plateforme de recrutement

- Affichage de la liste des CVs.
- Sélection d'un CV et affichage de ses informations.
- Présentation du nom, prénom, âge, CIN, poste et photo.
- Communication entre composants via `input()` et `output()`.
- Service de gestion des CVs et service de gestion des embauches.
- Alerte lorsque le nombre de CVs embauchés dépasse 3.

### 4. Mini Word

- Modification de la couleur du texte.
- Modification de la taille de police.
- Sélection d'une police.
- Application dynamique des styles avec `ngStyle`.

### 5. Liste de CVs colorée

- Alternance de deux styles sur les éléments successifs de la liste.

### 6. Directive Arc-en-ciel

- Directive personnalisée `appRainbow`.
- Changement aléatoire de couleur à chaque événement `keyup`.
- Utilisation de `HostBinding` pour la couleur du texte et de la bordure.
- Utilisation de `HostListener` pour écouter les frappes.
- Sélecteur limité aux champs texte et aux zones de texte.

### 7. Todo

- Modèle Todo avec `id`, `name` et `content`.
- Service pour ajouter, récupérer, journaliser et supprimer les tâches.
- Validation des champs obligatoires.
- Liste mise à jour après chaque opération.

### 8. WeekTodo

- Affichage des tâches du lundi au vendredi.
- Une instance de `TodoService` indépendante par composant Todo/journée.

### 9. Embauches

- Ajout d'un CV à la liste des personnes embauchées.
- Prévention des embauches en double.
- Affichage de la liste des embauchés.
- Notification lorsque plus de trois CVs sont embauchés.

---

## 🔐 Fonctionnalités TP2

### 1. Header et navigation

- Composant Header commun.
- Liens vers les différents exercices.
- Navigation avec Angular Router.
- Affichage du composant associé à la route sélectionnée.

### 2. Détail et suppression d'un CV

- Route de détail `/cv/:id`.
- Chargement des informations du CV.
- Bouton de suppression.
- Retour vers la liste après une suppression réussie.

### 3. Intégration API et gestion des erreurs

- Récupération des CVs depuis l'API distante.
- Récupération du détail d'un CV.
- Utilisation de FakeCVs en cas d'échec de récupération.
- Notifications Toast en cas d'erreur.

### 4. Formulaire de connexion

- Champs Email et Password obligatoires.
- Vérification du format de l'email.
- Mot de passe de quatre caractères minimum.
- Bordure et message d'erreur affichés lorsque le champ a été touché ou modifié et reste invalide.
- Bouton désactivé lorsque le formulaire est invalide ou pendant la connexion.

### 5. Validation personnalisée

- Directive `appBlacklistEmail`.
- Refus des adresses email définies dans la liste noire.
- Comparaison insensible à la casse et aux espaces extérieurs.

### 6. Authentification

- Connexion via l'endpoint de l'API.
- Stockage du token dans `localStorage`.
- Déconnexion et tentative d'invalidation du token côté serveur.

### 7. Guards

- `authGuard` : protège la page de détail d'un CV.
- Redirection vers `/login` si l'utilisateur n'est pas connecté.
- Conservation de l'URL demandée dans `returnUrl`.
- `guestGuard` : empêche un utilisateur connecté d'accéder à la page de connexion.

### 8. Intercepteur HTTP

- Intercepteur fonctionnel `authInterceptor`.
- Ajout du token dans le header `Authorization`.
- Utilisation de `HttpHeaders.set()` via le clonage de la requête.
- Interception limitée aux requêtes destinées à l'API configurée.

---

## 🧭 Routage et navigation

| Route        | Composant              | Accès                    |
| ------------ | ---------------------- | ------------------------ |
| `/`          | Redirection vers `/cv` | Public                   |
| `/color`     | ColorComponent         | Public                   |
| `/ttc`       | TtcComponent           | Public                   |
| `/cv`        | CvComponent            | Public                   |
| `/cv/:id`    | CvDetailsPageComponent | Authentification requise |
| `/mini-word` | MiniWordComponent      | Public                   |
| `/rainbow`   | RainbowComponent       | Public                   |
| `/todo`      | TodoComponent          | Public                   |
| `/week-todo` | WeekTodoComponent      | Public                   |
| `/login`     | LoginComponent         | Utilisateur non connecté |

Les composants de page sont chargés à la demande avec `loadComponent`.

---

## 🧪 Tests et vérifications

Les tests présents dans `tests/domain.test.ts` couvrent notamment :

- Les calculs TTC et les seuils de remise.
- Les valeurs initiales et les saisies invalides du calculateur.
- L'ajout, la récupération, la journalisation et la suppression des Todos.
- L'indépendance des instances de `TodoService`.
- La gestion des embauches et des doublons.
- La création des CVs de démonstration.
- Le pipe de gestion des images de CV.
- Le validateur des emails blacklistés.

Exécuter :

```bash
npm test
```

Vérifier également la compilation Angular :

```bash
npm run build
```

> Les tests et la compilation doivent être exécutés localement après installation des dépendances. La présence des tests dans le dépôt ne signifie pas, à elle seule, qu'ils ont déjà tous été exécutés avec succès.

---

## 📋 État d'avancement

### TP1

- [x] Exercice 1 – Couleur dynamique
- [x] Exercice 2 – Calculateur TTC
- [x] Exercice 3 – CVTech et détail d'un CV
- [x] Exercice 4 – Mini Word avec `ngStyle`
- [x] Exercice 5 – Alternance des couleurs de la liste
- [x] Exercice 6 – Directive Arc-en-ciel
- [x] Exercice 7 – Service et composant Todo
- [x] Exercice 8 – WeekTodo
- [x] Exercice 9 – Services CV et embauches

### TP2

- [x] Header et navigation
- [x] Page de détail et suppression d'un CV
- [x] Récupération des CVs via API
- [x] FakeCVs et Toast en cas d'erreur
- [x] Formulaire de connexion et validation
- [x] Messages d'erreur conditionnels
- [x] Validateur d'email blacklisté
- [x] Login et stockage du token
- [x] Guards de navigation
- [x] Intercepteur HTTP

**Statut :** les fonctionnalités listées sont présentes dans le code source inspecté. La validation finale nécessite encore l'exécution locale de `npm install`, `npm test` et `npm run build`, ainsi qu'un test de l'authentification et des opérations API avec le service distant.

---

## 📚 Ressources

- [Documentation Angular](https://angular.dev/)
- [Angular Components](https://angular.dev/guide/components)
- [Angular Templates](https://angular.dev/guide/templates)
- [Angular Directives](https://angular.dev/guide/directives)
- [Angular Dependency Injection](https://angular.dev/guide/di)
- [Angular Router](https://angular.dev/guide/routing)
- [Angular Forms](https://angular.dev/guide/forms)
- [Angular HTTP Client](https://angular.dev/guide/http)
- [Angular Signals](https://angular.dev/guide/signals)
- [Vitest](https://vitest.dev/)
- [API Swagger](https://apilb.tridevs.net/explorer/)

---

## 📄 Licence

Projet pédagogique – usage académique.
