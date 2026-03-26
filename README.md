# MAC Agency Website

Premium full-stack agency site for a studio that offers video editing, video shoots, AI automation, and AI video production.

## Stack

- React + Vite frontend
- Node.js + Express backend
- Responsive cinematic UI with a custom visual system
- Backend-driven site content and lead APIs
- MySQL-ready lead persistence and admin APIs

## Run locally

```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and the backend runs on `http://localhost:5000`.

## Backend API

- `GET /api/health` health check
- `GET /api/site-content` site data for services, portfolio, logos, and brand content
- `POST /api/contact` save a lead and optionally forward it to email/webhook
- `POST /api/auth/admin/login` admin username/password login
- `POST /api/auth/client/login` client portal login
- `GET /api/auth/session` current authenticated session
- `POST /api/auth/logout` clear login session
- `GET /api/admin/leads` admin-only lead list
- `GET /api/admin/summary` admin-only lead summary
- `GET /api/admin/system-status` admin-only storage and integration readiness
- `GET /api/portal/me` client portal profile
- `GET /api/portal/projects` client portal project feed

## Admin Dashboard

Open `http://localhost:5173/admin` in development or `/admin` on production. The dashboard uses the server-side admin username and password.

Open `http://localhost:5173/portal` for the client portal. Demo users are stored in [server/data/client-accounts.json](/C:/Users/User/Desktop/gecy/server/data/client-accounts.json).

## Production build

```bash
npm run build
npm run start
```

The Express server will serve the built frontend from `client/dist` when it exists.

## Environment

Optional frontend env file:

```bash
VITE_API_URL=http://localhost:5000/api
VITE_CONTACT_EMAIL=hello@macstudio.com
VITE_WHATSAPP_NUMBER=923001234567
VITE_BOOKING_URL=https://cal.com/your-handle
```

Optional backend env file:

```bash
PORT=5000
ADMIN_EMAIL=hello@macstudio.com
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change-me-now
AUTH_JWT_SECRET=change-this-jwt-secret
AUTH_COOKIE_NAME=mac_session
AUTH_SESSION_DAYS=7
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=
MYSQL_DATABASE=mac_agency
MYSQL_TABLE_LEADS=leads
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
SMTP_FROM=hello@macstudio.com
CRM_WEBHOOK_URL=https://hooks.example.com/mac-leads
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
TWILIO_WHATSAPP_TO=whatsapp:+923001234567
```
