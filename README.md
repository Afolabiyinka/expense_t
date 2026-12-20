# Expense Tracker

## Supabase setup

1. Create a Supabase project and enable Email authentication under **Authentication → Providers**.
2. Copy `.env.example` to `.env.local` and set:
   - `VITE_SUPABASE_URL` to the project URL.
   - `VITE_SUPABASE_PUBLISHABLE_KEY` to the project's publishable key (`sb_publishable_...`). Do not use a secret or service-role key in the frontend.
3. Apply `supabase/migrations/20261220120000_create_finance_tables.sql` in the Supabase SQL Editor, or run it through your existing Supabase CLI workflow.
4. Configure the project's allowed Site URL and redirect URLs for local development and production. If email confirmation is enabled, users confirm their email before signing in.
5. Run `npm install` and `npm run dev`.

The migration seeds standard categories once for each new account using a narrowly scoped Auth trigger. Categories and transactions are protected by database RLS; each user can only access rows with their own `auth.uid()`.

To refresh the TypeScript schema after changing the migration, run `npx supabase gen types typescript --project-id <project-id> --schema public` and update `src/types/database.types.ts` with the generated output. No credentials or hosted-database changes were applied as part of this integration.