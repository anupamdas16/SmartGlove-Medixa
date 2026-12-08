# Smart Glove MediXa — Updated VS Code Project

Integrated MediXa + Smart Glove MERN application. The original MediXa landing-page components and image assets are retained as the visual foundation. The original Smart Glove gesture keys, user-facing messages and browser beep timing patterns are carried into the integrated application.

> **Important:** This is a software integration prototype, not a medical device or a clinical decision system. It does not diagnose, monitor emergencies, or validate the accuracy of sensor readings. Do not use it for medical decisions. ESP32 firmware and physical hardware testing are explicitly out of scope.

## Included

- Original vertically scrolling MediXa homepage and its existing landing-page sections/assets.
- Separate patient, caregiver, doctor and hospital-admin registration/login paths and dashboards.
- Four-digit permanent patient code with unique MongoDB index and collision retry.
- Caregivers can link patients by four-digit code; doctor access requests require patient approval; hospital admins link patients within their hospital.
- HttpOnly cookie session, bcrypt password hashing, role checks and relationship-based patient authorization.
- MongoDB persistence for profiles, relationships, gesture events, sensor readings, devices, records, prescriptions, notes and notifications.
- Socket.IO updates to the patient and approved linked users.
- Original Smart Glove gesture mapping and beep timing pattern. Browser speech synthesis is used for voice announcements.
- PDF reports generated from persisted readings, gesture events, prescriptions, clinical notes and medical records.
- Persistent profile-picture uploads for Patient, Doctor, Caregiver and Hospital Admin accounts.
- Doctor and Caregiver Medical Records workspace with prescription upload/download and clinical-note PDF download.
- Private prescription file storage with authenticated, relationship-checked downloads.
- Device API endpoints and a documented hardware contract. No fake connected status or fake sensor readings.

## Hospital Admin management workspace

The Hospital Admin has a separate Hospital Management Dashboard rather than the Patient health dashboard. Its navigation includes:

- Dashboard overview with hospital-scoped patient, doctor, caregiver and device counts.
- Patient Management with Patient Code linking and searchable hospital patient directory.
- Doctor Management with professional details and hospital membership status.
- Caregiver Management with linked-patient counts.
- Device Management with ESP32/Wi-Fi state, last communication and device-to-patient assignment.
- Assignment Management to link an active doctor or caregiver to a hospital-linked patient.
- Gesture Activity across hospital-linked patients.
- Reports & Analytics with individual patient report downloads.

Hospital statistics and device states are calculated from stored hospital-scoped records. Device connectivity is considered online only when the device has sent an authenticated heartbeat within the configured 30-second window. An empty or stale device record is not shown as live.

## Requirements

- Windows 10/11
- Node.js 20 LTS or newer (Node 20 recommended)
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas database
- Visual Studio Code

## Windows PowerShell setup

1. Extract `Smart_Glove_MediXa_Updated_VSCode.zip` to a folder such as `C:\Projects\Smart_Glove_MediXa_VSCode`.
2. Open VS Code, choose **File → Open Folder**, and select that folder.
3. Start MongoDB locally, or create an Atlas database and copy its connection URI.
4. Open a PowerShell terminal in VS Code and install backend packages:

```powershell
cd backend
Copy-Item .env.example .env
notepad .env
npm install
```

5. Edit `backend\.env`:
   - `MONGODB_URI`: for local MongoDB use `mongodb://127.0.0.1:27017/medixa_smart_glove`.
   - `JWT_SECRET`: replace with a long random secret of at least 32 characters.
   - `DEVICE_TOKEN`: replace with a separate long random device secret; share it only with the hardware developer.
   - Keep `CLIENT_ORIGIN=http://localhost:5173` for the default local frontend.
6. In the backend terminal run:

```powershell
npm run dev
```

7. Open a **second** VS Code terminal for the frontend:

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

8. Open `http://localhost:5173` in your browser. Backend health endpoint: `http://localhost:5000/api/health`.

Do not close either terminal while using the application.

## Registering and linking users

- **Patient:** choose Patient in “Who are you?” and register. The dashboard displays the generated four-digit Patient Code. The code is generated once and remains associated with the patient in MongoDB.
- **Caregiver:** register with the patient's exact name and four-digit code. The server normalizes case and repeated spaces before matching. A verified caregiver relationship is created.
- **Doctor:** register with specialization, qualification and medical registration number. Doctor accounts start pending until an authorized operator verifies them. Once active, a doctor can request patient access using the Patient Code; the patient must approve the request.
- **Hospital Admin:** register with hospital details. Hospital-admin accounts start pending. Once activated and the hospital is active, the admin can link patients by Patient Code through `POST /api/hospital/patients/link`.

### Approving a pending doctor or hospital-admin account (local development)

Account verification is deliberately not self-service. After checking the person's credentials outside the app, an operator can activate an account from the backend folder:

```powershell
npm run approve:account -- doctor@example.com
```

The script activates the matching account. For hospital admins it also activates the associated hospital. Do not expose this command or database credentials to ordinary users.

## Testing gestures without hardware

1. Sign in as a patient.
2. In the browser developer console, use the documented development-only endpoint with the session cookie automatically included. Example using `fetch`:

```javascript
fetch('http://localhost:5000/api/dev/test/gesture', {
  method: 'POST',
  credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ gesture: 'INDEX' })
}).then(r => r.json()).then(console.log);
```

The supported development test keys are `INDEX`, `MIDDLE`, `RING`, `LITTLE`, `THUMB`. Test records are explicitly stored with `source: development-test` and `demo: true`; they are not device readings. The endpoint returns 404 in production.

On a linked caregiver/doctor dashboard, open Gesture Recognition/Monitoring and click **Enable sound** before expecting browser audio. The original Smart Glove beep patterns are synthesized by the browser from the original timing map; no separate audio files were present in the supplied Smart Glove archive. Speech uses browser text-to-speech. Browser policies may prevent playback until a user gesture.

## PDF reports

The patient can download their own report. A caregiver or doctor can download a report only when the backend confirms an approved patient relationship. Reports include saved health readings, gesture records, medical records, prescriptions and clinical notes.

## Hardware connection later

No ESP32 firmware has been created or included. The `esp32/firmware` and `esp32/configuration` directories are intentionally empty. See `docs/ESP32_INTEGRATION_GUIDE.md` and `docs/API_DOCUMENTATION.md` before the hardware developer integrates firmware.

## Project commands

Backend terminal: `cd backend; npm run dev`  
Frontend terminal: `cd frontend; npm run dev`  
Frontend production build: `cd frontend; npm run build`  
Backend production start: `cd backend; npm start`

## Known limitations / verification notes

- Physical ESP32, Wi-Fi, sensor and firmware interoperability has not been tested because firmware/hardware were explicitly excluded.
- The Smart Glove archive supplied no standalone beep audio files. Its original browser-generated tone patterns are preserved; speech is browser TTS.
- Doctors and hospital admins require external verification; this project does not implement a government/medical-board credential verification service.
- Hospital admin linking and dashboards are scoped to the admin's own hospital relationship records.
- The supplied MediXa homepage includes promotional statistics and content from the original project; these are preserved as website content and are not live operational metrics.
- This project has not undergone a formal security audit or clinical validation.


## Latest role and medical-record updates

- Hospital Admin can remove patients and doctors from the hospital without deleting their global accounts.
- Patients have Medical Records and Doctors pages.
- Doctors have separate Prescriptions and Clinical Notes authoring pages plus a Medical Records archive; text entry and PDF/JPG/PNG uploads are supported.
- Prescription and clinical-note PDF downloads identify the doctor who created the record.
- Hospital Admin can download medical documents and health reports for hospital-linked patients.
- SmartHand device details are limited to Patient and Hospital Admin roles, not Doctor or Caregiver.
- Registration requires a valid email and exactly 10 phone digits; login validates email format.


## Recent UI and onboarding updates
- Patient device connectivity is presented in a consolidated Smart Hand Device Information card.
- Patient, Doctor and Caregiver dashboards use the Hospital Admin blue banner style.
- Doctors and caregivers can register without a Patient Code; patient access is requested later through Patient Search and requires patient approval.
- Caregiver accounts activate immediately. Doctor accounts require approval by the registered active hospital.
- Doctor/Caregiver dashboards show an intentional empty state before patient authorization.
- Profile avatar navigation, sidebar scrolling and mobile responsive refinements are included.


## Additional project updates

The updated source now includes:
- Appointment requests for Patients and Caregivers, with Doctor confirmation/decline and doctor-assigned appointment times.
- Persistent appointment notifications and a PDF confirmation receipt endpoint.
- Editable profile fields with protected role and permanent Patient Code fields.
- Patient height, weight, blood group and date of birth fields; caregiver/doctor date of birth fields.
- Adjustable crop controls for profile images and the Home Page SmartHand image.
- Hospital Admin dashboard statistic-card navigation, including connected/offline device lists and pending doctor approvals.
- Home Page SmartHand image replacement by an authenticated Hospital Admin. The uploaded/cropped image is stored by the backend and served to all visitors.

### Important setup notes
1. Start MongoDB before the backend.
2. Copy `backend/.env.example` to `backend/.env` and replace the placeholder JWT and device secrets.
3. Run `npm install` in both `backend` and `frontend`.
4. The SmartHand homepage image upload is enabled for a signed-in Hospital Admin account.
5. The ESP32 firmware is not bundled; hardware connectivity still depends on the documented device API and real ESP32 heartbeat messages.
6. Frontend and backend source syntax was checked in this environment. A full Vite production build could not be run here because npm dependency installation did not complete in the build environment. Run `npm install` and `npm run build` locally as described in `RUN_IN_VSCODE.md`.
