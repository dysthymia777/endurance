(function () {
  'use strict';

  /* =========================================================
     1. Translations (English default, switchable to Russian)
     ========================================================= */
  var I18N = {
    en: {
      pageTitle: 'Endurance — Minimalist Minecraft Launcher',
      'nav.brandAria': 'Endurance — Return to top and reload',
      'nav.overview': 'Overview',
      'nav.gallery': 'Gallery',
      'nav.details': 'Details',
      'nav.download': 'Download',
      'hero.scrollAria': 'Scroll to download',
      'hero.scrollTitle': 'Jump to download',
      'cards.c1.title': 'Spatial Canvas & Split-IDE',
      'cards.c1.desc':
        'Organize modpacks on an infinite 2D workspace and edit configs, scripts, or JAR metadata without leaving the launcher.',
      'cards.c2.title': 'Rust Core & Clean Storage',
      'cards.c2.desc':
        'Built on Tauri v2 and Rust with content-addressable storage, automatic Java runtimes, and built-in SHA-256 verified auto-updates.',
      'cards.c3.title': 'Catalog, Migration & P2P Co-op',
      'cards.c3.desc':
        'Browse Modrinth & CurseForge, run Java and native Rust/Vulkan builds, migrate from XMCL/Modrinth/Prism, and play over encrypted P2P Co-op.',
      'gallery.eyebrow': 'Interface',
      'gallery.title': 'Obsidian clarity in every screen',
      'gallery.hint': 'Hover to pause \u00b7 Click any frame to inspect',
      'shots.0.title': 'Sign-in & Welcome',
      'shots.0.tag': 'Microsoft \u00b7 Ely.by \u00b7 Offline',
      'shots.1.title': 'Instances Library',
      'shots.1.tag': 'Clean Material 3 Workspace',
      'shots.2.title': 'Unified Catalog',
      'shots.2.tag': 'Modrinth & CurseForge',
      'shots.3.title': 'Built-in Split-IDE',
      'shots.3.tag': 'Configs, KubeJS & JARs',
      'shots.4.title': 'Expressive Settings',
      'shots.4.tag': 'Migration, Java & Themes',
      'shots.5.title': 'P2P Co-op & Mod Sync',
      'shots.5.tag': 'Encrypted QUIC \u00b7 Auto LAN',
      'download.metaDefault': 'Windows 10/11, Linux (x64), Android (Beta) & iOS (Experimental)',
      'download.title': 'Download Endurance',
      'download.subtitle':
        'Standalone builds distributed via GitHub Releases for Windows, Linux, Android (Beta), and iOS (Experimental) — ready out of the box with no background bloat.',
      'download.winCta': 'Download for Windows',
      'download.linuxCta': 'Download for Linux (.AppImage)',
      'download.androidCta': 'Android (.apk)',
      'download.debCta': 'Ubuntu / Debian (.deb)',
      'download.tarCta': 'Linux Portable (.tar.gz)',
      'download.iosCta': 'iOS Experimental (.ipa / SideStore)',
      'download.iosBtnCta': 'iOS (.ipa / SideStore)',
      'download.checksums': 'SHA-256 Checksums',
      'download.allReleases': 'All Releases on GitHub',
      'download.smartscreenNote':
        'Windows SmartScreen: early builds are unsigned — click More info \u2192 Run anyway. Future updates install automatically inside Endurance.',
      'ios.eyebrow': 'iOS 17+ \u00b7 No Jailbreak \u00b7 No JIT',
      'ios.title': 'Install Endurance on iOS',
      'ios.lead':
        'Works on stock iPhone & iPad with zero jailbreak and zero JIT setup. Add Endurance\u2019s official source once to get automatic updates in SideStore, AltStore, or Feather.',
      'ios.addSideStore': 'Add to SideStore',
      'ios.addAltStore': 'Add to AltStore',
      'ios.recommended': 'Recommended',
      'ios.sourceLabel': 'Source URL (SideStore / AltStore / Feather / ESign)',
      'ios.copy': 'Copy',
      'ios.copied': 'Copied!',
      'ios.step1':
        'Install SideStore (needs a PC once for 5 minutes — no jailbreak) or use Feather / ESign with your own signing certificate.',
      'ios.step2':
        'Tap "Add to SideStore" above (or paste the Source URL) and install Endurance — updates will arrive automatically.',
      'ios.step3':
        'Launch normally from your Home Screen — Endurance runs native Metal with no JIT required.',
      'ios.directIpa': 'Download .ipa directly (Sideloadly / LiveContainer / TrollStore)',
      'platforms.available': 'Available',
      'platforms.android': 'v2.2 Beta',
      'platforms.ios': 'v2.2 Experimental',
      'footer.disclaimer':
        'Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.',
      'footer.details': 'Details & Roadmap',
      'footer.license': 'License',
      'details.eyebrow': 'Architecture & Plans',
      'details.title': 'About Endurance',
      'details.archTitle': 'Built for speed and control',
      'details.arch1':
        'Native Rust backend with Tauri v2, SQLite metadata index, content-addressable storage (CAS) hardlinks, and built-in SHA-256 auto-updates on Windows & Linux.',
      'details.arch2':
        'Officially Mojang-approved Microsoft OAuth 2.0 authentication out of the box, alongside Ely.by, custom Yggdrasil, and offline profiles.',
      'details.arch3':
        'Built-in 2D spatial canvas, Split-IDE code/config editor, inline 3D skin & cape viewer with 9 animations and Microsoft PNG upload, native UI scaling (80%–150%), keyboard shortcuts, Discord Rich Presence, and multi-launcher migration.',
      'details.arch4':
        'Licensed under PolyForm Strict 1.0.0 — free for personal use; copying, cloning, or redistribution without permission is prohibited.',
      'details.roadmapTitle': 'Upcoming milestones',
      'details.r1Title': 'Serverless P2P Co-op & Mod Sync (Live in v1.1)',
      'details.r1Desc':
        'Play LAN worlds with friends over encrypted QUIC (iroh) with automatic LAN discovery and CAS-backed modpack sync.',
      'details.r2Title': 'Dual Engines, Inline 3D Skins & Desktop Polish (Live in v1.4)',
      'details.r2Desc':
        'Java Edition and native Rust/Vulkan (.hmod/.hpack) in one library, officially approved Microsoft OAuth, UI scaling, unified shortcuts, and inline 3D skin & cape inspector.',
      'details.r3Title': 'Endurance 2.0 & Android Beta (Live in v2.0)',
      'details.r3Desc':
        'Faster startup, redesigned Material 3 desktop & mobile UI, and the first public Android Beta APK with a native Rust/Vulkan engine, Bedrock-style touch HUD, full audio, Microsoft & Ely.by auth, and P2P cross-play.',
      'details.r4Title': 'Co-op v2, Player Comfort & Pixel Android HUD (Live in v2.1)',
      'details.r4Desc':
        'Multi-transport VPN-free P2P Co-op (Direct TCP+UPnP, QUIC, self-hostable WSS), in-place MC version switcher, world ZIP backups, servers.dat live ping, screenshots gallery, desktop shortcuts, Drag & Drop import, and a true pixel-art Android HUD with F3.',
      'details.r5Title': 'Background Downloads, Shaders Fix, Cross-Engine Co-op & iOS Metal (Live Now)',
      'details.r5Desc':
        'Pauseable Android background downloads, fixed mobile Vulkan shaders + Render Scale, in-app APK updater, Java \u2194 Rust Co-op, editable recommended mod presets, .hpack export, pre-launch world auto-backups, JVM/GC & graphics presets, freeze diagnostics, and experimental No-JIT iOS Metal (.ipa).',
    },
    ru: {
      pageTitle: 'Endurance — Минималистичный лаунчер Minecraft',
      'nav.brandAria': 'Endurance — Вернуться на главную и перезагрузить',
      'nav.overview': 'Обзор',
      'nav.gallery': 'Скриншоты',
      'nav.details': 'Подробнее',
      'nav.download': 'Скачать',
      'hero.scrollAria': 'Перейти к скачиванию',
      'hero.scrollTitle': 'К разделу скачивания',
      'cards.c1.title': 'Инженерный холст и Split-IDE',
      'cards.c1.desc':
        'Управляйте сборкой на бесконечном 2D-пространстве и редактируйте конфиги, скрипты или JAR-моды прямо в лаунчере.',
      'cards.c2.title': 'Ядро на Rust и чистое хранилище',
      'cards.c2.desc':
        'Tauri v2 и Rust, дедупликация файлов (CAS), автоматическая установка Java и встроенные автообновления с проверкой SHA-256.',
      'cards.c3.title': 'Каталог, миграция и P2P-кооп',
      'cards.c3.desc':
        'Поиск по Modrinth и CurseForge, запуск Java и Rust/Vulkan-сборок, миграция из XMCL/Modrinth/Prism и зашифрованный P2P-кооп.',
      'gallery.eyebrow': 'Интерфейс',
      'gallery.title': 'Обсидиановая чистота в каждом экране',
      'gallery.hint': 'Наведите для паузы \u00b7 Нажмите на кадр для увеличения',
      'shots.0.title': 'Вход и приветствие',
      'shots.0.tag': 'Microsoft \u00b7 Ely.by \u00b7 Офлайн',
      'shots.1.title': 'Библиотека сборок',
      'shots.1.tag': 'Чистый интерфейс Material 3',
      'shots.2.title': 'Единый каталог',
      'shots.2.tag': 'Modrinth и CurseForge',
      'shots.3.title': 'Встроенный Split-IDE',
      'shots.3.tag': 'Конфиги, KubeJS и JAR',
      'shots.4.title': 'Гибкие настройки',
      'shots.4.tag': 'Миграция, Java и темы',
      'shots.5.title': 'P2P-кооп и синхронизация',
      'shots.5.tag': 'Шифрование QUIC \u00b7 Авто-LAN',
      'download.metaDefault': 'Windows 10/11, Linux (x64), Android (Beta) и iOS (Experimental)',
      'download.title': 'Скачать Endurance',
      'download.subtitle':
        'Готовые сборки через GitHub Releases для Windows, Linux, Android (Beta) и iOS (Experimental). Работают сразу из коробки — без тяжёлых установщиков и фонового мусора.',
      'download.winCta': 'Скачать для Windows',
      'download.linuxCta': 'Скачать для Linux (.AppImage)',
      'download.androidCta': 'Android (.apk)',
      'download.debCta': 'Ubuntu / Debian (.deb)',
      'download.tarCta': 'Портативный Linux (.tar.gz)',
      'download.iosCta': 'iOS Experimental (.ipa / SideStore)',
      'download.iosBtnCta': 'iOS (.ipa / SideStore)',
      'download.checksums': 'Хэши SHA-256',
      'download.allReleases': 'Все релизы на GitHub',
      'download.smartscreenNote':
        'Windows SmartScreen: ранние сборки пока без цифровой подписи — нажмите «Подробнее» \u2192 «Выполнить в любом случае». Дальнейшие обновления устанавливаются внутри Endurance.',
      'ios.eyebrow': 'iOS 17+ \u00b7 Без джейлбрейка \u00b7 Без JIT',
      'ios.title': 'Установка Endurance на iOS',
      'ios.lead':
        'Работает на обычном iPhone и iPad без джейлбрейка и без настройки JIT. Добавьте официальный источник один раз — и обновления будут приходить прямо в SideStore, AltStore или Feather.',
      'ios.addSideStore': 'Добавить в SideStore',
      'ios.addAltStore': 'Добавить в AltStore',
      'ios.recommended': 'Лучший выбор',
      'ios.sourceLabel': 'URL источника (SideStore / AltStore / Feather / ESign)',
      'ios.copy': 'Копировать',
      'ios.copied': 'Скопировано!',
      'ios.step1':
        'Установите SideStore (ПК нужен один раз на 5 минут, джейлбрейк не требуется) или используйте Feather / ESign со своим сертификатом.',
      'ios.step2':
        'Нажмите «Добавить в SideStore» выше (или вставьте URL источника) и установите Endurance — новые версии будут приходить автоматически.',
      'ios.step3':
        'Запускайте Endurance как обычное приложение — движок Metal работает без JIT.',
      'ios.directIpa': 'Скачать .ipa напрямую (Sideloadly / LiveContainer / TrollStore)',
      'platforms.available': 'Доступно',
      'platforms.android': 'v2.2 Beta',
      'platforms.ios': 'v2.2 эксперимент',
      'footer.disclaimer':
        'Не является официальным продуктом Minecraft. Не одобрено и не связано с Mojang или Microsoft.',
      'footer.details': 'О проекте и планы',
      'footer.license': 'Лицензия',
      'details.eyebrow': 'Архитектура и планы',
      'details.title': 'О проекте Endurance',
      'details.archTitle': 'Создан для скорости и контроля',
      'details.arch1':
        'Нативный бэкенд на Rust + Tauri v2, индекс SQLite, контент-адресуемое хранилище (CAS) и встроенные автообновления с проверкой SHA-256 на Windows и Linux.',
      'details.arch2':
        'Официальная, одобренная Mojang авторизация Microsoft OAuth 2.0 прямо из коробки, а также поддержка Ely.by, кастомного Yggdrasil и офлайн-профилей.',
      'details.arch3':
        'Встроенный 2D-холст, Split-IDE редактор конфигов и модов, встроенный 3D-осмотр скина и плаща с 9 анимациями и загрузкой PNG в Microsoft, масштаб интерфейса (80%–150%), горячие клавиши, Discord Rich Presence и перенос сборок.',
      'details.arch4':
        'Лицензия PolyForm Strict 1.0.0 — бесплатно для личного использования; копирование, клонирование и перераспространение без разрешения запрещены.',
      'details.roadmapTitle': 'Дорожная карта',
      'details.r1Title': 'Бессерверный P2P Co-op и синхронизация модов (в v1.1)',
      'details.r1Desc':
        'Игра в LAN-мирах с друзьями поверх зашифрованного QUIC (iroh) с автозахватом LAN и CAS-синхронизацией модов.',
      'details.r2Title': 'Два движка, 3D-осмотр и полировка (в v1.4)',
      'details.r2Desc':
        'Java Edition и нативный Rust/Vulkan (.hmod/.hpack) в одной библиотеке, одобренный Microsoft OAuth, масштаб интерфейса, горячие клавиши и встроенный 3D-осмотр скина и плаща.',
      'details.r3Title': 'Endurance 2.0 и Android Beta (в v2.0)',
      'details.r3Desc':
        'Ускоренный запуск, обновлённый интерфейс Material 3 для ПК и смартфонов и первая публичная Android Beta с нативным Rust/Vulkan-движком, сенсорным управлением в стиле Bedrock, полным звуком, Microsoft/Ely.by и P2P-коопом.',
      'details.r4Title': 'Co-op v2, комфорт игрока и пиксельный Android HUD (в v2.1)',
      'details.r4Desc':
        'Многотранспортный P2P-кооп без VPN (Direct TCP+UPnP, QUIC, свой WSS-релей), смена версии MC на месте, ZIP-бэкапы миров, живой пинг servers.dat, галерея скриншотов, ярлыки, Drag & Drop импорт и настоящий пиксель-арт HUD на Android с F3.',
      'details.r5Title': 'Фоновая загрузка, шейдеры, кросс-движковый кооп и iOS Metal (Уже вышло)',
      'details.r5Desc':
        'Фоновая загрузка ресурсов на Android с паузой, исправление мобильных шейдеров Vulkan + Render Scale, встроенный APK-обновлятор, Co-op Java \u2194 Rust, настраиваемый пресет модов, экспорт .hpack, авто-бэкапы миров, профили JVM/GC, пресеты графики, диагностика фризов и экспериментальный iOS Metal (.ipa).',
    },
  };

  var SHOTS = [
    { src: './assets/screenshots/welcome.png', key: 'shots.0.title' },
    { src: './assets/screenshots/instances.png', key: 'shots.1.title' },
    { src: './assets/screenshots/catalog.png', key: 'shots.2.title' },
    { src: './assets/screenshots/coop.png', key: 'shots.5.title' },
    { src: './assets/screenshots/split-ide.png', key: 'shots.3.title' },
    { src: './assets/screenshots/settings.png', key: 'shots.4.title' },
  ];

  var currentLang = 'en';
  var releaseSizes = { win: null, linux: null, android: null, ios: null };
  var currentLightboxIdx = 0;
  var isDesktopLinux = false;
  var isAndroid = false;
  var isIos = false;

  try {
    var ua = (window.navigator && (window.navigator.userAgent || window.navigator.platform)) || '';
    isAndroid = /Android/i.test(ua);
    isIos =
      /iPhone|iPad|iPod/i.test(ua) ||
      (window.navigator && window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
    isDesktopLinux = /Linux|X11/i.test(ua) && !isAndroid;
  } catch (e) {}

  function applyDetectedOsOrder() {
    var actions = document.getElementById('download-actions');
    var winBtn = document.getElementById('download-win');
    var linuxBtn = document.getElementById('download-linux');
    var androidBtn = document.getElementById('download-android');
    if (!actions || !winBtn) return;
    if (isIos) {
      var iosBtn = document.createElement('button');
      iosBtn.type = 'button';
      iosBtn.id = 'download-ios-primary';
      iosBtn.className = 'btn-primary';
      iosBtn.setAttribute('data-open-ios-modal', '');
      iosBtn.innerHTML =
        '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="6" y="2.5" width="12" height="19" rx="2.5" /><line x1="10.5" y1="18.5" x2="13.5" y2="18.5" /></svg>' +
        '<span data-i18n="download.iosBtnCta">iOS (.ipa / SideStore)</span>' +
        '<span class="btn-beta-badge">METAL</span>';
      winBtn.classList.remove('btn-primary');
      winBtn.classList.add('btn-secondary');
      actions.insertBefore(iosBtn, winBtn);
    } else if (isAndroid && androidBtn) {
      androidBtn.classList.remove('btn-secondary');
      androidBtn.classList.add('btn-primary');
      winBtn.classList.remove('btn-primary');
      winBtn.classList.add('btn-secondary');
      actions.insertBefore(androidBtn, winBtn);
    } else if (isDesktopLinux && linuxBtn) {
      linuxBtn.classList.remove('btn-secondary');
      linuxBtn.classList.add('btn-primary');
      winBtn.classList.remove('btn-primary');
      winBtn.classList.add('btn-secondary');
      actions.insertBefore(linuxBtn, winBtn);
    }
  }

  function readSavedLang() {
    try {
      var saved = window.localStorage.getItem('endurance-site-lang');
      if (saved === 'en' || saved === 'ru') return saved;
    } catch (e) {}
    return 'en';
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem('endurance-site-lang', lang);
    } catch (e) {}
  }

  function t(key) {
    var dict = I18N[currentLang] || I18N.en;
    return dict[key] || I18N.en[key] || '';
  }

  function updateReleaseMetaText() {
    var metaEl = document.getElementById('release-meta');
    if (!metaEl) return;
    var activeSize = isIos
      ? releaseSizes.ios
      : isAndroid
        ? releaseSizes.android
        : isDesktopLinux
          ? releaseSizes.linux
          : releaseSizes.win;
    if (activeSize) {
      if (isIos) {
        metaEl.textContent =
          currentLang === 'ru'
            ? 'iOS 17+ Metal \u00b7 IPA (' + activeSize + ' МБ) \u00b7 SideStore \u00b7 AltStore \u00b7 Без джейлбрейка'
            : 'iOS 17+ Metal \u00b7 IPA (' + activeSize + ' MB) \u00b7 SideStore \u00b7 AltStore \u00b7 No Jailbreak';
      } else if (isAndroid) {
        metaEl.textContent =
          currentLang === 'ru'
            ? 'Android arm64 Beta \u00b7 APK (' + activeSize + ' МБ) \u00b7 Windows \u00b7 Linux'
            : 'Android arm64 Beta \u00b7 APK (' + activeSize + ' MB) \u00b7 Windows \u00b7 Linux';
      } else if (isDesktopLinux) {
        metaEl.textContent =
          currentLang === 'ru'
            ? 'Linux x64 \u00b7 AppImage (' + activeSize + ' МБ) \u00b7 .deb \u00b7 Windows \u00b7 Android Beta'
            : 'Linux x64 \u00b7 AppImage (' + activeSize + ' MB) \u00b7 .deb \u00b7 Windows \u00b7 Android Beta';
      } else {
        metaEl.textContent =
          currentLang === 'ru'
            ? 'Windows 10/11 x64 \u00b7 ZIP (' + activeSize + ' МБ) \u00b7 Linux \u00b7 Android Beta \u00b7 iOS'
            : 'Windows 10/11 x64 \u00b7 ZIP (' + activeSize + ' MB) \u00b7 Linux \u00b7 Android Beta \u00b7 iOS';
      }
    } else {
      metaEl.textContent = t('download.metaDefault');
    }
    var directLabel = document.getElementById('ios-direct-ipa-label');
    if (directLabel && releaseSizes.ios) {
      var unit = currentLang === 'ru' ? ' МБ' : ' MB';
      directLabel.textContent = t('ios.directIpa') + ' \u00b7 ' + releaseSizes.ios + unit;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ru' ? 'ru' : 'en';
    document.documentElement.lang = currentLang;
    document.title = t('pageTitle');

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute('data-i18n');
      if (key && key !== 'download.metaDefault') {
        el.textContent = t(key);
      }
    }

    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var j = 0; j < ariaNodes.length; j++) {
      var aEl = ariaNodes[j];
      aEl.setAttribute('aria-label', t(aEl.getAttribute('data-i18n-aria')));
    }

    var titleNodes = document.querySelectorAll('[data-i18n-title]');
    for (var k = 0; k < titleNodes.length; k++) {
      var tEl = titleNodes[k];
      tEl.setAttribute('title', t(tEl.getAttribute('data-i18n-title')));
    }

    updateReleaseMetaText();

    var btns = document.querySelectorAll('.lang-btn');
    for (var b = 0; b < btns.length; b++) {
      var active = btns[b].getAttribute('data-lang') === currentLang;
      btns[b].classList.toggle('is-active', active);
      btns[b].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    var lbModal = document.getElementById('lightbox-modal');
    if (lbModal && !lbModal.hidden) {
      renderLightboxSlide(currentLightboxIdx);
    }
  }

  /* =========================================================
     2. Eclipse Sphere Horizon & Optical Star Canvas Engine
     ========================================================= */
  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function easeInOutQuad(x) {
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  }

  function easeOutExpo(x) {
    return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
  }

  function initEclipseCanvas() {
    var canvas = document.getElementById('eclipse-canvas');
    var heroEl = document.getElementById('top');
    if (!canvas || !heroEl) return;

    var ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      document.body.classList.add('ui-revealed', 'cards-revealed');
      return;
    }

    var reducedMotion = false;
    try {
      reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {}

    var width = 0;
    var height = 0;
    var dpr = 1;
    var stars = [];
    var startTime = performance.now();
    var uiRevealed = false;
    var cardsRevealed = false;
    var isHeroVisible = true;
    var isPageHidden = document.hidden;
    var rafId = null;

    var targetMx = 0;
    var targetMy = 0;
    var smoothMx = 0;
    var smoothMy = 0;

    function seedSkyStars(w, h) {
      stars = [];
      var count = Math.max(32, Math.min(64, Math.floor((w * h) / 26000)));
      var seed = 42197;
      function rand() {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      }
      for (var i = 0; i < count; i++) {
        stars.push({
          x: rand() * w,
          y: rand() * h * 0.56,
          r: 0.5 + rand() * 1.05,
          a: 0.08 + rand() * 0.24,
          phase: rand() * Math.PI * 2,
          speed: 0.0005 + rand() * 0.001,
        });
      }
    }

    function resize() {
      var rect = heroEl.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width));
      height = Math.max(540, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      seedSkyStars(width, height);
    }

    function revealAllImmediately() {
      if (!uiRevealed) {
        uiRevealed = true;
        document.body.classList.add('ui-revealed');
      }
      if (!cardsRevealed) {
        cardsRevealed = true;
        document.body.classList.add('cards-revealed');
      }
    }

    function drawFrame(now) {
      rafId = null;
      var elapsed = reducedMotion ? 6000 : now - startTime;

      // Stage C: reveal UI & cards as the exponential flash cools
      if (elapsed >= 1580 && !uiRevealed) {
        uiRevealed = true;
        document.body.classList.add('ui-revealed');
      }
      if (elapsed >= 1820 && !cardsRevealed) {
        cardsRevealed = true;
        document.body.classList.add('cards-revealed');
      }

      // Smooth pointer parallax
      smoothMx += (targetMx - smoothMx) * 0.055;
      smoothMy += (targetMy - smoothMy) * 0.055;

      var px = smoothMx * 10;
      var py = smoothMy * 5;

      // Stage A (0 -> 920ms): Horizon emergence + exponential pre-ignition spark
      var arcBaseP = easeInOutQuad(clamp01(elapsed / 980)) * 0.62;
      var preCharge = Math.pow(clamp01((elapsed - 420) / 520), 3.4);

      // Stage B (920ms -> ~2650ms): True exponential flash burst & optical cooling
      var dt = Math.max(0, (elapsed - 920) / 1000);
      var flashRise = Math.pow(clamp01(dt / 0.22), 2.8);
      var flashDecay = Math.exp(-3.1 * Math.max(0, dt - 0.18));
      var flashPulse = reducedMotion ? 0 : flashRise * flashDecay;

      var rayBase = easeOutExpo(clamp01(dt / 0.72));
      var rayScale = rayBase * (1 + 0.14 * flashPulse);
      var arcP = clamp01(arcBaseP + 0.38 * easeOutExpo(clamp01(dt / 0.85)));
      var rimFlash = 1 + 0.55 * flashPulse;

      var breath = reducedMotion ? 1 : 1 + Math.sin(now * 0.0011) * 0.022 * rayBase;

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep obsidian void backdrop
      var bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.42,
        10,
        width * 0.5,
        height * 0.46,
        Math.max(width, height) * 0.78
      );
      bgGrad.addColorStop(0, '#09090e');
      bgGrad.addColorStop(0.45, '#040407');
      bgGrad.addColorStop(1, '#030305');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Planetary horizon curve geometry
      var cx = width * 0.5 + px * 0.35;
      var isCompact = width <= 960;
      var apexY = isCompact
        ? Math.max(210, Math.min(height * 0.36, 330)) + py * 0.35
        : Math.max(240, Math.min(height * 0.465, 440)) + py * 0.35;
      var radius = Math.max(width * 0.86, height * 1.24);
      var cy = apexY + radius;

      // Subtle distant sky micro-stars (above sphere horizon)
      if (arcP > 0.05) {
        ctx.fillStyle = '#ffffff';
        for (var i = 0; i < stars.length; i++) {
          var st = stars[i];
          var sx0 = st.x + px * 0.15;
          var sy0 = st.y + py * 0.15;
          var dxS = sx0 - cx;
          var dyS = sy0 - cy;
          if (dxS * dxS + dyS * dyS < radius * radius) continue;
          var twinkle = reducedMotion ? 1 : 0.78 + 0.22 * Math.sin(now * st.speed + st.phase);
          ctx.globalAlpha = st.a * twinkle * arcP;
          ctx.beginPath();
          ctx.arc(sx0, sy0, st.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // Soft atmospheric mist behind the sphere crest (stays subtle, never clips white)
      if (arcP > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        var atmoR = Math.min(width * 0.66, 760) * (0.62 + 0.38 * arcP);
        var atmoGrad = ctx.createRadialGradient(cx, apexY + 8, 8, cx, apexY - 10, atmoR);
        var atmoBoost = 1 + 0.85 * flashPulse;
        atmoGrad.addColorStop(
          0,
          'rgba(232, 236, 248, ' + Math.min(0.26, 0.11 * arcP * breath * atmoBoost).toFixed(4) + ')'
        );
        atmoGrad.addColorStop(
          0.28,
          'rgba(205, 212, 232, ' + (0.045 * arcP * atmoBoost).toFixed(4) + ')'
        );
        atmoGrad.addColorStop(0.65, 'rgba(170, 180, 210, ' + (0.012 * arcP).toFixed(4) + ')');
        atmoGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = atmoGrad;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      // Dark obsidian planetary sphere disc (occludes background cleanly, cradles cards below)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      var sphereGrad = ctx.createLinearGradient(0, apexY, 0, height);
      sphereGrad.addColorStop(0, '#07070a');
      sphereGrad.addColorStop(0.22, '#050508');
      sphereGrad.addColorStop(1, '#040406');
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Subtle inner rim graze right inside the sphere's top edge
      if (arcP > 0.02) {
        ctx.clip();
        var innerRim = ctx.createRadialGradient(
          cx,
          apexY - 18,
          4,
          cx,
          apexY + 30,
          Math.min(width * 0.44, 520)
        );
        innerRim.addColorStop(
          0,
          'rgba(245, 247, 255, ' + Math.min(0.16, 0.075 * arcP * rimFlash).toFixed(4) + ')'
        );
        innerRim.addColorStop(0.42, 'rgba(220, 226, 240, ' + (0.018 * arcP).toFixed(4) + ')');
        innerRim.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = innerRim;
        ctx.fillRect(0, apexY - 2, width, 240);
      }
      ctx.restore();

      // Glowing white horizon contour (emerges softly, then flares outward on ignition)
      if (arcP > 0.01) {
        var maxSpanX = Math.min(width * 0.56, radius * 0.86);
        var maxHalfAngle = Math.asin(Math.min(0.9, maxSpanX / radius));
        var halfAngle = maxHalfAngle * arcP;
        var spanX = Math.max(24, Math.sin(halfAngle) * radius);
        var aStart = -Math.PI * 0.5 - halfAngle;
        var aEnd = -Math.PI * 0.5 + halfAngle;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';

        var rimPasses = [
          { lw: 28, peak: 0.08, yOff: -5 },
          { lw: 11, peak: 0.2, yOff: -2 },
          { lw: 3.8, peak: 0.46, yOff: -0.5 },
          { lw: 1.45, peak: 0.94, yOff: 0 },
        ];

        for (var p = 0; p < rimPasses.length; p++) {
          var pass = rimPasses[p];
          var grad = ctx.createLinearGradient(cx - spanX, 0, cx + spanX, 0);
          var peakA = Math.min(1, pass.peak * arcP * rimFlash * (0.95 + 0.05 * breath));
          grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          grad.addColorStop(0.14, 'rgba(232, 238, 252, ' + (peakA * 0.22).toFixed(4) + ')');
          grad.addColorStop(0.35, 'rgba(244, 246, 252, ' + (peakA * 0.68).toFixed(4) + ')');
          grad.addColorStop(0.5, 'rgba(255, 255, 255, ' + peakA.toFixed(4) + ')');
          grad.addColorStop(0.65, 'rgba(244, 246, 252, ' + (peakA * 0.68).toFixed(4) + ')');
          grad.addColorStop(0.86, 'rgba(232, 238, 252, ' + (peakA * 0.22).toFixed(4) + ')');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.beginPath();
          ctx.arc(cx, cy + pass.yOff, radius, aStart, aEnd);
          ctx.strokeStyle = grad;
          ctx.lineWidth = pass.lw;
          ctx.stroke();
        }
        ctx.restore();
      }

      var sx = cx + px * 0.6;
      var sy = apexY - 1 + py * 0.55;

      // Pre-ignition pinpoint spark charging exponentially before burst (420ms -> 940ms)
      if (preCharge > 0.002 && rayBase < 0.35) {
        var preFade = 1 - clamp01(rayBase / 0.35);
        var sparkR = 4 + 13 * preCharge;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        var sparkGrad = ctx.createRadialGradient(sx, sy, 0.4, sx, sy, sparkR);
        sparkGrad.addColorStop(0, 'rgba(255, 255, 255, ' + (0.95 * preCharge * preFade).toFixed(4) + ')');
        sparkGrad.addColorStop(0.35, 'rgba(240, 244, 255, ' + (0.42 * preCharge * preFade).toFixed(4) + ')');
        sparkGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = sparkGrad;
        ctx.beginPath();
        ctx.arc(sx, sy, sparkR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Central Optical Star / Flare (sampled high-order hyperbolic blades + exponential flash)
      if (rayScale > 0.002) {
        var maxWingX = Math.min(width * 0.46, 700);
        var maxSpireY = Math.min(apexY - 40, 340);
        var wingX = maxWingX * rayScale * breath;
        var spireY = Math.max(90, maxSpireY) * rayScale * breath;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        // 2a. Delicate resting atmospheric mist (strictly low alpha so no solid white ball appears)
        var mistR = Math.max(120, wingX * 0.34);
        var mistGrad = ctx.createRadialGradient(sx, sy - 2, 1, sx, sy - 2, mistR);
        mistGrad.addColorStop(0, 'rgba(244, 247, 255, ' + (0.12 * rayBase * breath).toFixed(4) + ')');
        mistGrad.addColorStop(0.28, 'rgba(226, 232, 248, ' + (0.045 * rayBase).toFixed(4) + ')');
        mistGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = mistGrad;
        ctx.beginPath();
        ctx.arc(sx, sy - 2, mistR, 0, Math.PI * 2);
        ctx.fill();

        // 2b. Momentary exponential ignition flash bloom (peaks at ~1.14s, vanishes completely at rest)
        if (flashPulse > 0.004) {
          var flashR = 95 + 115 * flashPulse;
          var flashGrad = ctx.createRadialGradient(sx, sy - 2, 1, sx, sy - 2, flashR);
          flashGrad.addColorStop(
            0,
            'rgba(255, 255, 255, ' + Math.min(0.68, 0.52 * flashPulse).toFixed(4) + ')'
          );
          flashGrad.addColorStop(0.22, 'rgba(242, 246, 255, ' + (0.28 * flashPulse).toFixed(4) + ')');
          flashGrad.addColorStop(0.55, 'rgba(218, 226, 248, ' + (0.08 * flashPulse).toFixed(4) + ')');
          flashGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = flashGrad;
          ctx.beginPath();
          ctx.arc(sx, sy - 2, flashR, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2c. Exact sampled high-order hyperbolic 3-ray needle star (zero bloated triangular sails!)
        // At power = 5.6, midpoint sits at ~2% of arm span (~13px x 6px waist) instead of a 160px triangle.
        function drawSuperConcaveStar(wx, hy, power, alpha) {
          var steps = 28;
          ctx.beginPath();
          ctx.moveTo(sx - wx, sy);
          for (var s = 1; s <= steps; s++) {
            var u = s / steps;
            var xL = sx - wx * Math.pow(1 - u, power);
            var yL = sy - hy * Math.pow(u, power);
            ctx.lineTo(xL, yL);
          }
          for (var r = 1; r <= steps; r++) {
            var v = r / steps;
            var xR = sx + wx * Math.pow(v, power);
            var yR = sy - hy * Math.pow(1 - v, power);
            ctx.lineTo(xR, yR);
          }
          ctx.quadraticCurveTo(sx, sy + 1.8, sx - wx, sy);
          ctx.closePath();

          var starGrad = ctx.createRadialGradient(
            sx,
            sy,
            0.5,
            sx,
            sy - hy * 0.04,
            Math.max(wx * 0.72, hy * 0.88)
          );
          starGrad.addColorStop(0, 'rgba(255, 255, 255, ' + Math.min(1, alpha).toFixed(4) + ')');
          starGrad.addColorStop(0.16, 'rgba(248, 250, 255, ' + (alpha * 0.54).toFixed(4) + ')');
          starGrad.addColorStop(0.42, 'rgba(232, 238, 252, ' + (alpha * 0.14).toFixed(4) + ')');
          starGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = starGrad;
          ctx.fill();
        }

        // Subtle tight inner halo + razor-sharp hyperbolic core blade
        var flashBoost = 1 + 0.35 * flashPulse;
        drawSuperConcaveStar(wingX * 0.94, spireY * 0.96, 4.9, 0.22 * rayBase * flashBoost);
        drawSuperConcaveStar(wingX * 0.98, spireY * 1.0, 5.65, 0.78 * rayBase * flashBoost);

        // 2d. Razor anamorphic horizontal lens streaks (3 stacked passes)
        var hLen = wingX * (1.06 + 0.12 * flashPulse);
        var hPasses = [
          { thickness: 11 + 8 * flashPulse, alpha: 0.09 + 0.12 * flashPulse },
          { thickness: 3.2 + 2 * flashPulse, alpha: 0.34 + 0.22 * flashPulse },
          { thickness: 1.3, alpha: 0.96 },
        ];
        for (var hp = 0; hp < hPasses.length; hp++) {
          var hPass = hPasses[hp];
          var hGrad = ctx.createLinearGradient(sx - hLen, sy, sx + hLen, sy);
          var ha = Math.min(1, hPass.alpha * rayBase * breath);
          hGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          hGrad.addColorStop(0.18, 'rgba(238, 242, 255, ' + (ha * 0.18).toFixed(4) + ')');
          hGrad.addColorStop(0.42, 'rgba(250, 251, 255, ' + (ha * 0.74).toFixed(4) + ')');
          hGrad.addColorStop(0.5, 'rgba(255, 255, 255, ' + ha.toFixed(4) + ')');
          hGrad.addColorStop(0.58, 'rgba(250, 251, 255, ' + (ha * 0.74).toFixed(4) + ')');
          hGrad.addColorStop(0.82, 'rgba(238, 242, 255, ' + (ha * 0.18).toFixed(4) + ')');
          hGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.fillStyle = hGrad;
          ctx.beginPath();
          ctx.ellipse(sx, sy, hLen, hPass.thickness * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2e. Razor vertical upward spire (3 stacked passes)
        var vLen = spireY * (1.05 + 0.1 * flashPulse);
        var vPasses = [
          { thickness: 11 + 7 * flashPulse, alpha: 0.09 + 0.12 * flashPulse },
          { thickness: 3.4 + 1.8 * flashPulse, alpha: 0.38 + 0.2 * flashPulse },
          { thickness: 1.35, alpha: 0.98 },
        ];
        for (var vp = 0; vp < vPasses.length; vp++) {
          var vPass = vPasses[vp];
          var vGrad = ctx.createLinearGradient(sx, sy + 1, sx, sy - vLen);
          var va = Math.min(1, vPass.alpha * rayBase * breath);
          vGrad.addColorStop(0, 'rgba(255, 255, 255, ' + (va * 0.94).toFixed(4) + ')');
          vGrad.addColorStop(0.24, 'rgba(248, 250, 255, ' + (va * 0.64).toFixed(4) + ')');
          vGrad.addColorStop(0.62, 'rgba(232, 238, 252, ' + (va * 0.14).toFixed(4) + ')');
          vGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          var halfW = vPass.thickness * 0.5;
          ctx.fillStyle = vGrad;
          ctx.beginPath();
          ctx.moveTo(sx - halfW, sy + 0.5);
          ctx.quadraticCurveTo(sx - halfW * 0.26, sy - vLen * 0.42, sx, sy - vLen);
          ctx.quadraticCurveTo(sx + halfW * 0.26, sy - vLen * 0.42, sx + halfW, sy + 0.5);
          ctx.closePath();
          ctx.fill();
        }

        // 2f. Compact incandescent pinpoint core right on the crest (expands briefly on flash, settles tight)
        var coreR = (15 + 26 * flashPulse) * rayBase * breath;
        var coreGrad = ctx.createRadialGradient(sx, sy, 0.5, sx, sy, Math.max(3, coreR));
        coreGrad.addColorStop(0, 'rgba(255, 255, 255, ' + Math.min(1, 0.98 * rayBase).toFixed(4) + ')');
        coreGrad.addColorStop(0.26, 'rgba(255, 255, 255, ' + (0.52 * rayBase).toFixed(4) + ')');
        coreGrad.addColorStop(0.62, 'rgba(235, 240, 255, ' + (0.1 * rayBase).toFixed(4) + ')');
        coreGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(3, coreR), 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      ctx.restore();

      if (!reducedMotion && isHeroVisible && !isPageHidden) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    function ensureLoop() {
      if (reducedMotion) {
        revealAllImmediately();
        drawFrame(performance.now());
        return;
      }
      if (!rafId && isHeroVisible && !isPageHidden) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resize();

    if (typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(function () {
        resize();
        if (reducedMotion) drawFrame(performance.now());
      });
      ro.observe(heroEl);
    } else {
      window.addEventListener('resize', function () {
        resize();
        if (reducedMotion) drawFrame(performance.now());
      });
    }

    if (typeof IntersectionObserver !== 'undefined') {
      var io = new IntersectionObserver(
        function (entries) {
          isHeroVisible = entries[0] ? entries[0].isIntersecting : true;
          if (isHeroVisible) ensureLoop();
          else stopLoop();
        },
        { threshold: 0.01 }
      );
      io.observe(heroEl);
    }

    document.addEventListener('visibilitychange', function () {
      isPageHidden = document.hidden;
      if (isPageHidden) stopLoop();
      else ensureLoop();
    });

    window.addEventListener(
      'pointermove',
      function (e) {
        if (!isHeroVisible || reducedMotion) return;
        targetMx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        targetMy = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      },
      { passive: true }
    );

    // If the user scrolls early, never hold UI or cards hidden
    window.addEventListener(
      'scroll',
      function () {
        if (window.scrollY > 36) {
          revealAllImmediately();
        }
      },
      { passive: true }
    );

    ensureLoop();
  }

  /* =========================================================
     3. Navigation, Brand Reload, Sticky Header, Modals
     ========================================================= */
  function initHeaderAndNavigation() {
    var header = document.getElementById('site-header');
    var brandHome = document.getElementById('brand-home');

    function syncHeaderScroll() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    syncHeaderScroll();
    window.addEventListener('scroll', syncHeaderScroll, { passive: true });

    if (brandHome) {
      brandHome.addEventListener('click', function (e) {
        e.preventDefault();
        try {
          if (window.location.hash) {
            window.history.replaceState(
              null,
              '',
              window.location.pathname + window.location.search
            );
          }
        } catch (err) {}
        window.scrollTo(0, 0);
        window.location.reload();
      });
    }

    // Smooth scrolling for internal anchors
    var anchors = document.querySelectorAll('a[href^="#"]');
    for (var i = 0; i < anchors.length; i++) {
      anchors[i].addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (!href || href.length < 2) return;
        var target = document.getElementById(href.slice(1));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Language toggle buttons
    var langBtns = document.querySelectorAll('.lang-btn');
    for (var j = 0; j < langBtns.length; j++) {
      langBtns[j].addEventListener('click', function () {
        var nextLang = this.getAttribute('data-lang');
        if (nextLang && nextLang !== currentLang) {
          saveLang(nextLang);
          applyLanguage(nextLang);
        }
      });
    }
  }

  function openModal(el) {
    if (!el) return;
    el.hidden = false;
    document.body.classList.add('modal-open');
    window.requestAnimationFrame(function () {
      el.classList.add('is-open');
    });
  }

  function closeModal(el) {
    if (!el || el.hidden) return;
    el.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    window.setTimeout(function () {
      if (!el.classList.contains('is-open')) {
        el.hidden = true;
      }
    }, 240);
  }

  function renderLightboxSlide(index) {
    var total = SHOTS.length;
    currentLightboxIdx = ((index % total) + total) % total;
    var shot = SHOTS[currentLightboxIdx];

    var imgEl = document.getElementById('lightbox-img');
    var capEl = document.getElementById('lightbox-caption');
    var cntEl = document.getElementById('lightbox-counter');
    if (imgEl) {
      imgEl.src = shot.src;
      imgEl.alt = t(shot.key);
    }
    if (capEl) capEl.textContent = t(shot.key);
    if (cntEl) cntEl.textContent = currentLightboxIdx + 1 + ' / ' + total;
  }

  function initModals() {
    var detailsModal = document.getElementById('details-modal');
    var lightboxModal = document.getElementById('lightbox-modal');
    var iosModal = document.getElementById('ios-modal');
    var openDetailsBtn = document.getElementById('open-details-btn');
    var footerDetailsBtn = document.getElementById('footer-details-btn');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');
    var copySourceBtn = document.getElementById('ios-copy-source');
    var sourceUrlEl = document.getElementById('ios-source-url');

    if (openDetailsBtn) {
      openDetailsBtn.addEventListener('click', function () {
        openModal(detailsModal);
      });
    }

    if (footerDetailsBtn) {
      footerDetailsBtn.addEventListener('click', function () {
        openModal(detailsModal);
      });
    }

    var iosTriggers = document.querySelectorAll('[data-open-ios-modal]');
    for (var ioi = 0; ioi < iosTriggers.length; ioi++) {
      iosTriggers[ioi].addEventListener('click', function (e) {
        e.preventDefault();
        openModal(iosModal);
      });
    }

    if (copySourceBtn && sourceUrlEl) {
      var copyResetTimer = null;
      copySourceBtn.addEventListener('click', function () {
        var urlText = sourceUrlEl.textContent ? sourceUrlEl.textContent.trim() : '';
        if (!urlText) return;
        var markCopied = function () {
          copySourceBtn.textContent = t('ios.copied');
          copySourceBtn.classList.add('is-copied');
          if (copyResetTimer) window.clearTimeout(copyResetTimer);
          copyResetTimer = window.setTimeout(function () {
            copySourceBtn.textContent = t('ios.copy');
            copySourceBtn.classList.remove('is-copied');
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(urlText).then(markCopied).catch(markCopied);
        } else {
          try {
            var ta = document.createElement('textarea');
            ta.value = urlText;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          } catch (err) {}
          markCopied();
        }
      });
    }

    var shotCards = document.querySelectorAll('.shot-card');
    for (var i = 0; i < shotCards.length; i++) {
      shotCards[i].addEventListener('click', function () {
        var idx = parseInt(this.getAttribute('data-shot-index') || '0', 10);
        renderLightboxSlide(isNaN(idx) ? 0 : idx);
        openModal(lightboxModal);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        renderLightboxSlide(currentLightboxIdx - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        renderLightboxSlide(currentLightboxIdx + 1);
      });
    }

    var modals = [detailsModal, lightboxModal, iosModal];
    for (var m = 0; m < modals.length; m++) {
      (function (modal) {
        if (!modal) return;
        modal.addEventListener('click', function (e) {
          if (e.target === modal) {
            closeModal(modal);
          }
        });
        var closeBtns = modal.querySelectorAll('[data-close-modal]');
        for (var c = 0; c < closeBtns.length; c++) {
          closeBtns[c].addEventListener('click', function () {
            closeModal(modal);
          });
        }
      })(modals[m]);
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal(detailsModal);
        closeModal(lightboxModal);
        closeModal(iosModal);
      } else if (lightboxModal && !lightboxModal.hidden) {
        if (e.key === 'ArrowLeft') renderLightboxSlide(currentLightboxIdx - 1);
        else if (e.key === 'ArrowRight') renderLightboxSlide(currentLightboxIdx + 1);
      }
    });
  }

  /* =========================================================
     4. Local Static Release Metadata Enhancer (zero GitHub API rate limits)
     ========================================================= */
  function enhanceDownloadFromGitHub() {
    if (typeof window.fetch !== 'function') return;

    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timeoutId = controller
      ? window.setTimeout(function () {
          controller.abort();
        }, 4000)
      : null;

    window
      .fetch('./release.json', {
        cache: 'no-cache',
        signal: controller ? controller.signal : undefined,
      })
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (meta) {
        if (!meta || typeof meta !== 'object') return;

        var verEl = document.getElementById('release-version');
        var winBtn = document.getElementById('download-win');
        var linuxBtn = document.getElementById('download-linux');
        var androidBtn = document.getElementById('download-android');
        var debLink = document.getElementById('download-deb');
        var tarLink = document.getElementById('download-tar');
        var iosLink = document.getElementById('download-ios');
        var iosDirectLink = document.getElementById('ios-modal-direct-ipa');
        var sideStoreLink = document.getElementById('ios-add-sidestore');
        var altStoreLink = document.getElementById('ios-add-altstore');
        var sourceCodeEl = document.getElementById('ios-source-url');
        var sumsLink = document.getElementById('download-sums');

        if (verEl && meta.tag) {
          verEl.textContent = meta.tag;
        }
        if (meta.assets && typeof meta.assets === 'object') {
          if (meta.assets.winUrl && winBtn) winBtn.href = meta.assets.winUrl;
          if (meta.assets.appImageUrl && linuxBtn) linuxBtn.href = meta.assets.appImageUrl;
          if (meta.assets.androidUrl && androidBtn) androidBtn.href = meta.assets.androidUrl;
          if (meta.assets.debUrl && debLink) debLink.href = meta.assets.debUrl;
          if (meta.assets.tarUrl && tarLink) tarLink.href = meta.assets.tarUrl;
          if (meta.assets.iosUrl && iosLink) iosLink.href = meta.assets.iosUrl;
          if (meta.assets.iosUrl && iosDirectLink) iosDirectLink.href = meta.assets.iosUrl;
          if (meta.assets.altstoreSourceUrl) {
            var encSrc = encodeURIComponent(meta.assets.altstoreSourceUrl);
            if (sideStoreLink) sideStoreLink.href = 'sidestore://source?url=' + encSrc;
            if (altStoreLink) altStoreLink.href = 'altstore://source?url=' + encSrc;
            if (sourceCodeEl) sourceCodeEl.textContent = meta.assets.altstoreSourceUrl;
          }
          if (meta.assets.sumsUrl && sumsLink) sumsLink.href = meta.assets.sumsUrl;
        }
        if (meta.sizesMb && typeof meta.sizesMb === 'object') {
          if (meta.sizesMb.win) releaseSizes.win = String(meta.sizesMb.win);
          if (meta.sizesMb.linux) releaseSizes.linux = String(meta.sizesMb.linux);
          if (meta.sizesMb.android) releaseSizes.android = String(meta.sizesMb.android);
          if (meta.sizesMb.ios) releaseSizes.ios = String(meta.sizesMb.ios);
          updateReleaseMetaText();
        }
      })
      .catch(function () {
        // Offline: keep static HTML release links silently
      })
      .finally(function () {
        if (timeoutId) window.clearTimeout(timeoutId);
      });
  }

  /* =========================================================
     Bootstrap
     ========================================================= */
  document.addEventListener('DOMContentLoaded', function () {
    applyDetectedOsOrder();
    applyLanguage(readSavedLang());
    initHeaderAndNavigation();
    initModals();
    initEclipseCanvas();
    enhanceDownloadFromGitHub();
  });
})();
