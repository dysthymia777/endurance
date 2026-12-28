<div align="center">

<br />

<img src="assets/endurance-logo.png" alt="Endurance Logo" width="84" height="84" />

<br /><br />

<img src="assets/endurance-calligraphy.gif" alt="endurance" width="540" />

<br />

**Minimalist cross-platform launcher & modpack workspace for Minecraft**

<br />

[![Release](https://img.shields.io/github/v/release/dysthymia777/endurance?label=Release&style=flat-square&labelColor=0a0a0b&color=27272a)](https://github.com/dysthymia777/endurance/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%26%20Linux%20(x64)-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)](https://dysthymia777.github.io/endurance/#download)
[![Core](https://img.shields.io/badge/Core-Rust%20%2B%20Tauri%20v2-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)](https://dysthymia777.github.io/endurance/)
[![License](https://img.shields.io/badge/License-PolyForm%20Strict%201.0.0-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)](LICENSE)

<br />

**[Official Website](https://dysthymia777.github.io/endurance/)** &nbsp;&middot;&nbsp; **[Download Latest](https://github.com/dysthymia777/endurance/releases/latest)** &nbsp;&middot;&nbsp; **[SHA-256 Checksums](https://github.com/dysthymia777/endurance/releases/latest/download/SHA256SUMS.txt)**

</div>

---

### Overview

**Endurance** is a lightweight, native desktop launcher and modpack workspace for *Minecraft: Java Edition* on **Windows 10/11** and **Linux (`x86_64`)**. Built on **Rust** and **Tauri v2** around clean Material 3 Expressive typography and monochrome *Obsidian* surfaces, it combines fast daily launching, serverless P2P co-op, dual Java & Rust/Vulkan engine support, and structured modpack tooling with zero background bloat.

---

### Key Capabilities

| Area | Highlights |
| :--- | :--- |
| **Java & Native Rust Engines** | Manage classic **Java Edition** (Fabric, NeoForge, Forge, Quilt, Vanilla) alongside native **Rust / Vulkan** instances in one unified library — with automatic runtime updates (including zero-rate-limit direct fallback), `.hmod` & `.hpack` modpack support, crash diagnostics, and full official **Microsoft / Ely.by / Yggdrasil** authentication & skins on both engines. |
| **Unified Catalog & 1-Click Mod Updater** | Browse and install mods, modpacks (`.mrpack`, `.hpack`, and CurseForge archives), shaders, resource packs, and data packs from **Modrinth**, **CurseForge**, and the Rust mod registry, plus one-click bulk content updates with automatic snapshot backups. |
| **Discord Rich Presence & 3D Skin Viewer** | Native cross-platform **Discord Rich Presence** out of the box (showing active instance, version, and engine) plus an interactive WebGL **3D skin viewer** with animations, Classic/Slim toggle, and direct Microsoft PNG skin upload. |
| **Serverless P2P Co-op & Mod Sync** | Play LAN worlds with friends on both Java and Rust/Vulkan engines over encrypted **QUIC (`iroh`)** with automatic Minecraft LAN discovery (`224.0.2.60:4445`), invite codes, and CAS-backed mod/resourcepack synchronization — no dedicated server required. |
| **Built-in Auto-Updater** | Checks official GitHub Releases on startup (configurable in **Settings → General**) or manually on demand with direct redirect fallback (no GitHub REST API rate limits on shared VPN/NAT IPs), verifies downloads via `SHA256SUMS.txt`, and applies updates in one click on Windows and Linux. |
| **2D Spatial Canvas & Split-IDE** | Organize `mods`, `config`, notes, diagrams, and scripts on an infinite 2D workspace alongside an integrated Monaco Split-IDE (including JAR inspection) and visual `options.txt` editor (global & per-instance). |
| **Content-Addressable Storage & Java** | SHA-256 deduplicated asset store backed by hardlinks, instant snapshot rollbacks, multi-launcher migration (**XMCL**, **Modrinth App**, **Prism**, **CurseForge**, **ATLauncher**), and automatic Eclipse Temurin JDK management (Java 8 / 17 / 21 / 25) with resumable HTTP/1.1 downloads. |
| **Material 3 Obsidian UI** | Default *Obsidian* palette, exportable `.theme` files, Windows 11 Mica/Acrylic effects, live wallpaper power management (images, GIF, MP4/WebM), and full **English / Russian** localization. |

---

### Downloads

Get the latest build for your platform from **[GitHub Releases (Latest)](https://github.com/dysthymia777/endurance/releases/latest)** and verify every archive against the matching **[`SHA256SUMS.txt`](https://github.com/dysthymia777/endurance/releases/latest/download/SHA256SUMS.txt)** *(both links always resolve to the newest release)*.

| Platform | Artifact | Install / Run |
| :--- | :--- | :--- |
| **Windows 10/11 (`x64`)** | [`Endurance-<version>-win64.zip`](https://github.com/dysthymia777/endurance/releases/latest) | Extract and run `Endurance.exe` *(no installer required)* |
| **Linux Universal (`x86_64`)** | [`Endurance-<version>-linux-x86_64.AppImage`](https://github.com/dysthymia777/endurance/releases/latest) | `chmod +x Endurance-*-linux-x86_64.AppImage && ./Endurance-*-linux-x86_64.AppImage` |
| **Ubuntu / Debian (`amd64`)** | [`Endurance-<version>-linux-amd64.deb`](https://github.com/dysthymia777/endurance/releases/latest) | `sudo apt install ./Endurance-*-linux-amd64.deb` |
| **Linux Portable (`x64`)** | [`Endurance-<version>-linux-x64.tar.gz`](https://github.com/dysthymia777/endurance/releases/latest) | Extract `Endurance/` and run `./Endurance` |
| **Checksums** | [`SHA256SUMS.txt`](https://github.com/dysthymia777/endurance/releases/latest/download/SHA256SUMS.txt) | Verify integrity of every release archive (`sha256sum -c SHA256SUMS.txt`) |

> **Windows SmartScreen note:** Early `v1.x` Windows builds do not yet carry a commercial Authenticode code-signing certificate. On first run, click **More info → Run anyway** (you can verify the binary against `SHA256SUMS.txt`). All subsequent updates download and apply directly inside Endurance without triggering SmartScreen.

---

### Authentication & Security

Endurance implements official Microsoft authentication in full compliance with the *Minecraft EULA* and *Usage Guidelines*:

- **Official Mojang-Approved OAuth 2.0 Flow** — Uses Endurance's officially Mojang-approved Microsoft Azure AppID with OAuth 2.0 Device Code Flow (`login.microsoftonline.com/consumers`) → Xbox Live → XSTS → Minecraft Services (`api.minecraftservices.com`), working out of the box with zero manual setup.
- **Ownership Verification** — Verifies legitimate *Minecraft: Java Edition* ownership via `GET /minecraft/profile` and retrieves player UUID and skin metadata prior to launch.
- **Zero Password Handling** — Endurance never asks for, intercepts, or stores Microsoft account passwords. Refresh tokens are stored locally via OS native secret storage (Windows Credential Manager / Linux Secret Service with `0600` local fallback).
- **Additional Providers** — Also supports custom Yggdrasil / Ely.by authentication servers (`authlib-injector` on Java and local Services Discovery adapter on Rust) and local offline profiles.

---

### License

Endurance is distributed under the **[PolyForm Strict License 1.0.0](LICENSE)** — free for personal use; copying, cloning, redistributing, or commercial reuse without explicit permission is prohibited.

---

<div align="center">
<sub>
NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.
</sub>
</div>
