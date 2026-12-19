# Validation: Dish details

> **Status: Approved.** Update visual checks against wireframes when
> they are supplied.

## Required checks
1. Run `npx tsc --noEmit` from the project root and confirm it passes.
2. Start the app with `npx expo start` and open it on an available Android or
   iPhone device or simulator.
3. Open the Menu tab, tap a menu row, and confirm a pushed dish detail screen
   opens for the selected item.
4. Confirm the detail screen shows the selected dish name, description, UZS
   price, and clearly labeled local photo placeholder.
5. Open items both with and without `preparationMinutes`; confirm preparation
   time is shown only when available.
6. Confirm the detail screen identifies the sample information as illustrative
   and does not show the bottom tab bar.
7. Tap the header back button and confirm the menu list returns with its
   category grouping intact.

## Ready to merge when
- The TypeScript check passes.
- Manual details and back-navigation checks pass on one available Android or
  iPhone device or simulator; both platforms are not required.
- The existing menu data is reused, no additional dependency is added, and no
  booking or pre-order behavior is introduced.
