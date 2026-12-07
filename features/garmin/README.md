# Garmin, Apple Health and burned calories

Calories burned per day and the eaten-vs-burned (deficit) card.

- **Files:** `garmin.js` (client; calls the `garmin` Edge Function via `sync.callFunction`), `garmin-ui.js` (deficit/surplus card, Garmin settings form, Today sync button, burned-calories dialog, Apple Health URL import), `garmin.css` (the energy balance card). Server side: `supabase/functions/garmin/index.ts` (deployed by Dion from the dashboard; key stored in table `garmin_keys`).
- **Data:** `burn:<date>` `{active, resting, source: garmin|manual|health}`; weight comes back from the same function when `include` has `weight`.
- **Apple Health:** open the app with `?burn=DATE&active=N&resting=N` (`importBurnFromUrl` in `garmin-ui.js`).
