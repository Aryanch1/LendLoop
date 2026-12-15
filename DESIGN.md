# LendLoop - Design

Design source of truth for LendLoop. Figma design file pending approval: the Figma file "LendLoop - Daily App" will be created when the Figma approval is granted; until then this DESIGN.md is the source of truth for tokens, screens and flow.

## Identity: warm neighbourhood lending shelf

LendLoop looks like a friendly shelf of things neighbours share: warm cream, coral for action, deep teal for trust. The home screen leads with a big typographic headline and a physical card stack hero, then the item board.

- Layout structure: board home - typographic hero ("Borrow it from next door."), a card stack hero (three layered, slightly rotated cards with the live available count and the loop ring mark on the front card), category filter chips, then item cards. On wide screens (840dp and up) a two pane split: board list left, selected item detail pane right.
- Navigation: TOP segmented tabs (Board | Loans | Write | Settings) - a cream segmented control with a filled coral selected segment, sitting above the content. No bottom bar. History and Help live inside Settings. Deliberately unlike FoodBridge's solid pine bottom dock.
- Hero treatment: card stack hero with a big typographic headline. No photo hero, no overlapping sheet, no bottom dock.
- Card shapes: item cards at 24px radius with a soft teal tinted shadow; the item detail opens as a full screen takeover with a solid teal banner.
- Display font: Outfit 700/800 via @expo-google-fonts/outfit - a new family for this app (FoodBridge used Plus Jakarta Sans, RenewRadar used Libre Franklin).
- Palette: warm coral #E4572E primary, deep teal #0F766E secondary, cream #FFF8F0 ground, ink #292524.
- Refresh motif: a loop ring closing - the ring mark fills and closes as a refresh runs (header loop button on web, pull to refresh on native).

## Tokens

- Colors: ground #FFF8F0, groundDeep #FFE8D6, paper #FFFFFF, coral #E4572E, coralDeep #9A3412, coralSoft #FFE8D6, teal #0F766E, tealDeep #134E4A, tealSoft #CCFBF1, ink #292524, inkSoft #57534E, inkLight #A8A29E, ok #0F766E, error #B91C1C, line rgba(228,87,46,0.18).
- Type: Outfit 800 for display (36/50), titles (24) and big numbers; system sans for body (15/22), captions (12) and labels (11, letterspaced).
- Spacing: 8 point grid (4/8/16/24/32/48). Radii: cards 24, sheets 36, inputs 22, pills fully round.
- Shadows: soft teal tinted card shadow; primary CTA carries a coral glow shadow.
- Glass: any frosted surface uses the two layer structure - outer view carries background and shadow, inner overflow hidden view clips the blur layer - so Android never paints a hard plate.
- Buttons: primary = coral to teal gradient pill with glow and a spring press (scale 0.95, light haptic); secondary = plain paper pill; chips pop with a scale bounce when selected; loading shows bouncing dots, never a frozen button.

## Screen inventory and flow

1. Splash: cream ground, loop ring mark, app name.
2. Welcome (gate): loop mark, headline, intro, then exactly four options - Continue with Google; Create account (display name, email, password, confirm with match check); Log in (email and password) with Forgot password (reset email); Continue without an account (guest, per visit only).
3. Board home: typographic hero + loop refresh button, card stack hero with live available count, demo note, category chips (All, Tools, Home, Kitchen, Games, Outdoors), item cards with owner first name, distance, availability pill, typical loan length and a DEMO tag; empty state for an empty category; on wide screens a list with a right detail pane.
4. Item detail: full screen takeover - teal banner with the item name, owner, distance and availability, about note, typical loan, safe handover guidance, Request to borrow (adds the loan and moves to My Loans) and Write a kind message actions, plus the safety disclaimer.
5. My Loans: loop ring summary that fills with active loans, the requested items with owner, distance and loan length, a Return action per item that closes the loop, save loans to history, and an empty state that routes back to the board.
6. Message writer (Write): kind chips (Kind borrow request, Thank you, Return reminder), item chips, optional name and note, Draft button with bouncing dots; result card with a DEMO or LIVE AI badge, the draft and worth knowing tips. The app never sends the message.
7. History: items viewed, loans requested or returned and messages drafted, each tappable to reuse; reuse scrolls to and highlights the changed selection (board item card, or the loans list with a banner).
8. Settings / profile: signed in profile (avatar, display name edit, email, sign in method, password reset, sign out) or guest account card routing to Welcome; board summary; history list with reuse and clear; help and about with the version read from app config.
9. Help: questions and answers in glass cards, disclaimer up top.
10. Empty and error states: empty category (board), missing item (detail), no loans yet (loans), empty history (history), accounts not configured (welcome and settings, guest mode works fully).

## Transition and animation plan

- Gate: until auth state is ready (authStateReady awaited) a plain cream screen shows, so a restored session never flashes the Welcome screen.
- Navigation: stack slide from right; top segmented tab switches are instant with a haptic tap, the selected segment filling coral.
- Lists: cards rise and fade in with a spring, staggered by index.
- Press: every tappable springs to about 0.95 and settles; chips pop to 1.12 then back when selected.
- Refresh: the loop ring closes while refreshing; content settles with a spring when it ends. On web the header loop button runs the same animation.
- Writer: bouncing dots while the draft builds; the result card fades and rises in.
- History reuse: the target screen scrolls to the top and the reused item card or loan is visibly highlighted with a coral border and a banner, so the change is seen where the user is looking.
- Borrow flow: requesting a loan on the detail screen moves straight to My Loans, so the new loan is seen where it lands.

## Responsive plan

Driven by useWindowDimensions breakpoints:
- Under 600dp: single column, full width item cards, top segmented tabs.
- 600 to 840dp: content capped at 620, wider type scale.
- 840 to 1280dp: two pane split on the board (list left, detail right), content capped at 980.
- 1280dp and up: centred shell capped at 1080, two pane split stays.
No horizontal scrolling, tap targets at least 44px, nothing clipped under system bars.

## Self check: quality and distinctness

FoodBridge: warm cream #FFF7ED, pine #14532D and marigold #F59E0B, Plus Jakarta Sans, solid pine bottom dock with a round marigold centre action, basket cards at 28px, board feed with count strip, basket filling refresh.
RenewRadar: cool paper #EEF4FF, cobalt #1D4ED8, Libre Franklin, flat labelled bottom tab bar, file folder cards, radar sweep refresh.

| Screen | Premium quality (of 10) | Distinctness vs FoodBridge (of 10) | Notes |
| --- | --- | --- | --- |
| Welcome | 8 | 9 | Same proven gate flow, fully re skinned: cream, loop ring mark, Outfit. |
| Board home | 9 | 10 | Card stack hero + top segmented tabs + 24px item cards share nothing with the count strip board and pine dock. |
| Item detail | 9 | 9 | Teal banner takeover for a lendable item, loan length and safe handover; FoodBridge detail is a pantry with needs and shifts. |
| My Loans | 9 | 10 | Loop ring loan list with return actions; no FoodBridge analogue (its bag is a donation checklist). |
| Message writer | 8 | 9 | Kind, item and owner shaped draft with DEMO / LIVE AI badge; kinds are borrow, thanks and reminder. |
| History | 8 | 8 | Shared pattern, re skinned and re worded for items, loans and messages. |
| Settings | 8 | 8 | Standard profile system in the new identity. |
| Help | 8 | 8 | Glass question cards in coral, teal and cream. |

No screen could be mistaken for FoodBridge or RenewRadar: different ground, palette, font, navigation chrome (top segmented tabs vs a solid bottom dock and vs a flat labelled bar), home structure (card stack hero vs count strip board vs folder card timeline), card radius (24 vs 28) and refresh motif (loop ring closing vs filling basket vs radar sweep).
