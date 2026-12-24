<div align="center">

<br />

<img src="assets/endurance-logo.png" alt="Endurance Logo" width="84" height="84" />

<br /><br />

<img src="assets/endurance-calligraphy.gif" alt="endurance" width="540" />

<br />

**Minimalist desktop instance & modpack manager for Minecraft: Java Edition**

<br />

![Platform](https://img.shields.io/badge/Platform-Windows%2010%20%2F%2011%20(x64)-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)
![Core](https://img.shields.io/badge/Core-Rust%20%2B%20Tauri%20v2-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)
![Status](https://img.shields.io/badge/Status-Pre--Release-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)

</div>

---

### Overview

**Endurance** is a lightweight, native desktop launcher and modpack workspace for *Minecraft: Java Edition* on Windows 10/11. Designed around quiet Material 3 typography, monochrome Obsidian surfaces, and zero background overhead, it combines an everyday game launcher with structured modpack tooling.

---

### Key Capabilities

| Area | Highlights |
| :--- | :--- |
| **Unified Content Catalog** | Browse and install mods, modpacks (`.mrpack` and CurseForge archives), shaders, resource packs, and data packs from Modrinth and CurseForge with version filtering and dependency resolution. |
| **Content-Addressable Storage** | SHA-256 deduplicated asset store backed by NTFS hardlinks — shared mods, libraries, and game assets take disk space only once across isolated instances. |
| **2D Spatial Workspace & IDE** | Interactive canvas for organizing `mods`, `config`, notes, and scripts alongside an integrated Split-IDE and visual `options.txt` configuration editor (global and per-instance). |
| **Runtime & Diagnostics** | Automatic portable Eclipse Temurin JDK provisioning (Java 8 / 17 / 21 / 25), smart JVM flag tuning, pre-launch static conflict analysis, and a Zero-RAM tray mode while playing. |
| **Visual Customization** | Built-in Material 3 themes (default *Obsidian*), exportable `.theme` palettes, Windows 11 Mica/Acrylic window effects, live wallpaper power management, and instant RU / EN localization. |

---

### Authentication & Security

Endurance implements official Microsoft authentication in full compliance with the *Minecraft EULA* and *Usage Guidelines*:

- **Official OAuth 2.0 Flow** — Authenticates players via Microsoft OAuth 2.0 Device Code Flow (`login.microsoftonline.com/consumers`) → Xbox Live → XSTS → Minecraft Services (`api.minecraftservices.com`).
- **Ownership Verification** — Verifies legitimate *Minecraft: Java Edition* license ownership via `GET /minecraft/profile` and retrieves player UUID and skin metadata prior to launching the game.
- **Zero Password Handling** — Endurance never asks for, intercepts, or stores Microsoft account passwords. OAuth refresh tokens are stored locally using the native Windows Credential Manager.

---

### Release Status

Endurance **v1.0.0** for Windows 10/11 (`x64`) is currently in **pre-release verification**. Public binary releases will be published here once official Minecraft Services `AppID` approval is granted so Microsoft authentication works seamlessly out of the box.

---

<div align="center">
<sub>
NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.
</sub>
</div>
