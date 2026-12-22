# Jobbee API

Backend REST API for the Jobbee job portal built with Node.js, Express, and MongoDB. Supports JWT authentication, role-based access (`user`, `employer`, `admin`), job management, and resume uploads.

## Tech Stack

- **Node.js** & **Express 5**
- **MongoDB** & **Mongoose**
- **JWT** & **bcrypt**
- **express-fileupload**, **cors**, **express-rate-limit**
- **Nodemailer**

## Environment Variables

Create a `.env` file in the root of `Jobbee-API/`:

```env
PORT=3000
NODE_ENV=development

DB_LOCAL_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_TIME=7d
COOKIE_EXPIRES_TIME=7

SMTP_HOST=your_smtp_host
SMTP_PORT=2525
SMTP_EMAIL=your_smtp_user
SMTP_PASSWORD=your_smtp_password
SMTP_FROM_EMAIL=noreply@example.com
SMTP_FROM_NAME=Jobbee

UPLOAD_PATH=./public/uploads
MAX_FILE_SIZE=2000000

UI_URL=http://localhost:5173
```

> Keep `.env` in `.gitignore`. In production, set `UI_URL` to your deployed frontend URL (no trailing slash).

## Getting Started

```bash
npm install
npm run dev   # development (nodemon)
npm start     # production
```

## Authentication

Protected routes expect the JWT in the request header:

```text
Authorization: Bearer <token>
```

## Main API Routes (`/api/v1`)

- **Health:** `GET /health`
- **Auth:** `POST /register`, `POST /login`, `GET /logout`, `POST /password/forgot`, `PUT /password/reset/:token`
- **Jobs:** `GET /jobs`, `GET /job/:id`, `POST /job/new`, `PUT /job/:id`, `DELETE /job/delete/:id`, `PUT /job/:id/apply`
- **User / Employer / Admin:** `GET /user`, `PUT /user/update`, `PUT /password/update`, `DELETE /user/delete`, `GET /user/jobs/applied`, `GET /jobs/published`, `GET /users`, `DELETE /user/:id/delete`
