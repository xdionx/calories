# Groceries and households

Shared grocery list built from the week's recipes plus standalone items, sorted by store department with ESTIMATED prices.

- **Files:** `groceries.js` (pure logic: stores Walmart Draper, Smith's, Macey's, Harmons; departments; price estimates), `grocery-ui.js` (screen), `household.js` (household membership and shared rows via Supabase `household_items`), `groceries.css`.
- **Data/SQL:** the "Households" block of `supabase/schema.sql` must have been run for sharing; without it the list works on one device.
- **Gotchas:** prices are rough averages, not live. Real two-account sharing is untested. No console-script or other-tab imports (Dion's rule); idea left: Kroger API via an edge function.
