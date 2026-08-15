# OJT-Go Architecture

SvelteKit provides role-specific UI surfaces for students, supervisors, coordinators, and registrars. Fastify owns validation, authorization, session handling, credential issuance, and Stellar transaction orchestration.

Anti-fraud logic must detect duplicate sessions, overlapping sessions, unauthorized supervisors, rejected approvals, and revoked credentials.

Student identifiers written on-chain must be pseudonymous hashes, never direct PII.
