# Mac desktop app (Electron) — step by step

Your project is a **React + Vite** app (not Next.js). Electron wraps it in a normal Mac window, like Slack or VS Code.

## One-time setup

Open **Terminal** and run these commands **one at a time**:

```bash
cd "/Users/anna/Downloads/Health management app"
```

```bash
npm install
```

That installs everything, including Electron.

---

## Option A — Development (live reload)

Best while you’re coding. Opens a desktop window connected to the Vite dev server.

**Terminal 1** — start the desktop app in dev mode:

```bash
cd "/Users/anna/Downloads/Health management app"
npm run electron:dev
```

Wait until a window titled **HealthCare Manager** appears.

- Edit React files → the window updates automatically.
- Press `Ctrl + C` in Terminal to stop.

---

## Option B — Run the built app (no installer)

Builds the web app, then opens it inside Electron (faster than creating a `.dmg`).

```bash
cd "/Users/anna/Downloads/Health management app"
npm run electron:start
```

---

## Option C — Create a Mac `.app` / `.dmg` installer

Produces installable files in the `release/` folder.

```bash
cd "/Users/anna/Downloads/Health management app"
npm run electron:build
```

When it finishes:

- **`release/HealthCare Manager-x.x.x.dmg`** — double-click to install (drag to Applications).
- **`release/mac/HealthCare Manager.app`** — run directly without installing.

> First Mac build may take a few minutes. If macOS blocks the app: **System Settings → Privacy & Security → Open Anyway**.

---

## Windows downloads for PC users (MSIX)

See **[WINDOWS.md](./WINDOWS.md)** — build **`.msix`** packages for Windows 10/11.

Quick build (on a Windows PC):

```cmd
npm run electron:build:msix
```

The `.msix` file appears in the **`release/`** folder.

---

## All npm scripts (cheat sheet)

| Command | What it does |
|--------|----------------|
| `npm run dev` | Web only in browser (http://localhost:5173) |
| `npm run electron:dev` | Desktop window + hot reload |
| `npm run electron:start` | Build + open desktop app |
| `npm run electron:build` | Build + create Mac `.dmg` in `release/` |
| `npm run electron:build:msix` | Build Windows `.msix` package in `release/` |
| `npm run electron:build:win` | Same as `electron:build:msix` |

---

## Troubleshooting

**“Port 5173 already in use”**  
Another dev server is running. Stop it (`Ctrl + C`) or close the other Terminal tab.

**Blank white window**  
Wait a few seconds in dev mode, or run `npm run build` then `npm run electron:start`.

**Sign-in / API errors**  
The app needs internet for Supabase. Check Wi‑Fi and try again.

**Custom app icon**  
Replace `build/icon.icns` (512×512 PNG converted to `.icns`), then run `npm run electron:build` again.
