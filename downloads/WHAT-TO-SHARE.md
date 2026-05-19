# What to give Windows users

After `npm run electron:build:msix`, share the file from **`release/`**:

## Download for PC users

**`HealthCare Manager-0.0.1-win-x64.msix`**

- Modern Windows package (MSIX)
- Install by double-clicking, or `Add-AppxPackage` in PowerShell
- Appears in the Start menu after install

## System requirements

- Windows 10 (version 1809+) or Windows 11, 64-bit
- Internet connection (for account sign-in)

## How to build

See **[WINDOWS.md](../WINDOWS.md)**.

## Legacy `.exe` option

If MSIX is blocked in your organization, build a classic installer:

```bash
npm run electron:build:win:exe
```

Share the `HealthCare Manager Setup *.exe` from `release/` instead.
