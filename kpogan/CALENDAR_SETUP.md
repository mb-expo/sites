# Villa availability calendar setup

The page is hosted on GitHub Pages, so the shared calendar uses Supabase for its database and host sign-in. The page only exposes booked date ranges; it does not store guest names or contact details. Airbnb and other listing calendars are not synced yet.

## 1. Create the Supabase project

Create a Supabase project for Villa Yovokomé and wait for its database to finish provisioning.

## 2. Create the booking table

In the Supabase Dashboard, open **SQL Editor**, paste and run:

[`supabase/migrations/202612290001_villa_bookings.sql`](supabase/migrations/202612290001_villa_bookings.sql)

The migration creates a table with an overlap constraint, restricts public access to check-in/check-out dates, and enables real-time updates when the Supabase real-time publication is available.

## 3. Create the host login

In **Authentication → Settings**, disable public sign-ups. Then use **Authentication → Users → Add user** to create an account for each trusted host who may add or remove confirmed dates. Do not share a service-role or secret API key with the website.

## 4. Connect the website

In the project’s **Connect** or **API Keys** settings, copy the project URL and the **publishable** key (the legacy `anon` key also works). Add them to `calendar-config.js`:

```js
window.VILLA_CALENDAR_CONFIG = Object.freeze({
  supabaseUrl: 'https://YOUR_PROJECT_REF.supabase.co',
  supabaseAnonKey: 'YOUR_PUBLISHABLE_KEY',
});
```

These browser values are public by design; the database policies protect the booking data. Never put a service-role or secret key in this file.

## 5. Publish and test

Commit and push the configured file to `main`. Open the villa page, confirm that the availability calendar loads, sign in under **Host calendar management**, and add a test booking. Check that its overnight dates appear as booked in a separate browser, then remove the test booking.

For each confirmed reservation, a host signs in and adds the check-in and check-out dates. Visitors see the blocked dates and cannot select an overlapping stay. Removing a cancelled booking releases its dates. The 50% deposit/payment is still confirmed manually through the existing WhatsApp flow; entering dates in this calendar does not collect payment.
