# OJT-Go Project Manifest

Status: `vertical-slice`

OJT-Go is a verified practicum hour logger for students, supervisors, companies, and schools. It will issue verifiable practicum credentials while keeping student PII off-chain.

This directory now contains a stack-specific vertical-slice MVP with database, Stellar, Soroban, Docker, and CI foundations. Expanded domain workflows and production hardening are next.

## Target Stack

- Frontend: SvelteKit, TypeScript, Tailwind CSS, Superforms
- Backend: Fastify, TypeScript
- Database: PostgreSQL, Drizzle ORM
- Auth: standards-based server sessions with institutional RBAC
- Blockchain: Stellar JavaScript SDK, Soroban Rust
- Local ports: web `3102`, API `4102`

## Contract

- `PracticumCredentialRegistry`

## Primary Workflow

Student session -> supervisor approval -> issue credential -> verify QR.
