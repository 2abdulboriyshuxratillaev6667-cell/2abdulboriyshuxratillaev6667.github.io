# Validation: Book a table

> **Status: Approved with quick-select chips.** Manual checks should be updated against
> wireframes when they are supplied.

## Required checks
1. Run `npx tsc --noEmit` from the project root and confirm it passes.
2. Start the app with `npx expo start` and open it on an available Android or
   iPhone device or simulator.
3. From Home, tap "Book a table" and confirm the form opens.
4. Confirm the form has readable guest name, contact, date, time, and party
   size fields, with `YYYY-MM-DD` and 24-hour `HH:mm` placeholders and guidance.
5. Confirm the illustrative-hours and mock-table notice is visible.
6. Submit empty values and malformed values; confirm clear inline messages
   appear and are associated with the relevant fields.
7. Confirm contact values with fewer than 7 digits fail and values with at
   least 7 digits pass the contact check.
8. Confirm the Date chips Today, Tomorrow, and +7 days set local dates in
   `YYYY-MM-DD` format, and the Time chips set 12:00, 18:00, 19:00, and 20:00.
   Confirm both fields remain editable and reject malformed values.
9. Confirm times outside the illustrative schedule are rejected and valid times
   are within 11:00-22:30 at 30-minute intervals.
10. Confirm party sizes from 1 through 6 pass and zero, fractions, and values
   over 6 fail.
11. Submit valid details and confirm the Phase 5 pre-order step opens with the
    booking details retained in memory. Confirm no booking is saved or confirmed
    and no live availability is implied.

## Ready to merge when
- The TypeScript check passes.
- Manual form checks pass on one available Android or iPhone device or
  simulator; both platforms are not required.
- The illustrative schedule and capacities are labeled, validation is clear,
  and no persistence, pre-order, live availability, or new dependency was added.
