# Imposter

A game for phones, iPads and laptops in which one player receives a different question. The room creator is also a player and owns the host controls. Firebase anonymous authentication remembers each player's identity in the same browser; nobody needs an account or password.

## Run

Use Node.js 22 or newer. No package installation or build step is needed for local development.

```powershell
cd D:\Games
npm.cmd start
```

Open **http://127.0.0.1:4173/**. `npm start -- --port 4174` selects another port. Keep the terminal open. `main.py` is unrelated to the game.

## Play

1. Enter your name, a room name, and a maximum of 3–20 players (including yourself). Select **Create a room** to become that room's host.
2. Share the invite link or QR code. Guests enter their own names. Alternatively, they can enter the six-character room code on the home screen.
3. Start with at least three players, up to the chosen maximum. Everyone, including the host, gets a private prompt. Joining is limited to the lobby; simultaneous joins cannot exceed the room's capacity.
4. Follow the answer badge: **Name**, **Number · 1–10**, **Number**, or **Short phrase**. Numeric questions show their units and use the numeric/decimal keyboard on touch devices. Ratings accept whole numbers from 1 to 10; freeform numbers allow decimals. Select **I'm ready** to lock the answer for the round. **Show my answer** displays it at full size.
5. With **Answer reveal** on (the default), the host's browser waits one second after all submissions are confirmed, then opens the shared answer page. Responses print onto a receipt 200ms apart in Firebase submission order and remain visible. The whole page scrolls; the receipt has no nested scrollbar and does not pull you down while answers appear. After comparing answers, the host selects **Reveal imposter** directly. A pub viva round first offers **Begin pub viva**, followed by **Reveal imposter** on the viva page.
6. With **Answer reveal** off, players keep **Show my answer** and can turn their phones over. Once everyone is ready, the host can reveal the imposter directly or begin the viva. Other players' answers stay private in the database until the final result. In a pub viva round, everyone sees the common question and gives a one-sentence defence. There is no separate voting button or screen.
7. The result page shows every player the imposter, both questions and everyone's named answers, including when **Answer reveal** is off. An enlarged private answer closes automatically when the shared screen changes. **Next round →** is visible only to the host and becomes available after the imposter is revealed. The host can repeat this flow for as many rounds as the group wants.

Pub viva is enabled by default and is selected once per room round with a 15% chance. Only the host can change **Pub viva** and **Answer reveal** in **Host → House rules**. Both settings affect subsequent rounds. Keep the host's game tab open: it coordinates the automatic transition; a sleeping or disconnected host delays it until the host reconnects. Responses with identical server timestamps have a stable player-ID tie-break; older submissions without timestamps follow after timestamped ones. Reduced-motion preferences remove the printing motion while keeping the reveal order. Each new round or shared page starts at the top; incoming answers do not move your scroll position. Refreshing a completed answer page does not replay it.

The host can return to the lobby to admit a late arrival. A player can refresh or reconnect and keep their identity and answer; clearing browser data loses that anonymous identity.

The footer changes between **Pressed** light mode and **Slate** dark mode. Guests have no identity badge in the top-right corner. Phones use a single column; tablets and laptops use the available width for the question and answer area, room setup, and lobby. Both pointer and touch input are supported, and the create/join forms also submit with Enter. Each person should use their own browser profile/device, including when mixing phones, tablets, and laptops in one room.

The bank in `questions.js` contains 333 questions: 100 retained originals, 38 approved additions from the first review set, 44 from the second, 39 from the third, 40 from the fourth, 41 from the fifth and 31 from the sixth (including two user-written advice prompts). The current bank comprises 217 names, 34 ratings on a 1–10 scale, 28 freeform numbers and 54 short phrases. Approved wording is preserved except for the user's explicitly requested revisions, including the question about how long to work on a problem before asking AI. Selection favours cheeky, awkward, playful, provocative, subtle and observational humour grounded in recognisable behaviour. New selections now favour simple, naturally worded prompts that invite discussion without requiring a joke. Avoid comparing generosity or making players rank their friends by closeness. Absurdity is no longer a positive criterion; unclear wording, implausible premises and narrow answer ranges are rejected alongside cynical, fantastical, gossipy, irreverent and niche prompts.

The common and different questions always share an answer type and compatible category/unit. All 333 questions have compatible partners and are playable in new rounds, including the previously unmatched everyday-task prompt. Question-bank versions are frozen and encoded in the existing round seed, keeping in-progress rounds stable as the bank grows. Pre-update rounds continue using the original 100-name bank. No Firebase rule change is required for the new answer formats.

## Firebase setup

Project: `imposter-question-game-6dccc`.

- Enable **Authentication → Sign-in method → Anonymous**.
- Deploy `firestore.rules` to the default Firestore database. With an authenticated Firebase CLI, run `firebase deploy --only firestore:rules`.
- New rooms use `hostedRooms`; the old `rooms` collection and its existing access rule are retained for the old version.
- Host ownership is immutable and checked by Firestore rules. Guests can append only their own identity in the lobby and write only their own current-round answer/readiness. Answers cannot be changed after submission, and other players' answers are unreadable until the reveal phase.
- The existing prompt selection is client-side. These changes protect host controls and answer writes; they do not make the game resistant to someone deliberately inspecting all client-side round data.

The browser imports the pinned Firebase 12.5.0 SDK. Firestore uses long polling because the WebKit integration check exposed buffered streaming updates; this also avoids reliance on streaming support in shared Wi-Fi proxies. QR generation uses vendored `qrcode-generator` 1.4.4 (MIT, copyright Kazuhiko Arase). No server credentials belong in this repo.

## Phones and deployment

Internet access is required for Firebase. The default launcher is local to this computer. For phones on the same Wi-Fi:

```powershell
npm.cmd start -- --host 0.0.0.0
```

Open the site using this computer's local IP address before creating the room, so the generated invite points to a reachable address. Windows Firewall must allow the connection. Pub Wi-Fi may isolate devices. For separate devices or pub Wi-Fi, use the HTTPS Firebase Hosting site described below. Running the local launcher does not publish the site.

## Deploy to Firebase Hosting

From PowerShell, sign in with the Google account that owns the existing Firebase project and deploy:

```powershell
Set-Location D:\Games
npx.cmd --yes firebase-tools@latest login
npx.cmd --yes firebase-tools@latest deploy --project imposter-question-game-6dccc --only "hosting,firestore:rules"
```

The Hosting predeploy hooks run the core tests and build the current browser files into `dist/` automatically. The generated bundle contains only the seven explicitly listed game assets; development scripts, tests, database rules and repository files are excluded. The browser revalidates unversioned files so a reload receives the current question bank. No `firebase init` or application dependency installation is needed. The CLI is fetched by `npx` if it is not already cached.

After a successful deployment, open **https://imposter-question-game-6dccc.web.app/** on the laptop, create a room for at least three players, and use that room's invite link or QR code on the phone and iPad. Each browser/device chooses its own player name. The laptop can remain the host. The devices need internet access and do not need to share a Wi-Fi network.

For later changes to browser files only, `--only hosting` leaves the already-deployed database rules unchanged. `--only "hosting,firestore:rules"` publishes both the browser files and this repository's rules.

To inspect exactly what will be deployed locally:

```powershell
npm.cmd run build
npm.cmd run preview
```

The preview serves `dist/` on the usual local address. The selected Printer answer reveal, Pressed light mode, Slate dark mode and all 333 questions are included.

## Checks

```powershell
npm.cmd test
```

Core checks cover the viva threshold/off switch, deterministic prompt selection, compatible question pairing, numeric validation, stable question-bank versions, inclusion of the host as a player, minimum player count, capacity and input limits, next-round reveal preferences, and response ordering with sub-millisecond timestamps. Firestore ownership and answer-access checks also need to run against the deployed rules or a Firebase emulator when those rules change.

The December 2026 update was checked against live Firebase with isolated Chromium and WebKit players: concurrent last-place joins, direct attempts to bypass host/capacity/answer rules, reload recovery, ordinary rounds, pub viva and subsequent rounds. Layout checks covered 320/390px phones, 820px portrait and 1180px landscape tablets, and a 1366px laptop. This is browser-engine and viewport testing, not a physical iPad hardware test. Temporary test rooms and anonymous identities were removed afterwards.

The answer-reveal check used three isolated players across both engines. It verified the one-second cooldown (1,184ms including network and transaction time in that run), 200ms animation spacing, matching submission order, escaped answer text, host-only settings, legacy room compatibility, reload without replay, and reduced motion. The direct-reveal flow is checked with answer reveal and pub viva independently on and off; older rooms on the retired voting phase recover to the answer-comparison page.

The final deployment bundle was checked with eight three-player rounds across Chromium and WebKit, including every answer format, the revised advice-description prompt, all reveal/viva combinations, refresh recovery and a legacy round. A separate ten-player room verified the Printer design in both themes, submission order, one document scrollbar, no forced scrolling during the reveal, reachable controls and return to the top for the next round. The test rooms and anonymous identities were cleaned up. This remains browser-engine testing; use the deployed HTTPS invite for the final physical laptop/phone/iPad check.
