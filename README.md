# LendLoop

Borrow it from next door. LendLoop is neighbour lending in one friendly app: browse everyday items neighbours lend each other, request a borrow in a tap, keep track of your loans, and draft a kind message when words are hard to find.

## Who it helps

Neighbours who need a tool, ladder, chair set, game or kitchen gadget for one job and do not want to buy it new, owners who own useful things that sit idle most of the year, and streets that get friendlier and waste less when sharing is easy and safe.

## Features

- Item board: 8 seeded demo listings, each labelled DEMO, with the item name, category, owner first name, rough distance, availability and a typical loan length. Filter by Tools, Home, Kitchen, Games or Outdoors; on wide screens the board becomes a two pane split view.
- Item detail: the item note, typical loan length, safe handover guidance, and a borrow request flow that adds the item to My Loans.
- My Loans: your active borrow requests for this visit, each with owner, distance and loan length, and a Return action that closes the loop.
- AI message writer: drafts a kind borrow request, a thank you or a return reminder, shaped by the item, its owner and a short note. Output is labelled DEMO or LIVE AI honestly, and the app never sends anything for you.
- Accounts: the standard sign in system - Continue with Google, Create account, Log in with a forgot password flow, or Continue without an account as a per visit guest. Signed in users stay signed in, can edit their profile picture and display name, and keep their data under their own account only.
- History: items viewed, loans requested or returned and messages drafted are saved for one tap reuse, with a clear history control in Settings. Loan selections start fresh every visit.

Safety: always meet in a public place for a handover, agree the return day before you borrow, and check an item together before and after the loan. LendLoop gives general guidance only and is not a marketplace, insurer or lender. All board listings are demo data.

## Live web app

Live link: added by the publishing run when the deploy lands.

## Design

Design source of truth: DESIGN.md in this repo.

Figma design: design file pending approval - the Figma file "LendLoop - Daily App" will be created when the Figma approval is granted, and DESIGN.md is the source of truth until then.

Warm neighbourhood lending shelf identity: cream ground, warm coral and deep teal, Outfit display type, top segmented tabs, a card stack hero with a big typographic headline, 24px cards and a loop ring closing refresh motif. Responsive from small phones through foldables and tablets to desktop widths.

## Run it

- Web: npm install, then npx expo start --web (or export with npx expo export --platform web).
- Android: Expo Go, or the preview APK build (eas.json, preview profile; GitHub Actions workflow in .github/workflows).
- iOS: Expo Go or the live web app from the same codebase.

## Tech stack

React Native, Expo, TypeScript, Expo Router, Reanimated, Firebase Authentication and Firestore (per user data under users/{uid} with owner only rules), Google Gemini (gemini-3.5-flash-lite) through the Java backend in backend/ with the key held server side only. When no key or project is configured, the app runs fully in local and guest demo mode.

## Backend

Java (Spring Boot 3.3.5, in backend/): POST /api/message validates its input (400 on empty input or an unknown kind) and answers with a live Gemini draft when GEMINI_API_KEY is set server side; without a key it answers with the rule based demo writer, labelling that output DEMO. Status: build-verified only - compiled and tested locally in this build, not hosted. The app calls it when a backend URL is configured and otherwise uses its on-device demo writer. See backend/README.md for how to run it.

## License

MIT License. Copyright (c) 2026 Aryanmouli Cherupalli. See LICENSE.
