# Plan: Menu list

> **Approved.** The roadmap and requirements follow Phase 2. No menu
> photos or approved restaurant menu/prices are available yet. The sample data
> below is illustrative and must be identified as such in the app.

## Task group 1 — Add local mock menu data
1. Add a TypeScript `MenuItem` model with `id`, `name`, `description`,
   `category`, `priceUzs`, `photo`, and optional `preparationMinutes` fields.
2. Add a small local menu dataset with illustrative Silk Road dishes and UZS
   prices. Mark its data as sample data, not the restaurant's confirmed menu.
3. Set each current `photo` value to a local placeholder key so the screen can
   render a clearly labeled “Photo coming soon” block until approved photos are
   supplied.
4. Add no libraries or remote data sources.

## Task group 2 — Show the menu list
1. Replace the Menu tab placeholder with a scrollable list grouped by category.
2. Show each dish's local photo placeholder, name, and price formatted in UZS.
3. Keep category headings and dish text readable, with comfortable spacing and
   touch-sized item rows on a phone.
4. Clearly label the menu and prices as illustrative sample content.

## Task group 3 — Keep Phase 2 within scope
1. Keep the existing Home and My Bookings tabs unchanged.
2. Do not add a dish details route, item selection, pre-order, or booking flow.
3. Leave the app runnable with the current Expo and React Native dependencies.

## Validation
1. Run `npx tsc --noEmit` from the project root.
2. Start the app and check the Menu tab on a phone or simulator.
3. Confirm category grouping, dish names, labeled local photo placeholders,
   illustrative UZS prices, readable text, and usable touch targets.
4. Confirm tapping menu rows does not open a dish details screen.
