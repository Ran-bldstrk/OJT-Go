# OJT-Go Deployment

The web app should deploy to Cloudflare Pages or Vercel-compatible hosting. The API should deploy to Railway, Fly.io, Render, or container-compatible hosts.

PostgreSQL is configured through `DATABASE_URL` and must remain portable across Supabase, Neon, RDS, Cloud SQL, Azure PostgreSQL, and self-hosted PostgreSQL.
