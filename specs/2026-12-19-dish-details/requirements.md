# Requirements: Dish details

> **Status: Approved.** This feature reuses Phase 2's illustrative
> local menu data. Its sample dish content and prices are not approved
> restaurant information.

## Goal
Let a guest open a dish from the menu list and see its details, then return to
the menu.

## In scope
- Make a menu item row navigate to a pushed Expo Router stack screen for that
  item's id.
- Resolve the selected item from the existing local `menuItems` dataset.
- Show the selected item's photo placeholder, name, description, and price in
  UZS.
- Show `preparationMinutes` when present; omit the preparation-time row when it
  is absent.
- Identify displayed sample details and prices as illustrative.
- Keep the bottom tab bar hidden on the pushed detail screen.
- Provide a clear header back button that returns to the menu list.
- Use existing Expo Router and React Native dependencies. Add no libraries.

## Out of scope
- Adding or changing menu items or their sample data.
- Adding dishes or quantities to a booking, pre-order, or payment.
- Restaurant availability, server data, and confirmed restaurant photos or
  prices.
- Editing dish details or adding reviews and ratings.

## Decisions and context
- The Phase 2 `MenuItem` type and local dataset already contain the required
  name, description, category, price, photo placeholder key, and optional
  preparation time.
- Phase 2 established labeled local "Photo coming soon" placeholders because
  no approved dish photos were supplied. Reuse that approach on details.
- Phase 2's sample dishes and prices remain illustrative and must be clearly
  labeled as examples on the detail screen.
- The app's root layout already uses an Expo Router stack for the booking
  placeholder. Dish details use the same pushed-screen pattern with a header
  back button.
- No wireframes or UML diagrams are present in `docs/`.
