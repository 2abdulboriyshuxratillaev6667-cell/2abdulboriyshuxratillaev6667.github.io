# Plan: Book a table

> **Approved with quick-select chips.** This plan follows Phase 4 of the roadmap. The
> opening hours and table capacities below are clearly labeled illustrative
> defaults because the restaurant has not supplied approved values.

## Task group 1 - Add the booking details form
1. Replace the Home booking entry placeholder with a form for guest name,
   contact, booking date, booking time, and party size.
2. Use existing React Native text inputs; do not add a date/time picker library.
3. Keep `YYYY-MM-DD` as the canonical date value and 24-hour `HH:mm` as the
   canonical time value. Allow manual editing in those formats.
4. Add date quick-select chips for Today, Tomorrow, and +7 days. Each chip sets
   the date field to the corresponding local date in `YYYY-MM-DD` format.
5. Add time quick-select chips for 12:00, 18:00, 19:00, and 20:00. Each chip
   sets the time field to that `HH:mm` value.
6. Use `YYYY-MM-DD` and `HH:mm` as the date and time field placeholders.
7. Keep text readable and controls easy to use on a phone.

## Task group 2 - Use temporary schedule and table data
1. Add local mock opening hours for every day from 11:00 to 23:00. Clearly
   identify these hours as illustrative and awaiting restaurant confirmation.
2. Add simple local mock tables with capacities of 2, 4, and 6 guests. Clearly
   identify the table capacities as illustrative.
3. Offer booking times every 30 minutes from 11:00 through 22:30, within the
   illustrative hours.
4. Allow party sizes from 1 through 6, based on the mock table capacities. Do
   not imply that a table is actually available.

## Task group 3 - Validate the form
1. Require a non-empty guest name and contact value.
2. Require the contact value to contain at least 7 digits, ignoring spaces and
   punctuation when counting digits.
3. Require a real calendar date in `YYYY-MM-DD` format and reject dates before
   today.
4. Require a valid 24-hour time in `HH:mm` format that falls within the
   illustrative booking times.
5. Require a whole-number party size from 1 through 6.
6. Show clear inline validation messages and keep the entered values available
   for correction.

## Task group 4 - Finish this phase without saving
1. When all details are valid, show a clear message that the details passed
   validation but the booking has not been saved or confirmed.
2. Do not save a booking, open pre-order, or show live table availability.

## Validation
1. Run `npx tsc --noEmit` from the project root.
2. Start the app and open it on an available phone or simulator.
3. Open the booking form from Home and check all five fields.
4. Check missing and malformed input, contact digit count, time boundaries,
   and party sizes against the mock table capacities.
5. Enter valid details and confirm the success message says that no booking has
   been saved or confirmed.
6. Confirm the form uses no new dependency and does not claim live availability.
