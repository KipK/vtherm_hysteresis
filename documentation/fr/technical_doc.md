# Documentation technique

## Architecture

Le depot reprend la structure d'une integration complete d'algorithme externe :

- `__init__.py` enregistre la factory dans `VThermAPI`
- `factory.py` expose l'identifiant utilise par VT pour instancier le handler
- `handler.py` implemente le cycle de vie attendu par `InterfacePropAlgorithmHandler`
- `hysteresis/controller.py` contient la loi de regulation isolee
- `config_flow.py` fournit les entrees globales et par thermostat ; ses champs viennent de `config_fields.py`, partage avec les commandes du tableau de bord
- `dashboard.py` sert et declare le module facultatif du tableau de bord VTherm (`www/vtherm-hysteresis.js`, compile depuis `ui/`) via `VThermAPI.register_ui_plugin`, seulement quand `vtherm_dashboard` est charge
- `dashboard_api.py` fournit les commandes WebSocket admin `vtherm_hysteresis/config/get`, `config/save` et `config/scope` utilisees par les reglages du tableau de bord

## Contrat d'interface

Le handler implemente les methodes suivantes de `vtherm_api.interfaces.InterfacePropAlgorithmHandler` :

- `init_algorithm`
- `async_added_to_hass`
- `async_startup`
- `remove`
- `control_heating`
- `on_state_changed`
- `on_scheduler_ready`
- `should_publish_intermediate`
- `update_attributes`

Chaque methode est conservee dans le scaffold meme quand le cas hysteresis ne demande pas de logique complexe, afin de montrer ou se place chaque point d'extension.

## Changements d'entity id

Home Assistant peut changer l'entity id de l'entite climate VT (renommage dans le registre des entites). Le handler n'est pas une entite et ne garde rien qui depende de cet entity id :

- les entrees par thermostat stockent le unique id VT, resolu par le flux de configuration via le registre des entites
- la cle du `Store` vient du nom du thermostat
- `thermostat.entity_id` est lu au moment ou il sert, jamais mis en cache

Un plugin qui ajoute ses propres entites liees au thermostat (un capteur de diagnostic par exemple) doit suivre les changements d'entity id de l'entite climate : Home Assistant ne reajoute jamais une entite quand l'entite d'une autre integration est renommee. Suivre `async_track_entity_registry_updated_event` sur l'entity id du climate et deplacer les ecoutes d'etat vers le nouvel entity id. Chaque classe d'entite du plugin qui definit `async_added_to_hass` ou `async_will_remove_from_hass` definit aussi `async_entity_id_changed`, pour que Home Assistant change son propre entity id en place.

## Interaction avec le scheduler

Le controleur ne commute pas le materiel directement. Il calcule un `on_percent` et transmet cette consigne au cycle scheduler VT :

- `max_on_percent` est envoye quand la regulation heat ou cool est active (defaut `1.0`)
- `min_on_percent` est envoye quand la regulation heat ou cool est inactive (defaut `0.0`)

Les deux valeurs sont configurables par thermostat, permettant de plafonner la puissance active a 80 % ou de maintenir une vanne legerement ouverte quand la regulation est inactive.

Le handler force le redemarrage du cycle quand la puissance demandee change.
Il compare le calcul courant a la derniere consigne transmise au scheduler,
car VT peut recalculer le controleur avant d'appeler le handler.

## Diagnostics publies

Le handler publie un payload de diagnostic compact dans `specific_states.hysteresis` avec l'etat du relais, le mode HVAC normalise, le `on_percent` demande, la derniere raison de decision et les seuils utilises par le dernier calcul.
