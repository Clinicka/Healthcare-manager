# Windows MSIX download — for PC users

> **Can't find your MSIX?** Read **[FIND-MSIX.md](./FIND-MSIX.md)** first.

Your app is packaged as an **MSIX** file (`.msix`) — the modern Windows install format (Microsoft Store, enterprise, and sideloading).

## File to share with Windows users

After building, look in the **`release/`** folder:

| File | Who it's for |
|------|----------------|
| **`HealthCare Manager-0.0.1-win-x64.msix`** | All Windows 10/11 users (64-bit) |

Upload to Google Drive, Dropbox, OneDrive, or your website.

---

## Build the MSIX (on Windows 10/11 — required)

MSIX must be built on **Windows 10 version 1809+** or **Windows 11**.

Open **Command Prompt** or **PowerShell**:

```cmd
cd "C:\path\to\Health management app"
```

```cmd
npm install
```

```cmd
npm run electron:build:msix
```

When finished, open **`release\`** — you will see **`HealthCare Manager-….msix`**.

### One-command script

```powershell
cd "C:\path\to\Health management app"
.\scripts\build-windows.ps1
```

---

## How Windows users install the MSIX

### Method 1 — Double-click

1. Download the `.msix` file.
2. Double-click it.
3. Click **Install**.

### Method 2 — PowerShell

```powershell
Add-AppxPackage -Path "C:\Users\YourName\Downloads\HealthCare Manager-0.0.1-win-x64.msix"
```

Or use the helper script (from the project folder):

```powershell
.\scripts\install-msix.ps1 -MsixPath "C:\Downloads\HealthCare Manager-0.0.1-win-x64.msix"
```

After install, open **HealthCare Manager** from the **Start menu**.

---

## If Windows blocks the install

Unsigned MSIX apps often show a warning. Users can:

1. **Settings → Privacy & security → For developers** → turn on **Developer Mode**, then install again.

   or

2. **Settings → Apps → Advanced app settings** → enable installing apps from outside the Store (wording varies by Windows version).

For production, buy a **code signing certificate** and add it to the build (see below).

---

## Build without a Windows PC (GitHub)

1. Push the project to **GitHub**.
2. **Actions** → **Build Windows MSIX** → **Run workflow**.
3. Download the **`windows-msix`** artifact.
4. Share the `.msix` inside that zip.

---

## Optional: classic `.exe` installer instead

If you need a traditional Setup.exe (not MSIX):

```cmd
npm run electron:build:win:exe
```

Files appear in `release/` as `.exe` and `.zip`.

---

## Code signing (optional, for businesses)

To avoid security warnings, sign the package with a certificate:

1. Buy a certificate from a trusted CA (e.g. DigiCert, Sectigo).
2. Export as `.pfx`.
3. Set environment variables before building:

```cmd
set CSC_LINK=C:\path\to\certificate.pfx
set CSC_KEY_PASSWORD=your-password
npm run electron:build:msix
```

---

## Command reference

| Command | Output |
|---------|--------|
| `npm run electron:build:msix` | `.msix` in `release/` |
| `npm run electron:build:win` | Same as above |
| `npm run electron:build:win:exe` | Classic `.exe` installer |

## System requirements

- Windows 10 (1809+) or Windows 11, **64-bit**
- Internet for sign-in (Supabase)
