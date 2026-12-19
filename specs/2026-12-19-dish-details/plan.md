# Plan: Dish details

> **Approved.** This plan follows Phase 3 of the roadmap and reuses
> the approved illustrative menu data from Phase 2. The dishes, descriptions,
> prices, and preparation times are examples, not confirmed restaurant details.

## Task group 1 - Open dish details from the menu
1. Make each menu item row open a pushed Expo Router stack screen for that
   item's id.
2. Add a dynamic dish route that finds the item in the existing local menu
   dataset; do not duplicate the mock dish records.
3. Keep the menu tab underneath the details route in the existing root stack.

## Task group 2 - Show dish information
1. Show the local photo placeholder used by the menu list, clearly labeled
   "Photo coming soon".
2. Show the selected dish's name, description, and illustrative price in UZS.
3. Show preparation time only when `preparationMinutes` is present.
4. Keep all sample details identified as illustrative, not confirmed menu
   information.

## Task group 3 - Return to the menu
1. Use the root stack's header back button to return to the menu list.
2. Keep the details screen outside the tab bar, matching the existing Book a
   table route.
3. Do not add booking, pre-order, or other dish behavior.

## Validation
1. Run `npx tsc --noEmit` from the project root.
2. Start the app and open it on an available phone or simulator.
3. Open details for menu items with and without preparation times.
4. Confirm the selected name, description, photo placeholder, and UZS price are
   shown, and that preparation time appears only when supplied.
5. Use the header back button and confirm the menu list is restored.
6. Confirm no tab bar is shown on details and no booking or pre-order behavior
   has been added.
