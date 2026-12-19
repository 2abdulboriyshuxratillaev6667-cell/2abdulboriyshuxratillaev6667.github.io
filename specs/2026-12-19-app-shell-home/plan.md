# Plan: App shell and Home

> **Provisional:** `docs/wireframes/` and `docs/uml/` currently contain no
> designs. Follow the roadmap and README defaults below, then reconcile screen
> details when the photos and diagrams are supplied.

## Task group 1 — Prepare the Expo app shell
1. Review the current Expo Router routes and the effects of
   `npm run reset-project` before removing template example code.
2. Remove the remaining template example screens and content while keeping the
   app startable.
3. Keep the existing TypeScript, Expo, and navigation dependencies; add no
   libraries.

## Task group 2 — Add the three main tabs
1. Provide Home, Menu, and My Bookings tabs using Expo Router.
2. Make Home the initial screen and keep the tabs available on all three main
   screens.
3. Give Menu and My Bookings simple placeholder screens for later roadmap
   phases; do not implement their feature behavior here.

## Task group 3 — Build the Home screen
1. Show the restaurant name, “Silk Road Kitchen”.
2. Include a clearly marked temporary photo placeholder and temporary opening
   hours content until the owner supplies approved assets and hours.
3. Add large, clear “Book a table” and “View menu” buttons, with readable text
   and comfortable touch targets.

## Task group 4 — Connect the Home actions
1. Make “View menu” navigate to the Menu tab.
2. Make “Book a table” navigate to a booking entry placeholder until the
   booking phase supplies its form and route.
3. Check that navigation works and that users can return to Home using the tab
   bar.
