# Jobbee UI

A role-based job portal frontend built with React, Vite, Tailwind CSS, React Router, and Zustand.

**Live URL:** https://jobbeee.vercel.app

## Features

- **Authentication:** Register (Job Seeker / Employer), Login, Logout with persisted auth state (Zustand)
- **Job Seeker (`user`):**
  - Browse available jobs
  - Apply to jobs with resume upload (`.pdf`, `.doc`, `.docx`)
  - Track applied jobs (already-applied jobs show a disabled **Already Applied** button)
- **Employer (`employer`):**
  - View posted jobs
  - Create, edit, and delete jobs
- **Admin (`admin`):**
  - Admin dashboard to manage users and jobs
- **Shared:**
  - Profile page (view & update name and email)
  - Role-based protected routes and Navbar navigation

## Demo Login Credentials

| Role | Email | Password |
| --- | --- | --- |
| **User (Job Seeker)** | `user@plutas.ai` | `user@123` |
| **Employer** | `employer@plutas.ai` | `employer@123` |
| **Admin** | `admin@plutas.ai` | `admin@123` |

## Tech Stack

- **React 19** & **Vite**
- **Tailwind CSS v4**
- **React Router DOM v7**
- **Zustand** (with `persist` middleware)
- **React Icons**

## Project Structure

```text
Jobbee-ui/
├── public/
├── src/
│   ├── components/
│   │   ├── JobApplyModal.jsx
│   │   ├── JobCard.jsx
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── AdminDashboard.jsx
│   │   ├── AppliedJobs.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── PostJob.jsx
│   │   ├── Profile.jsx
│   │   └── Register.jsx
│   ├── services/
│   │   ├── api.js
│   │   └── apiServices.js
│   ├── store/
│   │   └── authStore.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env
├── package.json
└── vite.config.js
```

## Environment Variables

Create a `.env` file in the root of `Jobbee-ui/`:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

> **Note:** Vite only exposes environment variables that start with `VITE_`. In production (e.g., Vercel), set `VITE_API_URL` to your deployed backend URL ending in `/api/v1` and redeploy.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run ESLint
npm run lint
```
