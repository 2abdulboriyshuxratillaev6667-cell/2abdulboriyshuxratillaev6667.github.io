# Validation: Booking confirmation and local saving

> **Status: Approved.** Update visual checks against wireframes when
> they are supplied.

## Required checks
1. Run `npx tsc --noEmit` from the project root and confirm it passes.
2. Start the app with `npx expo start` and open it on an available Android or
   iPhone device or simulator.
3. Complete Phase 4 and Phase 5, then open the review step.
4. Confirm the review shows guest name, phone, date, time, party size, and
   either itemized pre-order details with subtotal or a no-pre-order message.
5. Confirm using AsyncStorage saves the booking under
   `@silk-road-kitchen/bookings` with the approved fields and returns a success
   confirmation only after the write succeeds.
6. Confirm the success screen shows date, time, party size, and itemized
   pre-order when present.
7. Tap Done and confirm Home opens.
8. Simulate or induce a storage read/write failure; confirm a clear error and
   Retry action appear, the draft is retained, and no success screen appears
   until a retry succeeds.
9. Confirm retry reuses the same booking id and does not create duplicate
   entries.
10. Confirm My Bookings remains a placeholder and no dependency beyond
    AsyncStorage was added.

## Ready to merge when
- The TypeScript check passes.
- Manual review, save, confirmation, retry, and Done checks pass on one
  available Android or iPhone device or simulator; both platforms are not
  required.
- Bookings remain local to the device and Phase 7 list/cancel behavior has not
  been implemented.
