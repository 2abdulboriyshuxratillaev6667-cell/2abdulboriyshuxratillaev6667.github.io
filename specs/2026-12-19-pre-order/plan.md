# Plan: Optional pre-order

> **Approved.** This plan covers Phase 5 only. Booking review,
> saving, and final confirmation remain in Phase 6.

## Task group 1 - Continue from validated booking details
1. After the Phase 4 details pass validation, open a pre-order step.
2. Keep guest name, phone, date, time, and party size in temporary in-memory
   app state while the guest adds or skips pre-order items.
3. Do not put contact details in a URL, local storage, or a server.

## Task group 2 - Apply the two-hour pre-order rule
1. Compare the selected booking date and local time with the current local
   date and time.
2. If the booking is at least two hours away, recommend adding dishes and
   allow item quantities to be changed.
3. If the booking is less than two hours away, clearly explain the lead-time
   rule, disable pre-order quantity controls, and allow the guest to continue
   without a pre-order.
4. Allow the guest to skip pre-ordering even when it is available.

## Task group 3 - Select dishes and show the subtotal
1. Use the existing local menu data; do not duplicate menu records.
2. Give each dish plus/minus quantity controls that start at zero, have no
   arbitrary maximum, and never go below zero.
3. Show selected item names, quantities, unit prices in UZS, and the UZS
   subtotal. A quantity of zero is not included in the selected items.
4. Calculate the subtotal from current local menu prices and in-memory
   quantities.

## Task group 4 - Continue without confirming or saving
1. Let the guest continue with the selected pre-order or without one.
2. Keep booking details and pre-order data in memory for the next phase.
3. Show a clear handoff message that the details are ready for review but the
   reservation has not been saved or confirmed.
4. Do not add booking review, local saving, or final confirmation; those belong
   to Phase 6.

## Validation
1. Run `npx tsc --noEmit` from the project root.
2. Start the app and open it on an available phone or simulator.
3. Enter valid booking details and confirm the pre-order step opens with those
   details retained in memory.
4. Check bookings at least two hours away and less than two hours away,
   including the exact two-hour boundary.
5. Check plus/minus controls, zero quantity behavior, selected item rows, unit
   prices, and subtotal calculations.
6. Skip pre-ordering and continue; confirm booking details remain available
   and no reservation is saved or confirmed.
