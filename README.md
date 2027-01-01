<div align="center">

<br />

<img src="assets/endurance-logo.png" alt="Endurance Logo" width="84" height="84" />

<br /><br />

<img src="assets/endurance-calligraphy.gif" alt="endurance" width="540" />

<br />

**Minimalist cross-platform launcher & modpack workspace for Minecraft**

<br />

[![Release](https://img.shields.io/github/v/release/dysthymia777/endurance?label=Release&style=flat-square&labelColor=0a0a0b&color=27272a)](https://github.com/dysthymia777/endurance/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20Linux%20%7C%20Android%20(Beta)%20%7C%20iOS%20(Experimental)-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)](https://dysthymia777.github.io/endurance/#download)
[![Core](https://img.shields.io/badge/Core-Rust%20%2B%20Tauri%20v2-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)](https://dysthymia777.github.io/endurance/)
[![License](https://img.shields.io/badge/License-PolyForm%20Strict%201.0.0-18181b?style=flat-square&labelColor=0a0a0b&color=27272a)](LICENSE)

<br />

**[Official Website](https://dysthymia777.github.io/endurance/)** &nbsp;&middot;&nbsp; **[Download Latest](https://github.com/dysthymia777/endurance/releases/latest)** &nbsp;&middot;&nbsp; **[SHA-256 Checksums](https://github.com/dysthymia777/endurance/releases/latest/download/SHA256SUMS.txt)**

</div>

---

### Overview

**Endurance** is a lightweight, native launcher and modpack workspace for *Minecraft: Java Edition* on **Windows 10/11**, **Linux (`x86_64`)**, **Android (`arm64-v8a`, Beta)**, and **iOS (`arm64`, Experimental Metal)**. Built on **Rust** and **Tauri v2** around clean Material 3 Expressive typography and monochrome *Obsidian* surfaces, it combines fast daily launching, cross-engine decentralized P2P co-op, dual Java & Rust/Vulkan/Metal engine support, and full instance tooling with zero background bloat.

---

### Key Capabilities

| Area | Highlights |
| :--- | :--- |
| **Java & Native Rust Engines** | Manage classic **Java Edition** (Fabric, NeoForge, Forge, Quilt, Vanilla) alongside native **Rust / Vulkan** instances in one unified library — with instant startup caching, selectable **JVM / GC profiles** (`Auto`, `Smooth ZGC`, `Balanced G1GC`, `Low RAM`), 1-click **Minecraft graphics presets** (`Max FPS` / `Balanced` / `Quality`), in-place MC version & loader switching, editable recommended mod presets, `options.txt` copying, `.hmod` & `.hpack` export/import, freeze & GPU crash diagnostics, and official **Microsoft / Ely.by / Yggdrasil** authentication & skins. |
| **Android Beta (`arm64-v8a`) & iOS Experimental (`arm64`)** | Adaptive mobile launcher & embedded native **Rust / Vulkan** (Android) and **No-JIT Rust / Metal** (iOS `.ipa` via AltStore / SideStore / TrollStore) engines — no separate Java runtime required. Features **pauseable background downloads** with Android notification controls & HTTP Range resume, fixed mobile Vulkan shaders + **Render Scale (`50%–100%`)**, in-app **APK auto-updater**, a crisp **pixel-art touch HUD** with built-in **F3**, automatic sounds & languages, Microsoft/Ely.by login, and cross-play with PC. |
| **Cross-Engine P2P Co-op v2 & Mod Sync** | Play LAN worlds with friends across **Java ↔ Rust** engines in the same session over a multi-transport decentralized stack (**Direct Encrypted TCP + UPnP**, tuned **QUIC / iroh**, and optional self-hostable **WSS TCP-443 relay**), with NAT/relay diagnostics, live world ping, QR invite codes, room lock & kick controls, and CAS→CDN→P2P mod & safe `config/` sync. |
| **Worlds, Auto-Backups, Servers & Screenshots** | Manage local worlds (icons, sizes, **pre-launch world auto-backups** with `2/3/5` retention, 1-click ZIP backups, export/import, atomic restore), edit `servers.dat` with live Minecraft SLP ping & 1-click join, browse an integrated **Screenshots Gallery** with fullscreen lightbox & clipboard copy, create **Desktop Shortcuts** (`--launch`), and **Drag & Drop** `.mrpack`/`.zip`/`.hpack` modpacks straight into the library. |
| **Unified Catalog & 1-Click Mod Updater** | Browse and install mods, modpacks, shaders, resource packs, and data packs from **Modrinth**, **CurseForge**, and the Rust mod registry, with inline version switching, one-click delete, and bulk content updates with automatic snapshot backups. |
| **Discord Rich Presence & 3D Skin Viewer** | Native cross-platform **Discord Rich Presence** out of the box plus an interactive WebGL **3D skin & cape viewer** with animations, Classic/Slim toggle, and direct Microsoft PNG upload. |
| **2D Spatial Canvas & Split-IDE** | Organize `mods`, `config`, notes, diagrams, and scripts on an infinite 2D workspace alongside a lazy-loaded Monaco Split-IDE (including JAR inspection) and visual `options.txt` editor. |
| **CAS Storage, Auto-Updater & Network Policy** | SHA-256 deduplicated hardlink storage, instant snapshot rollbacks, multi-launcher migration (**XMCL**, **Modrinth App**, **Prism**, **CurseForge**, **ATLauncher**), automatic Eclipse Temurin JDK management (Java 8 / 17 / 21 / 25), launcher-wide IPv4-first & HTTP proxy controls, and built-in SHA-256 verified auto-updates. |

---

### Downloads

Get the latest build for your platform from **[GitHub Releases (Latest)](https://github.com/dysthymia777/endurance/releases/latest)** and verify every archive against the matching **[`SHA256SUMS.txt`](https://github.com/dysthymia777/endurance/releases/latest/download/SHA256SUMS.txt)** *(both links always resolve to the newest release)*.

| Platform | Artifact | Install / Run |
| :--- | :--- | :--- |
| **Windows 10/11 (`x64`)** | [`Endurance-<version>-win64.zip`](https://github.com/dysthymia777/endurance/releases/latest) | Extract and run `Endurance.exe` *(no installer required)* |
| **Linux Universal (`x86_64`)** | [`Endurance-<version>-linux-x86_64.AppImage`](https://github.com/dysthymia777/endurance/releases/latest) | `chmod +x Endurance-*-linux-x86_64.AppImage && ./Endurance-*-linux-x86_64.AppImage` |
| **Ubuntu / Debian (`amd64`)** | [`Endurance-<version>-linux-amd64.deb`](https://github.com/dysthymia777/endurance/releases/latest) | `sudo apt install ./Endurance-*-linux-amd64.deb` |
| **Linux Portable (`x64`)** | [`Endurance-<version>-linux-x64.tar.gz`](https://github.com/dysthymia777/endurance/releases/latest) | Extract `Endurance/` and run `./Endurance` |
| **Android (`arm64-v8a`, Beta)** | [`Endurance-<version>-beta.<n>-android-arm64.apk`](https://github.com/dysthymia777/endurance/releases/latest) | Install APK on Android 8.0+ (arm64); background resumable resource download & in-app APK updater |
| **iOS (`arm64`, Experimental)** | [`Endurance-<version>-ios-experimental.ipa`](https://github.com/dysthymia777/endurance/releases/latest) | iOS 17.0+ · No-JIT Rust/Metal · sideload via AltStore / SideStore / TrollStore |
| **Checksums** | [`SHA256SUMS.txt`](https://github.com/dysthymia777/endurance/releases/latest/download/SHA256SUMS.txt) | Verify integrity of every release archive (`sha256sum -c SHA256SUMS.txt`) |

> **Windows SmartScreen note:** Early Windows builds do not yet carry a commercial Authenticode code-signing certificate. On first run, click **More info → Run anyway** (you can verify the binary against `SHA256SUMS.txt`). All subsequent updates download and apply directly inside Endurance.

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

The mobile native engine libraries (`libendurance_engine.so` on Android and `libendurance_engine_ios.dylib` on iOS) link LGPL-3.0-or-later engine components; their complete corresponding source archives (`endurance-engine-android-source-lgpl3.tar.gz` and `endurance-engine-ios-source-lgpl3.tar.gz`) are published alongside every release containing the mobile builds.

---

<div align="center">
<sub>
NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.
</sub>
</div>
