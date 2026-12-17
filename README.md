# Wakhtu — plateforme de pointage et de pilotage

**Chaque heure compte. Faites-la compter.**

![Wakhtu — accueil](assets/accueil.jpg)

Wakhtu est une démo interactive de pointage, de suivi des heures et de pré-paie simplifiée pour les PME sénégalaises. Elle fonctionne entièrement dans le navigateur : aucun serveur, aucune installation, aucune donnée envoyée.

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

**Version 1.1** : les liens `styles.css?v=1.1.0` et `app.js?v=1.1.0` forcent le rechargement des ressources après une mise à jour. GitHub Pages met la page HTML en cache 10 minutes (`Cache-Control: max-age=600`) : si une ancienne version s'affiche encore, faites un rechargement forcé (`Ctrl+F5`) ou attendez quelques minutes. Le pied de page indique la version et la date de mise à jour.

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

![Bulletin de paie simplifié](assets/pre-paie.jpg)

*Bulletin simplifié : du brut au net, CNSS/IPRES et coût employeur (simulation pédagogique).*

## Horloge de scénario et heure réelle de Dakar

La démo rejoue une journée de vendredi à 08:32 pour que les données restent cohérentes quelle que soit l'heure d'ouverture. Le kiosque affiche cette heure de scénario et, juste en dessous, l'horloge réelle de Dakar (fuseau `Africa/Dakar`, GMT). Chaque pointage — arrivée, départ, appel manqué, correction — est horodaté avec l'heure du scénario. Si vous ouvrez la démo un dimanche à 3 h du matin, vous ne verrez donc pas des arrivées dans le futur.

## Mode 5 minutes, visite guidée et scénarios express

Dans l'espace direction, le tableau de bord propose trois façons de raconter la démo :

- **Mode 5 min** : lance un parcours chronométré de 7 étapes (5:00 au compteur) avec projecteur sur l'élément concerné, texte de présentation et navigation **Précédent / Suivant**. Les flèches du clavier et `Échap` fonctionnent.
- **Visite guidée** : le même parcours, sans chronomètre, pour explorer à son rythme.
- **Scénarios express** : trois boutons qui vous placent directement dans la bonne situation — *Un retard à gérer* (Khady, code `7913`), *Une absence à justifier* (dossier de Samba Gaye, onglet Absences) et *Un bulletin à vérifier* (bulletin simplifié d'Awa Diop).

Depuis l'accueil, le bandeau **Nouveau dans la démo v1.1** (sous les chiffres clés) lance directement ces trois parcours : *Justifier une absence*, *Bulletin brut → net* et *Visite guidée 5 min*. Le code de démonstration est proposé dans la fenêtre d'accès (bouton **Découvrir avec la démo**). La section **Du pointage au bulletin, sans ressaisie** présente le bulletin simplifié et ses garde-fous.

Le mode présentation se ferme automatiquement à la fin des 5 minutes ; la démo reste utilisable normalement.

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
| 4:50 | Équipe | Ouvrez une fiche, corrigez une arrivée, justifiez une absence | « Le dossier complet est au même endroit : absences, congés, documents, CNSS et IPRES. » |
| 5:30 | Pré-paie | Ouvrez un bulletin, validez la période, exportez le CSV | « 82 h sup, 125 264 FCFA, brut 4 753 931 FCFA, net 3 908 234 FCFA et coût employeur 5 381 169 FCFA. » |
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
| Khady Faye | `7913` | Absente puis arrivée en retard : le kiosque résout l'absence du jour et calcule le retard |
| Samba Gaye | puce **Samba Gaye** | Appel manqué, sans smartphone ; absence à justifier |
| Moussa Ndiaye | `1111` | Gérant, arrivée à l'heure |
| Autres salariés | voir la fiche équipe | Chaque fiche affiche le code PIN |

Le clavier physique fonctionne : chiffres, `Entrée`, `Retour arrière`. `Échap` ferme les fenêtres.

## Dossier salarié et absences

Chaque ligne de l'équipe ouvre un dossier en trois onglets :

- **Aperçu** : identité, téléphone, contrat, site, responsable, ancienneté, taux horaire, congés restants, personne à prévenir, mode de paiement, semaine en cours et correction d'arrivée.
- **Absences** : absence du jour, motif, statut (*À justifier*, *Justifiée*, *Levée*), justificatif simulé, bouton **Justifier l'absence**, solde de congés (24 jours acquis) et historique des absences.
- **Paie & documents** : brut, retenues CNSS/IPRES/IR, net, CNSS et IPRES patronales, coût employeur, numéros CNSS et IPRES, personnes à charge, mode de paiement et documents du dossier (contrat, attestation CNSS, dernier bulletin, pièce d'identité).

Le formulaire **Justifier l'absence** accepte un motif, une date, une référence de justificatif, des précisions et un fichier local (PDF ou image). Le fichier reste dans le navigateur : seul son nom est utilisé dans la démo. Une absence justifiée conserve son statut *Absent* mais **n'entraîne plus de retenue de 1/30 du salaire** ; l'alerte, les compteurs, la pré-paie et les rapports sont recalculés immédiatement. Les documents du dossier sont des exemples : le bouton de téléchargement explique qu'aucun fichier réel n'est stocké.

Pour un pointage, une arrivée enregistrée au kiosque lève automatiquement l'absence du jour et horodate la résolution dans l'historique.

## Pré-paie simplifiée : du brut au net

La pré-paie de démonstration va désormais du salaire de base au coût employeur :

1. **Brut** = salaire de base − retenue d'absence non justifiée (1/30 par jour) + heures sup majorées CCNI 2019.
2. **Cotisations salariales** : CNSS 5,6 % et IPRES 5,6 % sur la base plafonnée à 432 000 FCFA.
3. **Impôt sur le revenu** : barème progressif simplifié (0 %, 20 %, 30 %, 35 %, 40 %) après abattement professionnel de 30 %, avec réduction familiale de 10 % par personne à charge (plafonnée à 30 %).
4. **Net à payer** = brut − cotisations salariales − IR.
5. **Charges patronales** : CNSS 10,8 % (7 % prestations familiales, 1 % accident du travail, 2,8 % vieillesse) et IPRES 2,8 % sur la base plafonnée.
6. **Coût employeur** = brut + charges patronales.

Les stages et prestataires sont marqués comme non soumis aux cotisations dans cette simulation. Les taux, le plafond et le barème sont des **hypothèses pédagogiques simplifiées, non vérifiées comme barème officiel** : ils ne remplacent ni un logiciel de paie agréé ni l'avis d'un expert-comptable. Chaque bulletin et chaque export le rappellent.

Un **bulletin simplifié** est consultable pour chaque employé (bouton *Bulletin* dans la pré-paie ou le dossier) et exportable en CSV, avec le rappel du caractère pédagogique du calcul. L'export global de la pré-paie inclut les colonnes brut, CNSS/IPRES salarié et patronal, IR, net et coût employeur.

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

- **Tableau de bord** : présence, retards, absences, heures sup, courbe, flux live, alertes actionnables, budget HS configurable, visite guidée et mode présentation 5 minutes.
- **Sites** : cartes par site, taux de présence, coût des heures sup, comparaison, kiosque par site, ajout et retrait de site.
- **Équipe** : recherche, filtres dont *À justifier*, dossier salarié complet (aperçu, absences et justificatifs, paie et documents), preuve photo, correction d'arrivée tracée.
- **Pré-paie** : masse salariale, heures sup, coût CCNI, brut, CNSS/IPRES, IR simplifié, net à payer, coût employeur, validation de période, export CSV, bulletins simplifiés consultables et exportables.
- **Rapports** : KPI, présence semaine/mois, heures sup par site, retards, journal d'audit, export.
- **Configuration** : identité, sites, photo, budget HS, code direction, export JSON, export paie, réinitialisation.

## Chiffres de la démo

- 22 salariés, 3 sites : Plateau, Almadies, Thiès.
- 18 présents (dont 4 retards), 3 absents (2 à justifier, 1 justifiée), 1 congé → 86 % de présence, 78 % de ponctualité.
- 20,5 h sup / semaine → 82 h / mois → 125 264 FCFA / mois.
- Masse salariale : 4 640 000 FCFA. Retenues d'absences non justifiées : 11 333 FCFA.
- Brut projeté : **4 753 931 FCFA**. Cotisations salariales : 516 549 FCFA. IR simplifié : 329 147 FCFA. **Net à payer : 3 908 234 FCFA**.
- Charges patronales : 627 238 FCFA. **Coût employeur : 5 381 169 FCFA**.
- Formule : taux horaire = salaire / 173,33 ; +15 % au-delà de 40 h, +40 % au-delà de 48 h (CCNI 2019, calcul simplifié).
- Après justification de l'absence de Samba Gaye : brut 4 759 264 FCFA, net 3 912 373 FCFA, coût employeur 5 387 227 FCFA. Après pointage de Khady Faye, les chiffres bougent encore en direct.

## Persistance

| Donnée | Stockage | Durée |
|---|---|---|
| Entreprise, sites, code, préférences | `localStorage` (`wakhtu.company.v1`) | Jusqu'à réinitialisation |
| Lieu affiché sur le kiosque | `localStorage` (`wakhtu.kiosk.location.v1`) | Jusqu'à réinitialisation |
| Déverrouillage direction | `sessionStorage` (`wakhtu.manager.v1`) | Jusqu'à fermeture de l'onglet |
| Pointages, corrections, absences, justificatifs, journal | Mémoire | Jusqu'au rechargement |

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
- Les données sont inventées. Les documents du dossier salarié et les justificatifs joints sont des simulations : aucun fichier réel n'est stocké.
- Les règles CCNI 2019 doivent être validées par un juriste ou un expert-comptable avant un usage réel.
- La paie est une **simulation pédagogique** : les taux CNSS/IPRES, le plafond de 432 000 FCFA, l'abattement, le barème IR et les réductions familiales sont des hypothèses simplifiées de démonstration, non vérifiées comme barème officiel. Ils doivent être vérifiés avec un expert-comptable ou un logiciel de paie agréé avant toute paie réelle.
- La biométrie n'est pas utilisée par défaut, pour rester compatible avec les exigences de la CDP.
- Le code direction est une simulation de séparation des rôles, pas une authentification de production.

## Prochaine étape

Transformer cette démo en pilote réel avec 5 entreprises :

1. Mesurer le temps de préparation de la paie avant / après.
2. Mesurer le taux de pointage quotidien.
3. Chiffrer les heures sup récupérées ou sécurisées.
4. Utiliser ces chiffres comme preuve commerciale.

> **Wakhtu. Chaque heure compte. Faites-la compter.**
