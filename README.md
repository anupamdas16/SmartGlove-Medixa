# Smart Glove MediXa
### Smart Healthcare Monitoring & Gesture-Based Communication Platform

Smart Glove MediXa is an integrated MERN-stack healthcare management and assistive communication platform that combines the MediXa healthcare web application with Smart Glove gesture-recognition functionality.

The platform provides separate dashboards for Patients, Doctors, Caregivers, and Hospital Administrators, enabling structured healthcare information management, patient-caregiver connectivity, appointment management, gesture activity tracking, medical record management, and hospital-level administration.

The application is designed with a modular architecture to support future integration with ESP32-based smart glove hardware.

> **Project Status:** Software Integration Prototype  
> **Technology Stack:** MongoDB, Express.js, React.js, Node.js  
> **Hardware Integration:** Planned – ESP32 firmware and physical hardware testing are not included.

---

## Table of Contents

1. Project Overview
2. Project Objectives
3. Key Features
4. User Roles and Dashboards
5. Smart Glove Functionality
6. System Architecture
7. Technology Stack
8. Project Structure
9. Database Management
10. Authentication and Security
11. Real-Time Communication
12. Medical Records and Reports
13. Appointment Management
14. Hospital Administration
15. Installation and Setup
16. Environment Configuration
17. Running the Application
18. Testing Gesture Recognition
19. API and Hardware Integration
20. Future Scope
21. Known Limitations
22. Disclaimer
23. Author

---

## 1. Project Overview

Smart Glove MediXa is a web-based healthcare management and assistive communication system developed using the MERN stack.

It integrates two major components:

**MediXa Healthcare Platform**
- Patient management.
- Doctor and caregiver connectivity.
- Medical records and prescriptions.
- Appointment scheduling.
- Hospital administration.
- Health reports and analytics.

**Smart Glove System**
- Gesture-based interaction.
- Gesture activity recognition.
- Browser-generated audio feedback.
- Voice announcements using text-to-speech.
- Real-time gesture event updates.
- Future ESP32 hardware integration.

The application provides a centralized environment where different healthcare users can access relevant information according to their roles and permissions.

---

## 2. Project Objectives

The primary objectives are:

- Develop an integrated healthcare management platform.
- Provide separate dashboards for different healthcare users.
- Enable secure patient-doctor and patient-caregiver relationships.
- Implement gesture-based communication functionality.
- Provide real-time updates through Socket.IO.
- Maintain persistent healthcare information using MongoDB.
- Support appointment requests and scheduling.
- Provide digital medical records and downloadable PDF reports.
- Introduce hospital-level administration and management.
- Establish a documented API architecture for future ESP32 integration.

---

## 3. Key Features

### A. User Authentication and Management
- Separate registration and login interfaces.
- Role-based authentication.
- Patient, Doctor, Caregiver, and Hospital Admin accounts.
- Password hashing using bcrypt.
- HttpOnly cookie-based authentication.
- Protected routes and role-based authorization.
- Editable user profiles.
- Profile picture upload and cropping.
- Email and phone-number validation.

### B. Patient Management
- Permanent four-digit Patient Code.
- Unique patient identification.
- Patient profile management.
- Personal health information.
- Medical records management.
- Doctor and caregiver relationship management.
- Appointment requests.
- Gesture activity history.
- Health report generation.

### C. Doctor Management
- Doctor registration with professional information.
- Specialization and qualification details.
- Medical registration number.
- Account verification and activation.
- Patient access requests.
- Patient-approved access management.
- Prescription creation.
- Clinical notes.
- Medical record archive.
- Appointment confirmation and scheduling.
- Patient health reports.

### D. Caregiver Management
- Caregiver registration.
- Patient linking through Patient Code.
- Patient relationship verification.
- Patient information access.
- Gesture activity monitoring.
- Appointment requests.
- Medical record access.
- PDF report downloads.

### E. Hospital Administration
- Dedicated Hospital Management Dashboard.
- Hospital-scoped patient directory.
- Doctor and caregiver management.
- Patient linking and removal.
- Device management.
- Doctor approval management.
- Assignment management.
- Gesture activity monitoring.
- Reports and analytics.

### F. Medical Records
- Prescription creation and management.
- Clinical note creation.
- PDF document uploads.
- JPG and PNG document uploads.
- Medical document downloads.
- Private document storage.
- Relationship-based access control.
- Doctor identification in generated documents.

### G. Real-Time Communication
- Socket.IO integration.
- Real-time gesture event updates.
- Patient and approved-user notifications.
- Persistent notification records.
- Live dashboard updates.

---

## 4. User Roles and Dashboards

The application provides four separate user experiences.

### 4.1 Patient Dashboard

The Patient Dashboard provides access to personal healthcare information.

Features:
- Patient profile.
- Permanent Patient Code.
- Health information.
- Medical records.
- Doctor management.
- Caregiver management.
- Smart Hand device information.
- Gesture activity.
- Appointment management.
- Notifications.
- Health report downloads.

### 4.2 Doctor Dashboard

The Doctor Dashboard provides tools for managing authorized patient relationships.

Features:
- Professional profile.
- Patient search.
- Patient access requests.
- Approved patient management.
- Prescription management.
- Clinical notes.
- Medical records archive.
- Appointment management.
- Patient reports.

Doctor accounts require appropriate verification before activation.

### 4.3 Caregiver Dashboard

The Caregiver Dashboard provides access to information associated with linked patients.

Features:
- Caregiver profile.
- Patient linking.
- Patient information.
- Gesture monitoring.
- Medical records.
- Appointment requests.
- Notifications.
- Patient report downloads.

Caregiver accounts can register without a Patient Code and request or establish patient relationships through the supported linking workflow.

### 4.4 Hospital Admin Dashboard

The Hospital Admin has a separate hospital management interface.

Features:

**Dashboard Overview**
- Total hospital-linked patients.
- Registered doctors.
- Linked caregivers.
- Device statistics.
- Connected and offline device lists.
- Pending doctor approvals.

**Patient Management**
- Searchable patient directory.
- Patient Code linking.
- Patient details.
- Hospital relationship management.
- Patient removal from hospital.

**Doctor Management**
- Doctor directory.
- Professional details.
- Hospital membership status.
- Doctor approval.
- Doctor removal from hospital.

**Caregiver Management**
- Caregiver directory.
- Linked-patient counts.
- Caregiver relationship information.

**Device Management**
- ESP32 device information.
- Wi-Fi connectivity state.
- Last communication time.
- Device-to-patient assignment.

**Assignment Management**
- Doctor assignment.
- Caregiver assignment.
- Patient relationship management.

**Gesture Activity**
- Hospital-wide gesture activity.
- Patient-specific gesture records.

**Reports and Analytics**
- Hospital-scoped statistics.
- Individual patient reports.
- Medical document downloads.

Hospital statistics are calculated using stored hospital-scoped records.

Device connectivity is considered online only when an authenticated heartbeat has been received within the configured 30-second window.

---

## 5. Smart Glove Functionality

The Smart Glove component introduces gesture-based interaction into the healthcare platform.

The application preserves the original Smart Glove gesture mapping, user-facing messages, and browser-generated beep timing patterns.

### Supported Gesture Keys

| Gesture Key | Description |
|---|---|
| INDEX | Index finger gesture |
| MIDDLE | Middle finger gesture |
| RING | Ring finger gesture |
| LITTLE | Little finger gesture |
| THUMB | Thumb gesture |

### Gesture Processing

The software supports:
- Gesture event reception.
- Gesture activity storage.
- Gesture history.
- Real-time event updates.
- Browser-generated beep patterns.
- Voice announcements.
- Monitoring by authorized linked users.

### Audio Feedback

Two browser-based audio mechanisms are included:

1. **Beep Generation:** Browser-generated tones reproduce the original Smart Glove beep timing patterns.
2. **Voice Announcements:** Browser Speech Synthesis provides voice-based announcements.

The browser may require an initial user interaction before audio playback is enabled.

**Important:** The gesture functionality can be tested through the development endpoint without physical hardware.

---

## 6. System Architecture

Smart Glove MediXa follows a client-server architecture based on the MERN technology stack.

### Frontend
The React application provides:
- User interfaces.
- Authentication screens.
- Role-specific dashboards.
- Medical record management.
- Gesture monitoring.
- Appointment interfaces.
- Real-time notifications.

### Backend
The Node.js and Express.js server handles:
- Authentication.
- Authorization.
- User management.
- Patient relationships.
- Medical record operations.
- Appointment processing.
- Gesture event processing.
- Device API endpoints.
- Report generation.
- File management.

### Database
MongoDB provides persistent storage for:
- User profiles.
- Patient information.
- Hospital information.
- Relationships.
- Gesture events.
- Sensor readings.
- Devices.
- Medical records.
- Prescriptions.
- Clinical notes.
- Appointments.
- Notifications.

### Real-Time Layer
Socket.IO supports real-time communication between the server and authorized connected clients.

---

## 7. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js |
| Styling | Tailwind CSS |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, HttpOnly Cookies |
| Password Security | bcrypt |
| Real-Time Communication | Socket.IO |
| API Communication | REST API |
| Document Generation | PDF Generation |
| File Uploads | Backend Upload System |
| Version Control | Git |
| Development Environment | Visual Studio Code |
| Hardware Integration (Future) | ESP32 |

---

## 8. Project Structure

The project is organized into separate frontend, backend, documentation, and hardware-integration directories.

```text
Smart_Glove_MediXa/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── scripts/
│   ├── uploads/
│   ├── utils/
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── dashboards/
│   │   ├── services/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── App.jsx
│   ├── .env.example
│   └── package.json
│
├── docs/
│   ├── API_DOCUMENTATION.md
│   └── ESP32_INTEGRATION_GUIDE.md
│
├── esp32/
│   ├── firmware/
│   └── configuration/
│
├── .gitignore
├── README.md
└── RUN_IN_VSCODE.md
```

*Note: This is a logical overview of the project structure. Individual filenames and additional directories may vary depending on the source version.*

---

## 9. Database Management

MongoDB is used as the primary database.

The application supports persistent storage for:

- User accounts.
- Patient profiles.
- Doctor profiles.
- Caregiver profiles.
- Hospital information.
- Patient relationships.
- Gesture events.
- Sensor readings.
- Smart Glove devices.
- Medical records.
- Prescriptions.
- Clinical notes.
- Appointments.
- Notifications.

### Patient Identification

Each patient receives a permanent four-digit Patient Code.

The system uses:
- Unique MongoDB indexing.
- Collision retry logic.
- Persistent patient identification.
- Patient Code-based relationship linking.

The Patient Code is used for supported patient-linking workflows.

---

## 10. Authentication and Security

The application incorporates several security mechanisms.

- Password hashing using bcrypt.
- JWT-based authentication.
- HttpOnly cookie sessions.
- Role-based authorization.
- Protected backend routes.
- Patient relationship verification.
- Hospital-scoped access control.
- Private prescription file storage.
- Authenticated document downloads.
- Patient approval for doctor access requests.

Sensitive configuration values must be stored in environment variables rather than committed to the repository.

The project has not undergone a formal security audit.

---

## 11. Real-Time Communication

Socket.IO is integrated to provide real-time application updates.

Supported functionality includes:
- Gesture event notifications.
- Patient dashboard updates.
- Caregiver notifications.
- Doctor notifications.
- Approved-user updates.
- Real-time monitoring.

Access to patient-specific information is controlled by backend authorization and relationship checks.

---

## 12. Medical Records and Reports

The platform includes a medical document management system.

### Supported Medical Documents
- Prescriptions.
- Clinical notes.
- PDF documents.
- JPG images.
- PNG images.

### Doctor Features
- Create prescriptions.
- Write clinical notes.
- Upload medical documents.
- Download generated PDFs.
- Access authorized patient medical records.

### Caregiver Features
- Access authorized patient records.
- Download prescriptions.
