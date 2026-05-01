# Clinic SaaS Dashboard

A multi-tenant SaaS analytics dashboard built for **clinics and hospitals** using **React, Go, and PostgreSQL**.

This project demonstrates how a healthcare-focused SaaS platform can support **multiple organizations in a single application** while keeping each clinic's data isolated, secure, and independently manageable.

## Project Overview

The application is designed as a clinic operations dashboard where each hospital or clinic acts as a separate **tenant**.  
Every tenant can:

- register its own account
- log in securely
- manage patients
- manage appointments
- view subscription and billing information
- monitor analytics through a dashboard

The project follows a **modular monolith** architecture with clear backend modules and a frontend organized by pages and reusable components. It is structured in a way that can later be extended into microservices if needed.

## What This Project Shows

This project is meant to showcase:

- SaaS architecture understanding
- Multi-tenancy design
- JWT-based authentication and authorization
- PostgreSQL-based tenant isolation
- Full-stack integration using React and Go
- Dashboard and billing UI for a real business use case
- Docker-based containerization support

## Tech Stack

### Frontend

- React
- Vite
- React Router
- Axios
- Recharts

### Backend

- Go
- Gin
- GORM
- JWT
- bcrypt

### Database

- PostgreSQL

### DevOps / Deployment Ready

- Docker
- docker-compose

## Core Features

- Tenant-aware registration and login
- JWT-protected API routes
- Tenant-based dashboard overview
- Billing summary page
- Patient management
- Appointment management
- Seeded starter data for new tenants
- Clean SaaS-style dashboard UI
- Upgrade details page for subscription plans

## Multi-Tenancy Design

This project is built around the concept of **tenant isolation**.

### Tenant Model

Each clinic or hospital is stored as a `tenant`.

### User Isolation

Every user belongs to exactly one tenant using:

- `tenant_id`

### Business Data Isolation

Every important business record is tied to a tenant:

- users
- patients
- appointments

### Request Isolation

After login:

- the backend issues a JWT
- the JWT contains `userId`, `tenantId`, and `role`
- protected routes extract the tenant from the token
- all database queries are filtered using that tenant context

This ensures that one clinic cannot access the records of another clinic.

## How the Application Works

### 1. Registration

When a user registers:

- a new tenant is created
- the first owner user is created
- a JWT token is returned
- sample patient and appointment data are seeded for demo use

### 2. Login

When a user logs in:

- credentials are verified
- the matching tenant is loaded
- a JWT is generated
- frontend stores tenant and user information in local storage

### 3. Dashboard

The dashboard displays tenant-specific information such as:

- active users
- patients
- appointments
- monthly revenue
- utilization insights
- recent appointment activity

### 4. Patients Module

Users can:

- view all patients for their tenant
- create new patients

### 5. Appointments Module

Users can:

- view tenant appointments
- create new appointments
- associate appointments with existing patients

### 6. Billing Module

Users can:

- view the current plan
- view usage summary
- view invoice history
- open upgrade details and compare plans

## Project Structure

```text
clinic-saas-dashboard/
  backend/
    cmd/
    config/
    controllers/
    middleware/
    models/
    routes/
    utils/
  frontend/
    src/
      components/
      context/
      pages/
      services/
  database/
  docs/
  docker-compose.yml
  README.md
```

## Backend Modules

### Models

- `Tenant`
- `User`
- `Patient`
- `Appointment`

### Controllers

- authentication
- dashboard
- billing
- patients
- appointments

### Middleware

- JWT authentication
- CORS handling

### Utilities

- password hashing
- JWT generation and parsing
- tenant seed data
- slug generation

## API Endpoints

### Public Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /health`

### Protected Routes

- `GET /api/dashboard/overview`
- `GET /api/billing/summary`
- `GET /api/patients`
- `POST /api/patients`
- `GET /api/appointments`
- `POST /api/appointments`

## Database Entities

Current primary tables:

- `tenants`
- `users`
- `patients`
- `appointments`

Each business table includes tenant awareness through `tenant_id`.

## Frontend Pages

- Login
- Register
- Dashboard Overview
- Patients
- Appointments
- Billing
- Upgrade Details

## Setup Instructions

## 1. Clone the Project

```powershell
git clone https://github.com/PadmaVishnuPriya/clinic-saas-dashboard.git
cd clinic-saas-dashboard
```

## 2. Create PostgreSQL Database

Open PostgreSQL:

```powershell
psql -U postgres
```

Then run:

```sql
CREATE DATABASE clinic_saas;
\q
```

If the database already exists, that is fine.

## 3. Configure Backend Environment

Copy:

- `backend/.env.example`

to:

- `backend/.env`

Example:

```env
PORT=8082
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=clinic_saas
DB_SSLMODE=disable
JWT_SECRET=supersecretkey
```

## 4. Run Backend Locally

```powershell
cd backend
go run .\cmd\main.go
```

Backend will run on:

- `http://localhost:8082`

Health check:

- `http://localhost:8082/health`

## 5. Run Frontend Locally

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend will run on:

- `http://localhost:5173`

## 6. Run with Docker

If Docker Desktop is installed, you can run the full stack with one command:

```powershell
docker compose up --build
```

This starts:

- PostgreSQL on `5432`
- Go backend on `8082`
- React frontend on `5173`

To stop containers:

```powershell
docker compose down
```

## Demo Flow

To test the project:

1. Open the register page
2. Create a clinic account
3. Login with that account
4. View tenant dashboard
5. Open Patients and add a patient
6. Open Appointments and create an appointment
7. Open Billing and view current plan
8. Click `Upgrade Plan` to open plan comparison details

## Docker Support

The project includes:

- `backend/Dockerfile`
- `frontend/Dockerfile`
- `backend/.dockerignore`
- `frontend/.dockerignore`
- `docker-compose.yml`

This makes the application easier to package, share, and run consistently across systems.

## Why This Project Is Strong

This is not just a CRUD application. It demonstrates:

- a real SaaS domain
- tenant-based architecture
- secure role-aware auth flow
- backend and frontend integration
- dashboard and subscription concepts
- structured code organization for scalability
- Docker-based deployment readiness

## Future Improvements

Possible next enhancements:

- edit and delete for patients and appointments
- role-based access control with more roles
- real subscription upgrades
- payment gateway integration
- analytics from real appointment data trends
- audit logging
- CI/CD pipeline
- deployment to cloud infrastructure

## Author

**Padma Vishnu Priya**

GitHub:
[https://github.com/PadmaVishnuPriya](https://github.com/PadmaVishnuPriya)
