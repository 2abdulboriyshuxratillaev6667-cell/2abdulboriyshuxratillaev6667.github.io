# Plan: Booking confirmation and local saving

> **Approved.** This plan follows Phase 6 of the roadmap. AsyncStorage
> is the approved library for saving bookings on the current device.

## Task group 1 - Review the in-progress booking
1. Add a "Review booking" action to the Phase 5 handoff and open the review
   step when it is selected.
2. Show guest name, phone, date, time, party size, and any selected pre-order
   items with quantities, unit prices, and subtotal.
3. Show a clear no-pre-order message when the guest skipped that step or
   pre-ordering was unavailable.
4. Keep the draft available while the guest reviews and returns to adjust it.

## Task group 2 - Save the booking locally
1. Add the approved `@react-native-async-storage/async-storage` dependency.
2. On the guest's confirm action, create a `Booking` with `id`, `guestName`,
   `phone`, `date`, `time`, `partySize`, `preOrderItems`, and `createdAt`.
3. Read the existing booking array from the local storage key
   `@silk-road-kitchen/bookings`, append the new booking, and write the updated
   array back as JSON.
4. Create the booking id and timestamp once per confirmation attempt and reuse
   that same booking for retries, so a retry cannot add a duplicate.
5. Keep the submit action disabled while a save is in progress.

## Task group 3 - Confirm success or allow retry
1. Show the confirmation screen only after the local write succeeds.
2. Show booking date, time, party size, and itemized pre-order when present.
3. If the save fails, show a clear error and a Retry action. Keep the guest's
   draft available and do not show a success confirmation.
4. On confirmation, make "Done" return to Home.
5. Keep the My Bookings tab as a placeholder; listing and cancellation belong
   to Phase 7.

## Validation
1. Run `npx tsc --noEmit` from the project root.
2. Start the app and open it on an available phone or simulator.
3. Complete the flow with no pre-order and with one or more pre-order items;
   confirm the review data and submitted booking match the draft.
4. Confirm a successful local save leads to a confirmation with the required
   details and the Done action returns Home.
5. Confirm a save failure displays an error, offers Retry, and does not show
   confirmation until a retry succeeds.
6. Confirm AsyncStorage is the only added dependency and My Bookings behavior
   remains out of scope.
