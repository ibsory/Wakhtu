# Wakhtu — plateforme de pointage et de pilotage

**Chaque heure compte. Faites-la compter.**

![Wakhtu — accueil](assets/accueil.jpg)

Wakhtu est une démo interactive de pointage, de suivi des heures et de pré-paie pour les PME sénégalaises. Elle fonctionne entièrement dans le navigateur : aucun serveur, aucune installation, aucune donnée envoyée.

La démo montre deux espaces réellement séparés :

- **Espace salarié** : uniquement le kiosque de pointage, en plein écran.
- **Espace direction** : tableau de bord, équipe, sites, rapports, pré-paie et configuration, protégés par un code.

## Ouvrir la démo

Double-cliquez sur `index.html`, ou depuis ce dossier :

```powershell
start index.html
```

La démo fonctionne hors-ligne. Les données opérationnelles sont fictives et repartent de zéro à chaque rechargement. La personnalisation de l'entreprise, elle, est conservée dans le navigateur.

## Dépôt et démo en ligne

- **Code source** : [github.com/ibsory/Wakhtu](https://github.com/ibsory/Wakhtu)
- **Démo publiée** : [ibsory.github.io/Wakhtu](https://ibsory.github.io/Wakhtu/)

GitHub Pages sert uniquement des fichiers statiques : la démo en ligne fonctionne exactement comme la version locale, sans serveur et sans transmission de données.

## Publier sur GitHub Pages

Le projet est 100 % statique, sans build ni dépendance.

1. **Settings** → **Pages**
2. **Source** : `Deploy from a branch`
3. **Branch** : `main`, dossier `/ (root)`
4. **Save**

Le site est disponible à l'adresse `https://ibsory.github.io/Wakhtu/` après une à deux minutes.

## Aperçu

| Kiosque salarié | Tableau de bord direction |
|---|---|
| ![Kiosque de pointage](assets/kiosque.jpg) | ![Tableau de bord](assets/tableau-de-bord.jpg) |

## Horloge de scénario et heure réelle de Dakar

La démo rejoue une journée de vendredi à 08:32 pour que les données restent cohérentes quelle que soit l'heure d'ouverture. Le kiosque affiche cette heure de scénario et, juste en dessous, l'horloge réelle de Dakar (fuseau `Africa/Dakar`, GMT). Chaque pointage — arrivée, départ, appel manqué, correction — est horodaté avec l'heure du scénario. Si vous ouvrez la démo un dimanche à 3 h du matin, vous ne verrez donc pas des arrivées dans le futur.

## Le kiosque en un coup d'œil

- **Horloge de Dakar** : l'heure du scénario, la date et l'horloge réelle en complément, avec la mention « Heure de Dakar · GMT ».
- **Étapes lisibles** : `Code` → `Photo` → `Confirmé`, pour que le salarié sache toujours où il en est.
- **Lieu du kiosque** : le site, la boutique ou l'entrepôt est affiché en permanence ; la confirmation rappelle le site de rattachement du salarié.
- **Clavier large** : chiffres, effacement, `OK`, et un lien d'assistance si le code est oublié.
- **Confirmation explicite** : le kiosque ne valide jamais un pointage sans un clic sur **Pointer mon arrivée** ou **Dépointer maintenant**.

## Parcours conseillé (7 minutes)

| Temps | Écran | Action | Message |
|---|---|---|---|
| 0:00 | Accueil | Montrez la promesse et les deux espaces | « Une tablette suffit. Pas de badge, pas de smartphone, pas d'internet. » |
| 0:40 | Accueil → Salarié | Ouvrez le kiosque | « Le salarié ne voit que le kiosque. Le reste est réservé à la direction. » |
| 1:00 | Kiosque | Tapez `7913`, puis **Pointer mon arrivée** | Khady pointe en retard. Le kiosque affiche l'heure du scénario, les étapes Code → Photo → Confirmé, puis attend **Pointer mon arrivée**. |
| 1:40 | Kiosque | Cliquez sur la puce **Samba Gaye** | « Samba n'a pas de smartphone. L'appel manqué suffit. » |
| 2:00 | Kiosque | Tapez `1234`, puis **Dépointer maintenant** | Awa pointe son départ. Le kiosque calcule les heures travaillées avec l'heure du scénario. |
| 2:20 | Accueil → Direction | Entrez `2026` ou cliquez sur **Découvrir avec la démo** | « La direction retrouve la vue consolidée. » |
| 2:50 | Tableau de bord | Montrez les KPI, le flux live, l'alerte heures sup | « Tout est recalculé en direct, site par site. » |
| 3:30 | Sites | Ouvrez un site, filtrez, lancez son kiosque | « Un site ou dix sites : la même vue, consolidée. » |
| 4:10 | Rapports | Passez en vue mensuelle, montrez le journal | « Présence, ponctualité, heures sup, corrections : tout est traçable. » |
| 4:50 | Équipe | Ouvrez une fiche et corrigez une arrivée | « La correction est horodatée. En cas de contrôle, la preuve reste. » |
| 5:30 | Pré-paie | Validez la période et exportez le CSV | « 82 h sup, 125 264 FCFA, export Excel/Sage en un clic. » |
| 6:10 | Configuration | Changez le nom, ajoutez un site, activez la photo | « L'entreprise est personnalisée dès sa création. » |

Pour tout remettre à zéro : **Réinitialiser** dans le bandeau de démo, ou **Configuration → Réinitialiser**.

## Se connecter

| Espace | Accès |
|---|---|
| Salarié | Bouton **Salarié** sur l'accueil, puis un code PIN |
| Direction | Bouton **Direction**, code `2026` (ou **Découvrir avec la démo**) |
| Créer son entreprise | **Direction → Configurer mon entreprise**, ou le lien sous les deux boutons d'accueil |

Le code direction est modifiable dans **Configuration → Pointage & accès**. Il est stocké localement, jamais envoyé.

## Codes de démonstration

| Personne | Code | Scénario |
|---|---|---|
| Awa Diop | `1234` | Déjà présente : le kiosque enregistre son départ |
| Khady Faye | `7913` | Absente : le kiosque enregistre une arrivée en retard |
| Samba Gaye | puce **Samba Gaye** | Appel manqué, sans smartphone |
| Moussa Ndiaye | `1111` | Gérant, arrivée à l'heure |
| Autres salariés | voir la fiche équipe | Chaque fiche affiche le code PIN |

Le clavier physique fonctionne : chiffres, `Entrée`, `Retour arrière`. `Échap` ferme les fenêtres.

## Photo de pointage

Quand l'option est activée :

1. Le salarié saisit son code PIN.
2. Le kiosque reconnaît l'identité et affiche l'action détectée : **arrivée** ou **départ**, avec le site de rattachement et l'heure de Dakar. Le salarié confirme avec **Pointer mon arrivée** ou **Dépointer maintenant** (ou annule avec **Ce n'est pas moi**).
3. Si la caméra est disponible, l'aperçu reste affiché et un compte à rebours de **10 secondes** déclenche la capture. Le salarié peut aussi prendre la photo immédiatement.
4. La photo est ensuite figée : le kiosque **ne se ferme pas tout seul**. Le salarié vérifie le portrait et son identité, puis clique explicitement sur **Pointer mon arrivée** ou **Dépointer maintenant** (ou **Reprendre la photo**).
5. Si la caméra est refusée, absente ou bloquée, un **portrait de secours** est généré et conservé à l'écran. Le salarié peut réessayer la caméra ou valider avec **Pointer mon arrivée / Dépointer maintenant**.
6. La confirmation finale reste affichée 12 secondes, avec un bouton **Terminer**. Elle rappelle l'heure de Dakar, le site de rattachement et, pour un départ, les heures travaillées.

La démo ne bloque donc jamais à cause de la caméra. Aucune image n'est envoyée : tout reste dans le navigateur.

## Lieu du kiosque

Le nom affiché sur le kiosque peut être un **site de l'entreprise** (Plateau, Almadies, Thiès…) ou un **lieu libre** : boutique, entrepôt, chantier, comptoir. Il apparaît dans l'en-tête du kiosque et dans la confirmation de pointage.

- En espace direction, cliquez sur la pastille du lieu en haut du kiosque, puis choisissez un site ou saisissez un nom libre.
- **Site par défaut** retire le nom libre et revient au lieu calculé depuis l'entreprise ou le filtre de site.
- Sans lieu enregistré, le kiosque affiche le site filtré, ou le premier site de l'entreprise.
- En espace salarié, le lieu est affiché mais non modifiable : il est défini par la direction pour cet appareil.
- Le lieu reste sur l'appareil (`wakhtu.kiosk.location.v1`) et ne modifie ni les sites de la paie ni les affectations des salariés.

## Créer son entreprise

Le bouton **Configurer mon entreprise** ouvre un assistant en 4 étapes :

1. **Identité** : nom, secteur, responsable, fonction.
2. **Sites** : un site unique ou plusieurs sites, avec un responsable par site.
3. **Pointage** : photo obligatoire ou non, budget hebdomadaire d'heures sup, code direction à 4 chiffres.
4. **Confirmation** : l'espace est créé, le kiosque est prêt.

Les 22 salariés fictifs sont répartis automatiquement sur les sites choisis. Le nom de l'entreprise est ensuite utilisé partout : accueil, menu, tableau de bord, kiosque, exports et titre de la page.

Un seul site fonctionne exactement comme plusieurs : le sélecteur de site disparaît, les libellés s'adaptent et la page Sites propose d'ajouter un deuxième point de vente quand l'entreprise grandit.

## Ce que contient l'espace direction

- **Tableau de bord** : présence, retards, absences, heures sup, courbe, flux live, alertes, budget HS configurable.
- **Sites** : cartes par site, taux de présence, coût des heures sup, comparaison, kiosque par site, ajout et retrait de site.
- **Équipe** : recherche, filtres, fiche salarié, preuve photo, correction d'arrivée tracée.
- **Pré-paie** : masse salariale, heures sup, coût CCNI, validation de période, export CSV.
- **Rapports** : KPI, présence semaine/mois, heures sup par site, retards, journal d'audit, export.
- **Configuration** : identité, sites, photo, budget HS, code direction, export JSON, export paie, réinitialisation.

## Chiffres de la démo

- 22 salariés, 3 sites : Plateau, Almadies, Thiès.
- 18 présents (dont 4 retards), 3 absents, 1 congé → 86 % de présence.
- 20,5 h sup / semaine → 82 h / mois → 125 264 FCFA / mois.
- Masse salariale : 4 640 000 FCFA. Total pré-paie : 4 765 264 FCFA.
- Formule : taux horaire = salaire / 173,33 ; +15 % au-delà de 40 h, +40 % au-delà de 48 h (CCNI 2019, calcul simplifié).

## Persistance

| Donnée | Stockage | Durée |
|---|---|---|
| Entreprise, sites, code, préférences | `localStorage` (`wakhtu.company.v1`) | Jusqu'à réinitialisation |
| Lieu affiché sur le kiosque | `localStorage` (`wakhtu.kiosk.location.v1`) | Jusqu'à réinitialisation |
| Déverrouillage direction | `sessionStorage` (`wakhtu.manager.v1`) | Jusqu'à fermeture de l'onglet |
| Pointages, corrections, journal | Mémoire | Jusqu'au rechargement |

La démo est volontairement sans backend. Aucun mot de passe, aucune photo et aucune donnée salarié ne quittent le navigateur.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil, application, kiosque, panneaux, modales |
| `styles.css` | Design system, landing, dashboard, kiosque, rôles, responsive |
| `app.js` | Données, entreprise, rôles, photo, pointage, calculs, exports, navigation |
| `analyse.md` | Marché, concurrence, positionnement, prix, go-to-market, pitch |
| `README.md` | Ce guide |

## Limites assumées

- Démo front-end : pas de backend, pas de comptes serveur, pas de synchronisation réelle entre appareils.
- Les données sont inventées.
- Les règles CCNI 2019 doivent être validées par un juriste ou un expert-comptable avant un usage réel.
- La biométrie n'est pas utilisée par défaut, pour rester compatible avec les exigences de la CDP.
- Le code direction est une simulation de séparation des rôles, pas une authentification de production.

## Prochaine étape

Transformer cette démo en pilote réel avec 5 entreprises :

1. Mesurer le temps de préparation de la paie avant / après.
2. Mesurer le taux de pointage quotidien.
3. Chiffrer les heures sup récupérées ou sécurisées.
4. Utiliser ces chiffres comme preuve commerciale.

> **Wakhtu. Chaque heure compte. Faites-la compter.**
