# Ridepack

A mobile-first group ride planning companion. It gives a crew one shared brief for meetup, lunch stop, destination, rider roster and pre-ride readiness.

## Run it

Open `index.html` in a modern browser. The prototype has no build step or external dependencies.

## Working features

- Edit ride name, date, meetup time, lunch stop, destination, ride lead and pace.
- Add riders and bikes; track each rider as Planned, Ready or Joined.
- Work through a six-point pre-ride checklist.
- Share the ride brief with the device share sheet where supported, or copy it to the clipboard.
- Review local notes for the All-stop and SOS protocols.
- Persist the plan in browser localStorage.

## Important safety and technical boundary

This is a planning prototype, not a live convoy system. It does **not** broadcast SOS or all-stop alerts, share GPS positions, provide push-to-talk, or contact emergency services. The protocol controls add local notes only. Live coordination requires a secure real-time backend, explicit location/microphone permissions, mobile clients, delivery acknowledgements and tested emergency workflows. Never rely on this prototype for rider safety or emergency response.

Data stays in the current browser profile. Share the ride brief with the group separately and agree on hand signals and regroup points before departure.
