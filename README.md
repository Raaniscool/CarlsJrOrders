# CarlsJrOrders

A landscape-first cashier practice simulator for learning the PAR-style register workflow shown in the user's Carl's Jr. workstation photo.

## First prototype

- Two main tabs: **Orders** and **Register**.
- Register layout follows the reference screen: order ticket at left, category rail beside it, five-column, twelve-row item grid in the center, modifiers on the far right, top navigation, and a full-width bottom action strip.
- Menu/category button labels are seeded from the supplied register photo.
- Practice scenarios include Famous Star, Western Bacon, Big Carl, chicken, sides, drinks, and a modifier exercise.
- Ticket lines can be selected, repeated, deleted, edited, and given a quantity.
- Modifier modes (Extra, Light, Only) and ingredient buttons are interactive.
- Make Combo groups one main item, one side, and one drink already on the ticket.
- Rush Hour advances to the next customer after each submitted order and reports whether the time target was met.
- Five blank modifier rows separate Extra / Light / Only from the five lower rows of topping buttons, matching the reference photo.
- Ticket up/down controls and a bottom lane / destination / reference-version strip mirror additional details in the screenshot.
- The 15-button footer mirrors the main action controls visible in the reference photo.
- Sending an order scores it against the selected practice request.
- Completion history is saved locally in the browser.

## Run locally

No dependency install is needed to open the web prototype. The automated regression tests use Node.js.

1. Clone the repository.
2. Open `index.html` in a modern browser, or run a local static server from the repository folder:
   ```bash
   python3 -m http.server 4173
   ```
3. Visit `http://localhost:4173`.
4. Use landscape orientation. The register intentionally asks mobile users to rotate their device if opened in portrait.

Run the order-engine regression tests with `npm test`.

## Fidelity notes

The supplied photograph shows a PAR-branded register and displays software version `5.0.15250`. This project uses the photograph as the layout reference. The exact PAR product edition, store-specific menu configuration, button actions, prices, modifiers, and regional availability have not all been independently confirmed. The simulator is an independent training recreation, not PAR software and not an official Carl's Jr. application.

The national Carl's Jr. menu is used only as a secondary reference. Local register button labels take priority where they differ.

## Current limitations

- Store prices and tax are intentionally not fabricated; the first prototype displays $0.00 and marks prices as unconfigured.
- Some controls visible on the real register (employee/manager, gift-card, OCB, split, future-order functions) are represented by safe training placeholders.
- The 19 automated unit and UI-consistency tests pass, and 14 simulated interaction smoke checks pass. A real browser screenshot/rendering check and touch-size check on an actual landscape iPhone are still outstanding.
- Modifier defaults for every burger and sandwich still need store-specific verification.
- The web prototype is not yet packaged as an iOS app. Landscape orientation will be locked in the native iOS wrapper during the IPA milestone. iOS installation will require a compatible signing/sideloading workflow.

## Next milestones

1. Verify the first prototype against the reference photograph on a landscape phone.
2. Refine tile coordinates, row/column spacing, and touch target sizes.
3. Confirm local menu items, modifiers, prices, and combo choices from the store's actual register.
4. Improve the PAR order-entry behavior and training scenarios.
5. Add the iOS wrapper, landscape orientation configuration, app icon, and sideloadable build.

## iOS preparation (not built yet)

Capacitor configuration and landscape-orientation setup are present for a later iOS milestone:

- `npm install` installs the pinned Capacitor dependencies.
- `npm run build` copies the web app into `www/`.
- `npm run ios:add` prepares a native iOS project.
- `scripts/set-ios-landscape.py` configures supported iPhone and iPad orientations for landscape.

There is currently **no active IPA build workflow**. IPA packaging is intentionally paused until the prototype passes UI and workflow testing. No real payment or register-system connection is included.
