# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [ ] Remove the example code of the Expo template (`npm run reset-project`)
- [ ] Tab bar with Home, Bookings, Orders, Menu and Profile
- [ ] Home screen as in `docs/wireframes/02-home.jpg`: name, photo, opening hours, buttons

## Phase 2 — Menu
- [ ] Mock data for menu items, following the `MenuItem` class
- [ ] Menu screen with search, category chips, photo, name and price in UZS
- [ ] Dish details screen

## Phase 3 — Book a table
- [ ] Date, time and number of guests
- [ ] List of tables with free or taken (`Table.isFree`); suggest another time when none is free
- [ ] Complete creates a `Booking`; Booking confirmed screen with the confirmation number

## Phase 4 — Pre-order
- [ ] Foods list with quantities, following `PreOrder` and `OrderItem`
- [ ] Total in UZS (`total()`) and the kitchen start time (`kitchenStart()`)
- [ ] The pre-order is saved with the booking

## Phase 5 — My Bookings
- [ ] List of bookings with status and pre-order
- [ ] Cancel a booking (status becomes cancelled)

## Phase 6 — Orders: delivery and pick-up
- [ ] Basket, delivery or pick-up, saved addresses, branches (wireframes 04 to 09)

## Phase 7 — Bonuses, profile and sign-in
- [ ] Bonuses with demo code, profile list, demo sign-in (wireframes 01, 12, 13, 14)

Later (not planned yet): online payment, real accounts and server, real maps, reviews, Russian and Uzbek.
