# TP 1 Angular - RT4 2026 / 2027

Correction pédagogique des exercices du TP d'Aymen Sellaouti, à partir des fichiers présents dans `Downloads/web` : `TP1NgRT420262027.pdf` et `RT4SupportdecoursAngular22Lamaturit.pdf`.

## Lancer le projet

Prérequis : Node.js 20.19+, 22.12+ ou 24+ compatible avec Angular 20.3, et npm.

```powershell
cd "C:\Users\jadjm\Downloads\web\TP_Angular"
npm ci
npm start
```

Ouvrir [http://localhost:4200](http://localhost:4200). On peut aussi double-cliquer sur `Lancer-TP.cmd`, qui installe les dépendances si nécessaire puis lance le serveur. Le serveur écoute uniquement sur la machine locale. La première installation télécharge les dépendances ; l'application n'utilise ensuite ni API ni ressources externes.

```powershell
npm test       # Tests des règles métier et des services
npm run build # Compilation de production avec vérification stricte des templates
```

Le résultat de compilation se trouve dans `dist/tp-angular/browser`. Pour travailler, utiliser `npm start`, sans ouvrir directement `index.html` depuis l'explorateur.

## Exercices réalisés

| TP, page PDF | Vue | Réalisation |
|---|---|---|
| 1, p. 2 | Couleurs | Référence de template `#colorInput`, événement `input`, `[style.backgroundColor]`, bouton de remise à zéro. |
| 2, p. 3 | Calcul TTC | Prix 0, quantité 1, TVA 18 par défaut ; prix et TVA modifiables ; remise de 20 % de 10 à 15 pièces incluses et 30 % au-delà. |
| 3, p. 4 | CVTech | Architecture parent / liste / item / détail ; sélection d'un CV par remontée d'événements ; détail affiché au clic. |
| 4, p. 5 | Mini Word | Paragraphe stylé avec `ngStyle` : couleur, taille et police. |
| 5, p. 6 | CVTech | Alternance de deux couleurs sur les éléments successifs avec `$odd`. |
| 6, p. 7 | Arc-en-ciel | Directive avec `HostBinding` et `HostListener('keyup')` ; texte et bordure de même couleur aléatoire. |
| 7, p. 8 | Todo | Modèle, service, ajout, récupération, suppression et journalisation via `console.table`. |
| 8, p. 9 | WeekTodo | Cinq composants Todo, chacun avec sa propre instance du service. |
| 9, p. 10-11 | CVTech | `CvService`, `EmbaucheService`, liste des recrutés, bouton d'embauche et toast au-delà de trois CV. |

La page 11 est une illustration du résultat CVTech, sans consigne textuelle supplémentaire. Les liens visibles dans cette capture (blog, login, langues, etc.) ne font pas partie des exercices à implémenter.

## Organisation et correspondance avec le cours

Voir [REPARTITION.md](REPARTITION.md) pour la répartition entre Jed, Baha, Yassine, Saif, Oussema, Ghaith et Aziz, les exercices attribués, les pages de l’énoncé du TP et les consignes de chacun.

```text
src/app/
  app.component.*           Navigation des démonstrations
  color/                    Exercice couleur
  ttc/                      Composant TTC : signaux et calculs computed
  mini-word/                Directive ngStyle
  rainbow/                  Directive arc-en-ciel et démonstration
  cv/
    cv.component.ts         État du CV sélectionné et orchestration
    cv-list.component.ts    Liste et relais de sélection
    cv-item.component.ts    Affichage d'un CV et événement de clic
    cv-detail.component.ts  Détail et événement d'embauche
    cv.service.ts           Données de candidats
    embauche.service.ts     État partagé des recrutements
    embauche-list.component.ts
  todo/
    todo.model.ts
    todo.service.ts         Logique des tâches
    todo.component.ts       Formulaire + liste, provider local
    week-todo.component.ts  Composition de cinq Todo
tests/domain.test.ts        Tests des calculs TTC et des services
```

Les composants sont standalone. `signal`, `computed`, `input`, `output`, `@if`, `@for` et `inject` suivent les chapitres correspondants du support. Les décorateurs `HostBinding` et `HostListener` sont conservés parce que le TP les demande explicitement, même si le cours présente aussi la propriété `host` (p. 124).

Chaque composant possède trois fichiers : `.component.ts` pour la logique, `.component.html` pour le template et `.component.css` pour ses styles. Les styles partagés restent dans `src/styles.css`.

Le calcul TTC suit la syntaxe du cours : `[(ngModel)]="prix"`, `[(ngModel)]="quantite"` et `[(ngModel)]="tva"` lient les champs aux signaux. Les valeurs `prixUnitaireTTC`, `tauxRemise`, `prixBrutTTC`, `remise` et `prixTotalTTC` sont des `computed` séparés dans `ttc.component.ts`. Les saisies vides, négatives, non finies et les quantités non entières sont refusées ; les résultats sont masqués tant que la saisie est invalide. Les calculs restent dans le composant, sans fichier `ttc-calculation.ts` supplémentaire.

Tous les états mutables de l'interface et des services sont gérés avec les Signals Angular. Les tableaux immuables de configuration (`tabs`, jours et polices) restent de simples constantes puisqu'ils ne changent pas pendant l'exécution.

## Choix et limites

- Le prix HT est un prix unitaire. Total avant remise = prix HT × quantité × (1 + TVA / 100). La remise porte sur ce total TTC. L'arrondi se fait à l'affichage, à deux décimales. Le TP n'impose pas de devise.
- Les quantités doivent être des entiers à partir de 1. Prix et TVA doivent être positifs ou nuls. Les champs vides ne donnent pas de faux total.
- Le TP montre une animation WeekTodo dont les interactions ne sont pas entièrement récupérables depuis le PDF. L'implémentation retient la maquette de cinq colonnes, du lundi au vendredi, et le contexte du cours sur les providers locaux (p. 154-158).
- Cinq profils fictifs permettent de tester le quatrième recrutement. Le premier exercice CV demandait seulement de démarrer avec un profil ; la version finale intègre les extensions de la suite du TP.
- Les noms de propriétés du modèle CV utilisent les conventions TypeScript (`age`, `cin`, `job`) pour les champs Age, Cin et Job de l'énoncé.
- Pas de backend ni de persistance : les données restent en mémoire. Changer d'onglet recrée les démonstrations et leurs listes Todo ; les recrutements restent partagés par le service racine jusqu'au rechargement de la page.
- Le bouton Logger écrit dans la console du navigateur (F12). Les tâches vides ou composées uniquement d'espaces sont refusées. La suppression utilise un identifiant pour distinguer les tâches de même nom.
- Le sélecteur de la directive est limité à `input[type=text][appRainbow]` et `textarea[appRainbow]` : elle ne s'instancie pas sur une div ou un bouton.

## Sources techniques complémentaires

- [Compatibilité Angular, Node et TypeScript](https://angular.dev/reference/versions)
- [Injection hiérarchique](https://angular.dev/guide/di/hierarchical-dependency-injection)
- [Directives d'attribut](https://angular.dev/guide/directives/attribute-directives)

Les consignes des deux PDF locaux restent la référence pour le périmètre du TP.
