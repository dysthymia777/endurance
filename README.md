<div align="center">

<br />

<img src="assets/endurance-logo.png" alt="Endurance Logo" width="84" height="84" />

<br /><br />

<img src="assets/endurance-calligraphy.gif" alt="endurance" width="540" />

<br />

**Minimalist desktop instance & modpack manager for Minecraft: Java Edition**

<br />

[![Website](https://img.shields.io/badge/Website-dysthymia777.github.io%2Fendurance-f4f4f0?style=flat-square&labelColor=0a0a0b)](https://dysthymia777.github.io/endurance/)
[![Release](https://img.shields.io/badge/Release-v1.0.0-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)](https://github.com/dysthymia777/endurance/releases/tag/v1.0.0)
![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11%20%26%20Linux%20(x64)-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)
![Core](https://img.shields.io/badge/Core-Rust%20%2B%20Tauri%20v2-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)
[![License](https://img.shields.io/badge/License-PolyForm%20Strict%201.0.0-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)](LICENSE)

</div>

---

### Download

Visit the **[Official Website](https://dysthymia777.github.io/endurance/)** or download **Endurance v1.0.0** directly from **[GitHub Releases](https://github.com/dysthymia777/endurance/releases/tag/v1.0.0)**:

- **Windows 10/11 (x64):** [`Endurance-1.0.0-win64.zip`](https://github.com/dysthymia777/endurance/releases/download/v1.0.0/Endurance-1.0.0-win64.zip) (Portable)
- **Linux (x86_64 Universal):** [`Endurance-1.0.0-linux-x86_64.AppImage`](https://github.com/dysthymia777/endurance/releases/download/v1.0.0/Endurance-1.0.0-linux-x86_64.AppImage)
- **Ubuntu / Debian (x86_64):** [`Endurance-1.0.0-linux-amd64.deb`](https://github.com/dysthymia777/endurance/releases/download/v1.0.0/Endurance-1.0.0-linux-amd64.deb)
- **Linux Portable (x86_64):** [`Endurance-1.0.0-linux-x64.tar.gz`](https://github.com/dysthymia777/endurance/releases/download/v1.0.0/Endurance-1.0.0-linux-x64.tar.gz)

---

### Overview

**Endurance** is a lightweight, native desktop launcher and modpack workspace for *Minecraft: Java Edition* on **Windows 10/11** and **Linux (x64)**. Designed around quiet Material 3 typography, monochrome Obsidian surfaces, and zero background overhead, it combines an everyday game launcher with structured modpack tooling.

---

### Key Capabilities

| Area | Highlights |
| :--- | :--- |
| **Unified Content Catalog** | Browse and install mods, modpacks (`.mrpack` and CurseForge archives), shaders, resource packs, and data packs from Modrinth and CurseForge with version filtering and dependency resolution. |
| **Content-Addressable Storage** | SHA-256 deduplicated asset store backed by hardlinks — shared mods, libraries, and game assets take disk space only once across isolated instances. |
| **2D Spatial Workspace & IDE** | Interactive canvas for organizing `mods`, `config`, notes, and scripts alongside an integrated Split-IDE and visual `options.txt` configuration editor (global and per-instance). |
| **Runtime & Diagnostics** | Automatic portable Eclipse Temurin JDK provisioning (Java 8 / 17 / 21 / 25 for Windows & Linux), smart JVM flag tuning, pre-launch static conflict analysis, and a Zero-RAM tray mode while playing. |
| **Multi-Launcher Migration** | One-click import from XMCL, Modrinth App, Prism Launcher, PolyMC, MultiMC, CurseForge App, ATLauncher, and official `.minecraft` (including Linux Flatpak installs). |
| **Visual Customization** | Built-in Material 3 themes (default *Obsidian*), exportable `.theme` palettes, Windows 11 Mica/Acrylic window effects, live wallpaper power management, and instant EN / RU localization. |

---

### Authentication & Security

Endurance implements official Microsoft authentication in full compliance with the *Minecraft EULA* and *Usage Guidelines*:

- **Official OAuth 2.0 Flow** — Authenticates players via Microsoft OAuth 2.0 Device Code Flow (`login.microsoftonline.com/consumers`) → Xbox Live → XSTS → Minecraft Services (`api.minecraftservices.com`).
- **Ownership Verification** — Verifies legitimate *Minecraft: Java Edition* license ownership via `GET /minecraft/profile` and retrieves player UUID and skin metadata prior to launching the game.
- **Zero Password Handling** — Endurance never asks for, intercepts, or stores Microsoft account passwords. OAuth refresh tokens are stored locally using the native OS credential store (Windows Credential Manager / Linux Secret Service).

---

### License

Endurance is licensed under the **[PolyForm Strict License 1.0.0](LICENSE)** — free for personal use. Unauthorized copying, redistribution, rebranding, or publishing derivative versions without prior written permission is prohibited.

---

<div align="center">
<sub>
NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.
</sub>
</div>
