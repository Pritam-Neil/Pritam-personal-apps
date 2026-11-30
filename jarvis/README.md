# JARVIS Control Centre

A room-oriented home control interface prototype for a personal assistant. It explores how room groups, device states, scenes and assistant presence could fit into one calm control surface.

## Run it

Open `index.html` in a modern browser. No build step or dependencies are required.

## Working prototype interactions

- Three room groups with six interactive device switches.
- Local scene selection (Welcome, Focus, Relax, Away).
- Assistant presence toggle.
- Simulated system overview and local activity log.
- Browser-local persistence of room states, scene selection and activity.

## Integration boundary

This is a front-end interface prototype. It does **not** connect to smart-home devices, a microphone, a voice model, Home Assistant, MQTT, an AI service or a home server. Switches and scenes only change local demo state. A real deployment needs an authenticated home-server API, device adapters, permissioned room voice endpoints, reliable state synchronisation and explicit safety controls for consequential actions.

The interface is designed as a starting point for a hybrid, room-aware assistant architecture; it is not a functioning home automation system.
