# Architecture Overview

## Multi-Tenancy

- Each clinic or hospital is represented as a `tenant`
- Each user belongs to one tenant
- Each protected request carries `tenant_id` inside the JWT
- Every business entity should include `tenant_id`

## Current Modules

- Auth
- Dashboard
- Billing
- Tenant and user models

## Expansion Path

- Add patients table
- Add appointments table
- Add subscription invoices
- Add role permissions
- Add audit logging
