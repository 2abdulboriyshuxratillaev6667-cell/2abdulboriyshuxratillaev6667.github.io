# Plan: My Bookings

> **Approved.** This plan follows Phase 7 of the roadmap and uses
> the AsyncStorage dependency and booking shape established in Phase 6.

## Task group 1 - Load and display saved bookings
1. Replace the My Bookings placeholder with a screen that reads the JSON array
   under `@silk-road-kitchen/bookings` from AsyncStorage.
2. Load bookings whenever the tab screen is focused so bookings saved in the
   booking flow appear when the guest returns to this tab.
3. Show a loading state while reading storage, and a clear empty state when
   there are no saved bookings.
4. Display each booking's guest name, phone, date, time, and party size. Show
   pre-order item names, quantities, unit prices, and subtotal when present;
   clearly identify bookings with no pre-order.
5. Sort upcoming bookings first by date/time, followed by past bookings in
   date/time order.

## Task group 2 - Cancel a booking
1. Give each saved booking a Cancel action.
2. Ask for confirmation in a React Native Modal styled from the active theme,
   with Cancel and Cancel booking actions before changing local storage.
3. On confirmation, remove only the selected booking from the stored array and
   preserve every other saved booking.
4. Update the visible list only after the AsyncStorage write succeeds. Show the
   empty state if the removed booking was the last one.

## Task group 3 - Handle storage failures
1. If loading the list fails, show an error and Retry action instead of an
   empty state.
2. If cancellation cannot be saved, keep the booking in the list and show a
   clear error with Retry. Retry the same cancellation without requiring the
   guest to select the booking again.
3. Keep actions disabled while their storage operation is in progress.
4. Use the existing AsyncStorage dependency; add no new library.

## Validation
1. Run `npx tsc --noEmit` from the project root.
2. Start the app and open it on an available phone or simulator.
3. Confirm the tab displays saved bookings, itemized pre-orders, no-pre-order
   bookings, loading, and the empty state correctly.
4. Confirm upcoming bookings appear before past bookings and are ordered by
   date/time.
5. Confirm dismissing the native cancellation dialog leaves storage and the
   list unchanged; confirm cancellation removes only the selected booking.
6. Confirm the list reflects successful cancellation and shows the empty state
   after the last booking is removed.
7. Simulate a read failure and a cancellation write failure; confirm Retry is
   offered and a failed cancellation remains visible until its retry succeeds.
8. Confirm saved bookings remain on the device after navigating away and back
   or restarting the app, with no dependency added for Phase 7.
