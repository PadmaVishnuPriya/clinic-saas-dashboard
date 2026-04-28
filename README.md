# Clinic SaaS Dashboard

A multi-tenant SaaS analytics dashboard for clinics and hospitals built with React, Go, and PostgreSQL.

## Tech Stack

- Frontend: React + Vite + Recharts
- Backend: Go + Gin + GORM
- Database: PostgreSQL
- Auth: JWT
- DevOps: Docker + docker-compose

## Features

- Tenant-aware registration and login
- JWT-based protected APIs
- Dashboard metrics and charts
- Billing summary page
- Patient management
- Appointment management
- PostgreSQL tenant isolation using `tenant_id`

## Project Structure

```text
clinic-saas-dashboard/
  backend/
  frontend/
  database/
  docs/
  docker-compose.yml
```

## Local Setup

### Backend

1. Copy `backend/.env.example` to `backend/.env`
2. Update PostgreSQL credentials
3. Create the database `clinic_saas`
4. Run:

```powershell
cd backend
go mod tidy
go run .\cmd\main.go
```

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and backend runs on `http://localhost:8082`.

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/dashboard/overview`
- `GET /api/billing/summary`
- `GET /api/patients`
- `POST /api/patients`
- `GET /api/appointments`
- `POST /api/appointments`
- `GET /health`

## Notes

- Each business record is tenant-scoped.
- This project is structured as a modular monolith and can be split into microservices later.
