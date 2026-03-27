# Homecare Services Platform

A full-stack web application similar to Urban Company, built with **React + Node/Express + Firebase**.

## Project Structure

```bash
home-service-platform/
├── backend/                 # Express REST API
├── frontend/                # React client (Vite)
├── sample-data.json         # Seed data for services/users/bookings
└── README.md
```

## Features

- Multi-role system: **Customer, Service Provider, Admin**
- Firebase Authentication with role-based authorization
- Service management (CRUD)
- Booking workflow with status updates (pending/accepted/completed/rejected)
- Real-time booking updates via Firestore listeners
- Dashboards for each role
- Search/filter services
- Basic notifications
- Profile management
- Bonus: image upload support (Firebase Storage) + rating/reviews

---

## Prerequisites

- Node.js 20+
- npm 10+
- Firebase project with:
  - Authentication (Email/Password enabled)
  - Firestore Database
  - Storage bucket
  - Service account key (for backend)

---

## 1) Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Backend `.env` reference

```env
PORT=5000
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_service_account_client_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
CLIENT_URL=http://localhost:5173
```

> Important: keep escaped newlines (`\n`) in `FIREBASE_PRIVATE_KEY`.

---

## 2) Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### Frontend `.env` reference

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=sender_id
VITE_FIREBASE_APP_ID=app_id
```

---

## 3) Seed Sample Data

1. Create users in Firebase Authentication manually (customer/provider/admin).
2. Call seed script:

```bash
cd backend
npm run seed
```

This inserts services and demo bookings from `sample-data.json`.

---

## Local Run (Both Apps)

Open two terminals:

```bash
# terminal 1
cd backend && npm run dev

# terminal 2
cd frontend && npm run dev
```

Frontend: `http://localhost:5173`
Backend health: `http://localhost:5000/health`

---

## API Overview

- `POST /api/auth/register-profile`
- `GET /api/users/me`
- `PATCH /api/users/me`
- `GET /api/users` (admin)
- `GET /api/services`
- `POST /api/services` (admin/provider)
- `PATCH /api/services/:id` (admin/provider owner)
- `DELETE /api/services/:id` (admin/provider owner)
- `POST /api/services/:id/reviews`
- `GET /api/bookings`
- `POST /api/bookings`
- `PATCH /api/bookings/:id/status`
- `GET /api/notifications`
- `PATCH /api/notifications/:id/read`

---

## Deployment Notes

- Backend can be deployed to Render/Railway/Fly.io.
- Frontend can be deployed to Vercel/Netlify.
- Set environment variables in deployment dashboards.
- Enable CORS for deployed frontend URL.

---

## Scalability Considerations

- Role-based middleware and service layer separation
- Shared API client and reusable UI components
- Firestore indexes for high-volume query fields (role, providerId, customerId, status)
- Keep media in Firebase Storage and metadata in Firestore

