<div align="center">

<br />

<img src="assets/endurance-logo.png" alt="Endurance Logo" width="84" height="84" />

<br /><br />

<img src="assets/endurance-calligraphy.gif" alt="endurance" width="540" />

<br />

**Minimalist cross-platform launcher & modpack workspace for Minecraft**

<br />

[![Release](https://img.shields.io/badge/Release-v1.3.0-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)](https://github.com/dysthymia777/endurance/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%26%20Linux%20(x64)-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)](https://dysthymia777.github.io/endurance/#download)
[![Core](https://img.shields.io/badge/Core-Rust%20%2B%20Tauri%20v2-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)](https://dysthymia777.github.io/endurance/)
[![License](https://img.shields.io/badge/License-PolyForm%20Strict%201.0.0-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)](LICENSE)

<br />

**[Official Website](https://dysthymia777.github.io/endurance/)** &nbsp;&middot;&nbsp; **[Download v1.3.0](https://github.com/dysthymia777/endurance/releases/latest)** &nbsp;&middot;&nbsp; **[SHA-256 Checksums](https://github.com/dysthymia777/endurance/releases/download/v1.3.0/SHA256SUMS.txt)**

</div>

---

### Overview

**Endurance** is a lightweight, native desktop launcher and modpack workspace for *Minecraft: Java Edition* on **Windows 10/11** and **Linux (`x86_64`)**. Built on **Rust** and **Tauri v2** around clean Material 3 Expressive typography and monochrome *Obsidian* surfaces, it combines fast daily launching, serverless P2P co-op, and structured modpack tooling with zero background bloat.

---

### Key Capabilities

| Area | Highlights |
| :--- | :--- |
| **Java & Native Rust Engines** | Manage classic **Java Edition** (Fabric, NeoForge, Forge, Quilt, Vanilla) alongside native **Rust / Vulkan** instances in one unified library — with automatic runtime updates, `.hmod` & `.hpack` modpack support, crash diagnostics, and full **Microsoft / Ely.by / Yggdrasil** authentication & skins on both engines. |
| **Unified Catalog & 1-Click Mod Updater** | Browse and install mods, modpacks (`.mrpack`, `.hpack`, and CurseForge archives), shaders, resource packs, and data packs from **Modrinth**, **CurseForge**, and the Rust mod registry, plus one-click bulk content updates with automatic snapshot backups. |
| **Discord Rich Presence & 3D Skin Viewer** | Native cross-platform **Discord Rich Presence** out of the box (showing active instance, version, and engine) plus an interactive WebGL **3D skin viewer** with animations, Classic/Slim toggle, and direct Microsoft PNG skin upload. |
| **Serverless P2P Co-op & Mod Sync** | Play LAN worlds with friends over encrypted **QUIC (`iroh`)** with automatic Minecraft LAN discovery (`224.0.2.60:4445`), invite codes, and CAS-backed mod/resourcepack synchronization — no dedicated server required. |
| **Built-in Auto-Updater** | Checks official GitHub Releases on startup (configurable in **Settings → General**) or manually on demand, verifies downloads via `SHA256SUMS.txt`, and performs seamless one-click updates on Windows and Linux. |
| **2D Spatial Canvas & Split-IDE** | Organize `mods`, `config`, notes, diagrams, and scripts on an infinite 2D workspace alongside an integrated Monaco Split-IDE (including JAR inspection) and visual `options.txt` editor (global & per-instance). |
| **Content-Addressable Storage & Java** | SHA-256 deduplicated asset store backed by hardlinks, instant snapshot rollbacks, multi-launcher migration (**XMCL**, **Modrinth App**, **Prism**, **CurseForge**, **ATLauncher**), and automatic Eclipse Temurin JDK management (Java 8 / 17 / 21 / 25) with resumable HTTP/1.1 downloads. |
| **Material 3 Obsidian UI** | Default *Obsidian* palette, exportable `.theme` files, Windows 11 Mica/Acrylic effects, live wallpaper power management (images, GIF, MP4/WebM), and full **English / Russian** localization. |

---

### Downloads (`v1.3.0`)

| Platform | Artifact | Install / Run |
| :--- | :--- | :--- |
| **Windows 10/11 (`x64`)** | [`Endurance-1.3.0-win64.zip`](https://github.com/dysthymia777/endurance/releases/download/v1.3.0/Endurance-1.3.0-win64.zip) | Extract and run `Endurance.exe` *(no installer required)* |
| **Linux Universal (`x86_64`)** | [`Endurance-1.3.0-linux-x86_64.AppImage`](https://github.com/dysthymia777/endurance/releases/download/v1.3.0/Endurance-1.3.0-linux-x86_64.AppImage) | `chmod +x Endurance-1.3.0-linux-x86_64.AppImage && ./Endurance-1.3.0-linux-x86_64.AppImage` |
| **Ubuntu / Debian (`amd64`)** | [`Endurance-1.3.0-linux-amd64.deb`](https://github.com/dysthymia777/endurance/releases/download/v1.3.0/Endurance-1.3.0-linux-amd64.deb) | `sudo apt install ./Endurance-1.3.0-linux-amd64.deb` |
| **Linux Portable (`x64`)** | [`Endurance-1.3.0-linux-x64.tar.gz`](https://github.com/dysthymia777/endurance/releases/download/v1.3.0/Endurance-1.3.0-linux-x64.tar.gz) | Extract `Endurance/` and run `./Endurance` |
| **Checksums** | [`SHA256SUMS.txt`](https://github.com/dysthymia777/endurance/releases/download/v1.3.0/SHA256SUMS.txt) | Verify integrity of every release archive |

> **Windows SmartScreen note:** Early `v1.x` Windows builds do not yet carry a commercial Authenticode code-signing certificate. On first run, click **More info → Run anyway** (you can verify the binary against `SHA256SUMS.txt`). All subsequent updates download and apply directly inside Endurance without triggering SmartScreen.

---

### Authentication & Security

Endurance implements official Microsoft authentication in full compliance with the *Minecraft EULA* and *Usage Guidelines*:

- **Official OAuth 2.0 Flow** — Authenticates licensed players via Microsoft OAuth 2.0 Device Code Flow (`login.microsoftonline.com/consumers`) → Xbox Live → XSTS → Minecraft Services (`api.minecraftservices.com`).
- **Ownership Verification** — Verifies legitimate *Minecraft: Java Edition* ownership via `GET /minecraft/profile` and retrieves player UUID and skin metadata prior to launch.
- **Zero Password Handling** — Endurance never asks for, intercepts, or stores Microsoft account passwords. Refresh tokens are stored locally via OS native secret storage (Windows Credential Manager / Linux Secret Service with `0600` local fallback).
- **Additional Providers** — Also supports custom Yggdrasil / Ely.by authentication servers (`authlib-injector`) and local offline profiles.

---

### License

Endurance is distributed under the **[PolyForm Strict License 1.0.0](LICENSE)** — free for personal use; copying, cloning, redistributing, or commercial reuse without explicit permission is prohibited.

---

<div align="center">
<sub>
NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.
</sub>
</div>
