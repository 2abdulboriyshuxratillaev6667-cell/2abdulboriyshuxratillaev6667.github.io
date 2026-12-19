# Validation: My Bookings

> **Status: Approved.** Update visual checks against wireframes when
> they are supplied.

## Required checks
1. Run `npx tsc --noEmit` from the project root and confirm it passes.
2. Start the app with `npx expo start` and open it on an available Android or
   iPhone device or simulator.
3. Save several bookings through the existing booking flow, including a
   booking with multiple pre-order items and one without a pre-order.
4. Open My Bookings and confirm each card shows guest name, phone, date, time,
   party size, and the correct pre-order names, quantities, unit prices, and
   subtotal or the no-pre-order message.
5. Confirm bookings with future date/time appear first, ordered earliest to
   latest, followed by past bookings ordered by date/time.
6. Confirm loading is distinct from the empty state and that an empty saved
   array produces a clear empty state.
7. Open the Cancel action and dismiss the native confirmation. Confirm the
   booking remains visible and stored.
8. Confirm cancellation in the native dialog. Confirm only the selected
   booking is removed from AsyncStorage and the list updates only after the
   write succeeds.
9. Cancel the last booking and confirm the empty state appears.
10. Simulate a storage read failure. Confirm an error and Retry are shown, not
    the empty state; confirm Retry loads the saved bookings after storage works.
11. Simulate a cancellation write failure. Confirm the booking remains
    visible, the error offers Retry, and Retry removes it only after a
    successful write.
12. Navigate away and return, then restart the app; confirm the remaining
    bookings are still available from local storage.
13. Confirm Phase 7 adds no dependency and does not add booking editing or
    server-side behavior.

## Ready to merge when
- The TypeScript check passes.
- The list, empty/loading states, cancellation confirmation, successful
  removal, and retry behavior pass on one available Android or iPhone device
  or simulator; both platforms are not required.
- Existing bookings are preserved when a different booking is canceled.
