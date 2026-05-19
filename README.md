# HealthCare Manager

A health management app (React + Vite) from [Figma Make](https://www.figma.com/design/liKoExKwgctOyjN1wNXzX1/Health-management-app). Runs in the **browser**, as a **Mac desktop app (Electron)**, or on **iOS (Capacitor)**.

**Mac desktop:** see **[DESKTOP.md](./DESKTOP.md)** for copy-paste terminal commands.

**Windows downloads (.msix for PC users):** see **[WINDOWS.md](./WINDOWS.md)** — build MSIX packages others can download and install.

**Git / GitHub:** see **[GITHUB.md](./GITHUB.md)** — push this project to a GitHub repository.

Features:

- **Dashboard** — medications, appointments, reminders overview
- **Medications** — track prescriptions and dosages
- **Reminders** — medication and appointment alerts
- **Medical records** — store health documents
- **AI Chat** — health Q&A assistant
- **Community** — connect with others
- **Nurses** — nurse access portal

Backend auth and data use **Supabase** (configured in `utils/supabase/info.tsx`).

## Run locally

```bash
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

## Production build

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to [Vercel](https://vercel.com), [Netlify](https://netlify.com), or any static host.

## Native iOS app (Capacitor)

This project includes a native iOS shell in the `ios/` folder. You need **Xcode** (from the Mac App Store) and an Apple ID (free account works for simulator; App Store requires a paid developer account).

### Run on iPhone Simulator

```bash
npm install
npm run cap:sync    # build web app + copy into ios/
npm run ios:open    # opens Xcode
```

In Xcode:

1. Select a simulator (e.g. **iPhone 16**) in the toolbar.
2. Press **Run** (▶) or `Cmd + R`.

### Run on a physical iPhone

1. Connect your iPhone via USB.
2. Open the project with `npm run ios:open`.
3. Select your device in Xcode.
4. Open the **App** target → **Signing & Capabilities** → choose your **Team** (sign in with your Apple ID).
5. Press **Run**. You may need to trust the developer certificate on the device (Settings → General → VPN & Device Management).

### After code changes

Whenever you change React/TypeScript code:

```bash
npm run cap:sync
```

Then run again from Xcode (or `npm run ios:run` if the CLI can find your simulator).

### App Store

1. Change the bundle ID in `capacitor.config.ts` (`appId`) if needed — default is `com.healthcare.manager`.
2. In Xcode, set version/build numbers and add app icons in **Assets.xcassets**.
3. Archive via **Product → Archive** and upload with the Apple Developer Program ($99/year).

## Install on your phone (PWA)

1. Run the app with `npm run dev` (or deploy it).
2. Open the URL in **Safari** (iPhone) or **Chrome** (Android).
3. Use **Add to Home Screen** — the app opens full-screen like a native app.

## First-time use

1. Open the app and **Sign up** with email, password, name, and date of birth.
2. After sign-in, use the tabs to manage your health data.

> **Note:** Sign-up and data APIs depend on the Supabase project bundled with this export. If auth fails, you may need your own Supabase project and updated keys in `utils/supabase/info.tsx`.
