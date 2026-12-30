# Hysteresis

## Objectif

Cette integration expose un controleur de chauffage et refroidissement a hysteresis simple a Versatile Thermostat via l'API d'algorithmes externes.

Elle est volontairement simple et sert de reference pour les developpeurs qui veulent brancher un autre algorithme dans VT.

## Parametres

### Ecart d'activation

En mode heat, le controleur demande une regulation active quand la temperature de la piece descend sous `target - hysteresis_on`.

En mode cool, le controleur demande une regulation active quand la temperature de la piece depasse `target + hysteresis_on`.

### Ecart de desactivation

En mode heat, le controleur demande une regulation inactive quand la temperature de la piece depasse `target + hysteresis_off`.

En mode cool, le controleur demande une regulation inactive quand la temperature de la piece descend sous `target - hysteresis_off`.

### Puissance active (`max_on_percent`)

La fraction de cycle envoyee au scheduler quand la regulation est active. La valeur `1.0` correspond a 100 % (defaut). Reduire cette valeur permet de plafonner la commande active envoyee au sous-jacent.

Plage : `0.0` – `1.0`. Defaut : `1.0`.

### Puissance inactive (`min_on_percent`)

La fraction de cycle envoyee au scheduler quand la regulation est inactive. La valeur `0.0` correspond a completement ferme (defaut). Definir une valeur non nulle permet de maintenir une vanne partiellement ouverte quand le relais est inactif.

Plage : `0.0` – `1.0`. Defaut : `0.0`.

Lorsque la puissance demandee change, Hysteresis demande a VT de redemarrer
le cycle sans attendre la fin du cycle en cours. La puissance affichee est une
consigne ; l'etat de l'appareil et la temperature peuvent reagir plus tard.

## Attributs de suivi

Le controleur expose sa derniere decision dans `specific_states.hysteresis` :

- `is_active`
- `hvac_mode`
- `on_percent`
- `last_reason`
- `activation_threshold`
- `deactivation_threshold`
- `hysteresis_on`
- `hysteresis_off`
- `max_on_percent`
- `min_on_percent`

## Modes de configuration

Le config flow supporte deux portees :

- des valeurs globales appliquees quand aucune entree specifique au thermostat n'existe
- des reglages specifiques a une entite VT

## Tableau de bord VTherm

Le tableau de bord VTherm (integration `vtherm_dashboard`, version 0.4 ou ulterieure) est un compagnon facultatif. Lorsqu'il est installe, Hysteresis y ajoute ses ecrans automatiquement, sans reglage. Si le tableau de bord est installe apres Hysteresis, redemarrez Home Assistant. Sans lui, rien ne change.

Pour un thermostat qui utilise l'algorithme Hysteresis :

- un widget **Hysteresis** sur l'apercu : si le relais chauffe (ou refroidit), attend ou est a l'arret, la raison de la derniere decision, la temperature de la piece sur une jauge entre les seuils de demarrage et d'arret avec la consigne, et la puissance demandee ;
- une page **Regulation** juste sous l'apercu dans le menu du thermostat : le widget, les seuils, ecarts et puissances en vigueur, et un graphique des dernieres 24 heures (temperature de la piece, consigne, periodes de chauffe du thermostat) ;
- une section **Parametres Hysteresis** en fin de menu, sous un titre **Hysteresis**. Elle indique si le thermostat utilise les reglages par defaut ou ses propres reglages. **Personnaliser ce thermostat** cree ses propres reglages a partir des valeurs en vigueur ; **Revenir aux reglages par defaut** les supprime apres confirmation. Les reglages d'un thermostat qui utilise les reglages par defaut sont affiches en lecture seule.

La configuration generale du tableau de bord contient une section **Hysteresis : reglages par defaut**, sous le meme titre, avec le nombre de thermostats qui les utilisent.

Seul un administrateur peut lire ou modifier les reglages. Une valeur hors de sa plage est refusee sur son champ et rien n'est enregistre. Enregistrer recharge les thermostats concernes, comme le flux d'options.

## Persistance

L'etat du relais est conserve dans le stockage Home Assistant pour reprendre avec un etat coherent apres redemarrage.
