# EventHub — Gestion des événements des clubs étudiants
Application web monopage (SPA) développée avec Angular 22 dans le cadre du mini-projet de Développement côté client — 2e année DSI, ISET Radès (2026–2027).

EventHub permet aux visiteurs de découvrir les événements des clubs, aux étudiants connectés de réserver des places, et aux organisateurs de publier de nouveaux événements.
## Installation et lancement
Prérequis : Node.js et npm compatibles avec Angular 22.
'''bash
npm install
npm start
'''
Ouvrir http://localhost:4200/ dans un navigateur.

Pour compiler l'application :
'''bash
npm run build
'''

## Comptes de démonstration
| Rôle | Email | Mot de passe |
|---|---|---|
| Étudiant | etudiant@iset.tn | etudiant123 |
| Organisateur | club@iset.tn | club123 |

La connexion est simulée côté client, sans serveur d'authentification. Elle sert à démontrer les rôles, les guards et l'état partagé ; ce n'est pas une sécurité de production.

## Exigences fonctionnelles
| Identifiant | Fonctionnalité | État de développement |
|---|---|---|
| EF-01 | Structure générale : en-tête, navigation, pied de page différé | Réalisée | 
| EF-02 | Liste des événements, cartes, catégories et favoris | Réalisée | 
| EF-03 | Recherche, filtre par catégorie et tri avec pipes personnalisés | Réalisée | 
| EF-04 | Détail d'un événement, disponibilité et réservation | Réalisée | 
| EF-05 | Connexion simulée et protection des routes par guards | Réalisée | 
| EF-06 | Réservation avec formulaire réactif et validateurs | Réalisée | 
| EF-07 | Consultation et annulation des réservations | Réalisée | 
| EF-08 | Création d'un événement par un organisateur | Réalisée | 
| EF-09 | Page « 404 — Page introuvable » | Réalisée | 
| EF-10 | Bonus : persistance locale des événements et réservations | Implémentée | 

## Bonus et améliorations
- Utilisation de localStorage pour conserver les événements créés et les réservations après actualisation.
- Favoris conservés localement et séparés par compte de démonstration.
- Ajout d'une image depuis l'ordinateur avec aperçu avant publication (optionnel).
- Interface adaptée aux écrans d'ordinateur et de mobile.

## Architecture
src/app/
├── modeles/        # Interfaces et types : événement, réservation, utilisateur
├── donnees/        # Événements initiaux
├── services/       # Événements, réservations et session
├── guards/         # Contrôles d'accès et de rôle
├── validateurs/    # Validateurs personnalisés des formulaires
├── pipes/          # Filtre, tri et état des places
├── composants/     # En-tête, pied de page, carte et badge
├── pages/          # Liste, détail, réservation, connexion, création, 404
├── app.routes.ts   # Routes et chargement différé
└── app.config.ts   # Configuration de l'application

L'application utilise des composants standalone, des signals, l'injection de dépendances avec inject(), la syntaxe @if, @for, @switch, @defer, des formulaires réactifs et le Router Angular.

## Difficultés rencontrées et solutions
- Actualisation de la page : les événements ajoutés en mémoire disparaissaient après F5. L'initialisation du signal a été modifiée pour charger les données sauvegardées avec localStorage.
- Dates restaurées : JSON.parse() ne restaure pas les instances Date. Les champs de date sont donc reconvertis avec new Date(...) après lecture du stockage.
- Images locales : les images sélectionnées avec FileReader deviennent des données encodées ; leur taille peut dépasser la capacité de localStorage.
- Favoris partagés : la sauvegarde a été organisée par compte afin d'éviter que l'étudiant et l'organisateur partagent la même liste de favoris.
- Affichage des dates : un format DatePipe compatible avec la configuration actuelle a été conservé pour éviter les erreurs de locale.

## Limites
- Les données sont gérées localement dans le navigateur : il n'y a ni backend ni base de données distante.
- Les comptes et les mots de passe sont des données de démonstration visibles côté client.
- La session de connexion peut être réinitialisée lors d'une actualisation ; les données sauvegardées restent associées aux comptes de démonstration.
- localStorage possède une capacité limitée, notamment pour les grandes images.

## Captures d'écran
Les captures des principaux écrans sont à placer dans le dossier docs/ avant la remise :
- Liste des événements
- Détail d'un événement
- Formulaire de réservation
- Création d'un événement
