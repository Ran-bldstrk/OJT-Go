# OJT-Go Database Migration

Use standard PostgreSQL through `DATABASE_URL`.

Supabase migration path:

1. Create a Supabase project.
2. Set `DATABASE_URL` to the Supabase PostgreSQL connection string.
3. Run Drizzle migrations.
4. Load fictional institutions, companies, students, and placements.
5. Keep evidence files behind a storage adapter.
6. Keep server-side authorization even if RLS is enabled for selected views.
