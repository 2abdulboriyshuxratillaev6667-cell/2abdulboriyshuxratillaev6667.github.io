# Validation: Optional pre-order

> **Status: Approved.** Update visual checks against wireframes when
> they are supplied.

## Required checks
1. Run `npx tsc --noEmit` from the project root and confirm it passes.
2. Start the app with `npx expo start` and open it on an available Android or
   iPhone device or simulator.
3. From Home, enter valid booking details and confirm the pre-order step opens
   with the booking details retained in memory.
4. For a booking more than two hours away, confirm pre-ordering is recommended
   and item controls are enabled.
5. For a booking exactly two hours away, confirm pre-ordering remains available.
6. For a booking less than two hours away, confirm the lead-time notice appears,
   item controls are disabled, and continuing without pre-order is available.
7. Increase and decrease quantities; confirm the minimum is zero and there is
   no arbitrary maximum.
8. Confirm selected items show their names, quantities, and unit prices in UZS,
   quantity-zero rows are omitted from the selected summary, and the subtotal
   updates correctly in UZS.
9. Skip pre-ordering and continue; confirm the booking details remain available
   in memory and the handoff message says the reservation is not saved or
   confirmed.
10. Confirm no booking is saved, no live table availability is implied, and no
    new dependency is used.

## Ready to merge when
- The TypeScript check passes.
- Manual pre-order and two-hour boundary checks pass on one available Android
  or iPhone device or simulator; both platforms are not required.
- Phase 6 saving and final confirmation behavior has not been introduced.
