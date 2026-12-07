# Accounts and sync

Optional Supabase email+password sign-in and per-item last-write-wins sync. The app always reads/writes localStorage first.

- **Files:** `sync.js` (lazy-loads `vendor/supabase.js`, `callFunction` for edge functions), `accounts-sync.css`. Settings > account UI is `account-ui.js` (`renderAccount`, `bindAccount`, `bindAccountEvents`). Config in `core/config.js` (live and TEST Supabase URL/keys). DB: `supabase/schema.sql` (`sync_items`, `garmin_keys`, household tables).
- **Data model:** every piece of state is a sync "item" (`entry:`, `food:`, `burn:`, `weight:`, `recipe:`, `meal:`, plus `goals`, `settings`, `recent`); list in `core/store.js`.
- **Gotchas:** the sandbox proxy blocks supabase.co, so test with mocks. Signing out removes the account's data from the device. The test site uses its own storage prefix (`test:`) and Supabase project.
