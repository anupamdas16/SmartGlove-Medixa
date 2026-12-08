# Project architecture and limitations

## Frontend

The frontend is based on the supplied MediXa React/Vite client. Its original landing page composition, scrolling sections, illustrations, Tailwind styling and source assets remain in place. The role cards and header authentication actions now navigate to role-specific registration/login paths. Integrated dashboards share a MediXa blue/white visual language and role-filtered navigation.

## Backend

The integrated backend is an Express/Mongoose service with a Socket.IO server. Models are grouped in `backend/models/index.js`; authentication and device authentication middleware are in `backend/middleware`; access helpers are in `backend/services/access.js`. All protected reads/writes validate session, role and patient relationship server-side.

## Roles and access model

- Patient: own profile, Patient Code, readings, gestures, devices and reports.
- Caregiver: only patients linked during successful code/name verification.
- Doctor: only patients whose access request has been approved by the patient.
- Hospital Admin: only patients linked to the admin's own active hospital.

Doctor and hospital-admin accounts are pending until external verification. Local development approval is described in the root README.

## Data provenance

- `source=device`: received from a device-authenticated API call.
- `source=manual`: entered by an authorized doctor.
- `source=development-test`: created through a development-only test endpoint.

The app does not create fake sensor readings. Development gesture test events are visibly classified as test data in MongoDB. Hardware state is updated only after authenticated communication.

## Gesture implementation inherited from source

The original gesture keys, messages and beep durations from the Smart Glove React frontend are preserved. The archive contains no separate beep sound files; the original implementation synthesized tones in the browser with Web Audio. The integrated frontend keeps those beep patterns and uses browser text-to-speech for message playback. No new gesture meanings were invented.

## Security notes

Passwords use bcryptjs. Session JWTs are set in HttpOnly cookies. API endpoints enforce roles and patient relationships. Device endpoints require a separate device token. Production deployment still requires HTTPS, strong secrets, restricted CORS, MongoDB network controls, backup policy, security review, audit logging, rate limits tuned to deployment, and credential rotation. This prototype is not a formally audited system.

## Current known limitations

- Physical firmware and device testing are not completed.
- The supplied firmware protocol's sensor body differs from the normalized sensor API; confirm/implement an adapter after the hardware developer signs off on the contract.
- Doctor credential checks and hospital-admin approval are external/manual.
- UI flows for every administrative operation are not complete; backend APIs provide core authorization and linkage foundations.
- No formal automated test suite or security audit is included.
- No medical-grade validation is performed.
