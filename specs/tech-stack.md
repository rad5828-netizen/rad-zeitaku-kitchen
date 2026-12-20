# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (the manager's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in TypeScript (`src/lib/data.ts`) | Menu items, tables, branches and bonuses are fixed lists; there is no server yet |
| Saving bookings | In memory (React context, `src/lib/store.tsx`) | Simple for the first version; bookings are lost when the app reloads. AsyncStorage can be added later |
| Styling | React Native `StyleSheet` | Colours: lapis `#12356B`, turquoise `#1B8A9A`, gold `#D9A21B`, cream `#FFF8EA`. Buttons at least 64 px high with 20 pt text, for older guests |
| Animation | React Native `Animated` (built in) | Smooth fades, press effects and a welcome screen; no extra library |
| Photos | JPG files in `assets/dishes` and `assets/banners` | Uzbek food photography for dishes and screen banners |

## Data model
The data model follows the class diagram in `docs/uml/`:
- `Customer` (name, phone), `Table` (number, seats), `Booking` (date, time, guests, status), `PreOrder`, `OrderItem` (quantity), `MenuItem` (name, category, price in UZS, preparation time).
- `Status` is `requested`, `confirmed` or `cancelled`.
- A customer has many bookings; a booking has one table and at most one pre-order; a pre-order has one or more order items; each order item is one menu item.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using
- No backend server or database in the first version
- No payment service
- No extra UI libraries and no map library (maps are drawings)
