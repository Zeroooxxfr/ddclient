# GRID Client 2.0

A Windows desktop starter project using Electron/JavaScript for the UI and a C++ native helper executable.

## Build a real Windows installer and ZIP

Requirements:
- Windows 10/11
- Node.js 22 LTS
- Visual Studio 2022 Build Tools with **Desktop development with C++**
- CMake

In PowerShell, from this folder:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\build-windows.ps1
```

The Windows installer and portable ZIP are written to `dist/`.

## Build in GitHub Actions instead

1. Create a GitHub repository and upload this project.
2. Open **Actions** → **Build Windows app**.
3. Choose **Run workflow**.
4. Download the `GRID-Client-Windows` artifact after the workflow completes.

## What's included

- Electron desktop shell and JavaScript UI
- C++17 native helper, called by the desktop app
- Windows NSIS installer and ZIP packaging configuration
- GitHub Actions workflow for building on Windows

## Important limitations

This is a working starter desktop application, not a replacement Discord client. The current build is local-only and does not sign in to Discord, read private account data, inject into Discord, change official badges, or automate user accounts. Discord integration should use the supported OAuth2/API flows and respect Discord's developer policies. The activity panel is a placeholder for a user-configured Twitch link; it does not claim live presence.

The ZIP you initially receive contains source and build scripts, not a precompiled Windows `.exe`. A Windows build environment (locally or GitHub Actions) must compile the C++ helper and package the Electron app into the `.exe` installer.
