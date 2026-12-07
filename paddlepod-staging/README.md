# PaddlePod staging with the new booking system (test build)

Based on the original staging revision 4f53d660. Deploy exactly as before (Vercel, "Other" framework, no build command, output directory `.`). Keep deployment protection ON. Do not connect the live domain.

## What is new
- `/book/`  redesigned booking page (parallax). `/book/original/` is the original booking page, kept for comparison.
- Every "Book" button opens the new booking screen, preset for the page you are on (Baby page opens Baby classes, Play opens play, and so on).
- Booking blocks with live places on Home, Swim, Learn to swim, each Nemo page, Play, Venues. Customer zone has "My bookings" (move, cancel).
- The contact, find-my-class and newsletter forms now save enquiries instead of showing the staging alert.
- Bottom-left switch: **New system / Original** (per browser). Original sends every Book button to the original page.
- `/staff/` staff area: bookings and availability, age-gap checks, waiting list and move requests, class ages at next term, enquiries, teacher profiles (observation form, teacher matrix, coordinator log, training and goals), themes for CPD, rota with weekly plans.

## How testing works
All data is stored in the browser (localStorage) and shared between the website pages and `/staff/` on the same site, so a booking made on a phone appears in the staff area **on that same phone/browser**. It is not shared between devices yet. No payment is taken and no email or text is sent. Use "Reset test data" in the staff area to clear.
`pp/store.js` is the single data layer; replace its functions with calls to a real database to share data between devices.

## Files
`pp/store.js` data and rules · `pp/book.js`, `pp/book.css` booking screen · `pp/page.js`, `pp/page.css` /book/ page · `staff/` staff area · `staging.js` integration and switch.
