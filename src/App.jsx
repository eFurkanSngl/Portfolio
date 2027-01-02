import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  Award,
  BarChart3,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Cpu,
  Download,
  Eye,
  Gamepad2,
  FlaskConical,
  Package,
  Upload,
  Github,
  Globe2,
  GraduationCap,
  Languages,
  Layers3,
  Linkedin,
  Lock,
  Mail,
  Monitor,
  Play,
  Pause,
  ArrowDown,
  ArrowUpRight,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Users,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import {
  isAnalyticsConfigured,
  loadAdminStats,
  recordPortfolioEvent,
  recordVisit,
} from "./lib/portfolioAnalytics";

const WorkshopScene = lazy(() => import("./WorkshopScene"));

const copy = {
  tr: {
    nav: ["Hakkımda", "Projeler", "Google Play", "Oyun Köşesi", "Yetenekler", "İletişim"],
    language: "EN",
    heroTitle: "Furkan Şengül",
    heroRole: "Mobile Game Developer",
    heroText:
      "Unity ve C# ile mobil puzzle ve casual oyunlar geliştiriyorum. Odak noktam temiz mimari, güçlü game feel, Android performansı ve yayınlanabilir ürün kalitesi.",
    primaryCta: "Projeleri incele",
    secondaryCta: "Google Play",
    featuredTitle: "Color Blast Match",
    featuredText:
      "Aktif geliştirme sürecindeki match puzzle prototipi. Level dengesi, görsel kalite ve mobil oynanış akışı düzenli olarak iyileştiriliyor.",
    stats: [
      ["11+", "Oyun ve araç"],
      ["Unity/C#", "Ana teknoloji"],
      ["Google Play", "Android yayın akışı"],
    ],
    aboutTitle: "Mobil oyunları prototipten yayın kalitesine taşımaya odaklanıyorum.",
    aboutText:
      "Junior Unity Game Developer olarak mobil puzzle ve casual oyunlarda gameplay sistemleri, level logic, UI akışı, object pooling, event-driven mimari ve Android build hazırlığı üzerinde çalışıyorum. ABD merkezli bir müşteri için geliştirdiğim mobil puzzle oyununda prototipten Android yayınına kadar süreci üstlendim.",
    experienceTitle: "Deneyim",
    experience: [
      {
        role: "Jr. Game Developer",
        place: "Virtual Projects",
        date: "2025 - 2026",
      },
      {
        role: "Intern Game Developer",
        place: "Ice Frost",
        date: "2024",
      },
    ],
    highlights: [
      "OOP/SOLID ve modüler Unity mimarisi",
      "Object Pooling, ScriptableObject ve event-driven sistemler",
      "DOTween, Zenject, Unity Profiler ve Android build pipeline",
      "SDK entegrasyonu, Firebase Analytics ve Google Play Console",
      "Game feel, haptic, audio, VFX ve UI polish",
    ],
    playTitle: "Google Play",
    playText:
      "Fill The Block Google Play üzerinde konumlandırılan mobil puzzle projesi. Android optimizasyonu, SDK entegrasyonu, Firebase Analytics, reklam altyapısı, performans ve mağaza beklentileri ürün akışının parçası.",
    playCta: "Google Play sayfası",
    playWebsite: "Oyun websitesi",
    playPrev: "Önceki oyun",
    playNext: "Sonraki oyun",
    playCards: [
      ["Fill The Block", "Google Play yayında / yayın akışı hazır"],
      ["Android Pipeline", "SDK, Firebase Analytics, reklam ve build akışı"],
      ["Store Ready Polish", "Haptic, audio, particle pooling ve mobil UI"],
    ],
    gameCornerTitle: "Oyun Köşesi",
    gameCornerText: "Portföyü gezerken kısa bir mola vermek isteyenler için sayfanın içine küçük bir canvas oyun koydum.",
    gameCornerBadge: "Mini oyun",
    gameCornerOpen: "Tam ekranda aç",
    projectsTitle: "Projeler",
    projectsText: "Yayımladığım Unity oyunları ve geliştirme araçlarım.",
    featuredGames: "Öne Çıkan Oyunlar",
    developerTools: "Geliştirici Araçları",
    otherProjects: "Diğer Projeler",
    projectFilters: "Diğer projeleri filtrele",
    toolsIntro: "Unity projelerinde geliştirme, inceleme ve test dağıtımı için hazırladığım iki ayrı araç.",
    githubRepository: "GitHub deposu",
    allFilter: "Tümü",
    watchVideo: "Videoyu izle",
    visitProject: "Projeye git",
    githubDetails: "GitHub & detaylar",
    technicalDetails: "Teknik Detaylar",
    googlePlay: "Google Play",
    pendingTitle: "Google Play Durumu",
    pendingText: "Bu oyun için Google Play yayını hazırlık aşamasında.",
    skillsTitle: "Teknik odak",
    skillsText:
      "Kod tarafında ölçeklenebilir mimariyi, oyun tarafında ise hızlı ve tatmin edici mobil deneyimi önceliklendiriyorum.",
    contactTitle: "Yeni oyun, prototip veya freelance iş için konuşalım.",
    contactText:
      "Unity tabanlı mobil oyun geliştirme, level tool üretimi veya mevcut prototipleri yayınlanabilir seviyeye taşıma konusunda yardımcı olabilirim.",
    adminTitle: "Admin ziyaret paneli",
    adminSubtitle: "Shift + A ile acilir. Veriler Supabase backend baglantisi aktifse dolar.",
    adminPassword: "Admin sifresi",
    adminUnlock: "Paneli ac",
    adminRefresh: "Yenile",
    adminToday: "Bugun",
    adminTotal: "Toplam ziyaret",
    adminUnique: "Tekil ziyaretci",
    adminLive: "Son 10 dk aktif",
    adminCvDownloads: "CV indir",
    adminRecent: "Son hareketler",
    adminHourly: "Saatlere gore",
    adminProjects: "Proje tiklamalari",
    adminNoData: "Henuz veri yok.",
    adminNotConfigured: "Analytics endpoint ayari eksik. VITE_STATS_ENDPOINT eklenince panel calisir.",
    footer: "© 2026 Furkan Şengül. Game Developer Portfolio.",
  },
  en: {
    nav: ["About", "Projects", "Google Play", "Game Corner", "Focus", "Contact"],
    language: "TR",
    heroTitle: "Furkan Şengül",
    heroRole: "Mobile Game Developer",
    heroText:
      "I build mobile puzzle and casual games with Unity and C#. My focus is clean architecture, strong game feel, Android performance and release-ready quality.",
    primaryCta: "Explore projects",
    secondaryCta: "Google Play",
    featuredTitle: "Color Blast Match",
    featuredText:
      "An actively developed match puzzle prototype. Level balance, visual quality and mobile gameplay flow are improved continuously.",
    stats: [
      ["11+", "Games and tools"],
      ["Unity/C#", "Core technology"],
      ["Google Play", "Android release flow"],
    ],
    aboutTitle: "I focus on taking mobile games from prototype to release quality.",
    aboutText:
      "I build the systems behind mobile puzzle games, from level logic and UI to object pooling and Android builds. For a US client, I took a spot-the-difference game from prototype to Google Play.",
    experienceTitle: "Experience",
    experience: [
      {
        role: "Jr. Game Developer",
        place: "Virtual Projects",
        date: "2025 - 2026",
      },
      {
        role: "Intern Game Developer",
        place: "Ice Frost",
        date: "2024",
      },
    ],
    highlights: [
      "OOP/SOLID and modular Unity architecture",
      "Object Pooling, ScriptableObject and event-driven systems",
      "DOTween, Zenject, Unity Profiler and Android build pipeline",
      "SDK integration, Firebase Analytics and Google Play Console",
      "Game feel, haptics, audio, VFX and UI polish",
    ],
    playTitle: "Google Play",
    playText:
      "Fill The Block is the mobile puzzle project positioned on Google Play. Android optimization, SDK integration, Firebase Analytics, ad foundations, performance and store expectations are part of the product flow.",
    playCta: "Google Play page",
    playWebsite: "Game website",
    playPrev: "Previous game",
    playNext: "Next game",
    playCards: [
      ["Fill The Block", "Published / release flow ready"],
      ["Android Pipeline", "SDK, Firebase Analytics, ads and build flow"],
      ["Store Ready Polish", "Haptics, audio, particle pooling and mobile UI"],
    ],
    gameCornerTitle: "Game Corner",
    gameCornerText: "A small canvas game embedded into the portfolio for visitors who want a quick break while browsing.",
    gameCornerBadge: "Mini game",
    gameCornerOpen: "Open full screen",
    projectsTitle: "Projects",
    projectsText: "My published Unity games and development tools.",
    featuredGames: "Featured Games",
    developerTools: "Developer Tools",
    otherProjects: "Other Projects",
    projectFilters: "Filter other projects",
    toolsIntro: "Two separate tools I built for Unity development, review and test distribution.",
    githubRepository: "GitHub repository",
    allFilter: "All",
    watchVideo: "Watch video",
    visitProject: "Visit project",
    githubDetails: "GitHub & details",
    technicalDetails: "Technical Details",
    googlePlay: "Google Play",
    pendingTitle: "Google Play Status",
    pendingText: "This game is currently being prepared for Google Play release.",
    skillsTitle: "Technical focus",
    skillsText:
      "On the code side I prioritize scalable architecture; on the game side I prioritize fast and satisfying mobile play.",
    contactTitle: "Let’s talk about a new game, prototype or freelance build.",
    contactText:
      "I can help with Unity-based mobile game development, level tooling or taking an existing prototype closer to release quality.",
    adminTitle: "Admin visitor panel",
    adminSubtitle: "Opens with Shift + A. Data appears when the Supabase backend is configured.",
    adminPassword: "Admin password",
    adminUnlock: "Unlock panel",
    adminRefresh: "Refresh",
    adminToday: "Today",
    adminTotal: "Total visits",
    adminUnique: "Unique visitors",
    adminLive: "Active last 10m",
    adminCvDownloads: "CV downloads",
    adminRecent: "Recent activity",
    adminHourly: "By hour",
    adminProjects: "Project clicks",
    adminNoData: "No data yet.",
    adminNotConfigured: "Analytics endpoint is missing. Add VITE_STATS_ENDPOINT to enable the panel.",
    footer: "© 2026 Furkan Şengül. Game Developer Portfolio.",
  },
};

const projects = [
  {
    id: "tile-voyage",
    title: "Tile Voyage",
    status: { tr: "Android · Dahili test", en: "Android · Internal testing" },
    video: "tile-voyage-play.mp4",
    videoLabel: {tr:"Oynanışı izle · 1:33",en:"Watch gameplay · 1:33"},
    walkthrough: {video:"tile-voyage-trailer.mp4", title:"Tile Voyage", image:"tile-voyage-cover.jpg", videoLabel:{tr:"Fragmanı izle",en:"Watch trailer"},videoNote:{tr:"25 saniyelik fragman. Güncel oyun ekranları aşağıda.",en:"25-second trailer. Latest game screens below."}},
    description: {
      tr: "Tepside tek yer kaldı. İki taşa peş peşe dokunursan hangisi gider? Unity’de bu kararı dokunma anında vererek animasyon sürerken de oyunu akıcı tuttum. 30 bölüm ve altı ada boyunca oyuncu her hamlede hangi taşın altını açacağını seçiyor.",
      en: "One slot left. Tap two tiles in quick succession. Which one gets it? I reserve the slot on touch so the player can keep moving during animations. Across 30 levels and six islands, each move changes which tiles the player can uncover next.",
    },
    image: "tile-voyage-level25.jpg",
    previewStart: 2,
    gallery: ["level25", "combo", "captain", "home", "daily", "islands", "diver", "ship", "board", "last-slot", "win", "reward"].map(name => `tile-voyage-${name}.jpg`),
    captions: {
      tr: ["25. bölüm · Katmanlı tahta", "Peş peşe eşleşmeler", "Korsan kaptan", "Ana menü", "Deniz feneri rotası", "Ada koleksiyonu", "Dalgıç kaptan", "Korsan teknesiyle yolculuk", "Günlük bulmaca", "Tepside son bir yer", "Yeni ada keşfi", "Ada ödülü"],
      en: ["Level 25 · Layered tiles", "Consecutive matches", "Pirate captain", "Home deck", "Lighthouse route", "Island collection", "Diver captain", "Setting sail", "Daily puzzle", "One slot left", "Island discovered", "Island reward"],
    },
    videoNote: { tr: "Kaptan seçimi, günlük rota ve 25. bölümün tamamı. Unity’de otomatik oynanış kaydı.", en: "Captain selection, the daily route and all of Level 25. Automated gameplay captured in Unity." },
    tags: ["Unity", "C#", "Android", "Level Design"],
    category: "Puzzle",
    accent: "#0d9488",
  },
  {
    id: "sgl-game-studio-base",
    title: "SGL Game Studio Base",
    status: { tr: "Açık kaynak", en: "Open source" },
    description: {
      tr: "Yeni oyunlara Project Manager ile başlıyorum. 14 Codex becerisi, Second Brain’de kayıtlı yedi dersten ilgili olanı tasarım ve kod görüşmelerine taşıyor. Örneğin Tile Voyage’da aynı ikonlu taşları nasıl ayırdığımız, yeni bir kart oyununda iki özdeş kartı ayrı izlemek için başlangıç noktası oluyor.",
      en: "I start each game with Project Manager. Across 14 Codex skills, Second Brain brings seven reviewed lessons into design and engineering discussions. For example, the way Tile Voyage tracks tiles with matching icons suggests how to keep two identical cards distinct in a new game.",
    },
    image: "sgl-game-studio-base.svg",
    evidenceImage: "sgl-test-scenes.jpg",
    evidenceAlt: {
      tr: "Aynı Tile Match tahtasında üç farklı taş yüzeyi",
      en: "Three tile finishes on the same Tile Match board",
    },
    video: "sgl-test-scenes.mp4",
    videoLabel: { tr: "A/B/C testini izle", en: "Watch the A/B/C test" },
    videoNote: {
      tr: "Unity kaydı · 13 sn · Sessiz. Dokunma ve dizilme için B, çarpma ve aydınlanma için A seçildi. Seçimler test sahnesine ait.",
      en: "Unity capture · 13 s · Silent. I chose B for taps and board entrance, A for impacts and the unlock fade. These are test scene selections.",
    },
    walkthrough: {
      evidenceImage: "sgl-studio-plan-13.png",
      video: "sgl-studio-plan-13.mp4",
      subtitles: { tr: "sgl-studio-plan-13.tr.vtt", en: "sgl-studio-plan-13.en.vtt" },
      videoLabel: { tr: "Örnek akışı izle", en: "Watch the walkthrough" },
      videoNote: {
        tr: "Gece Postası örneğinde bir tasarım kararının nasıl test edileceğini gösteriyorum. Son bölümde iki yerel projedeki gerçek kurulum kontrolleri var. İngilizce anlatım, Türkçe altyazı.",
        en: "An illustrated example follows one design decision in Night Shift Courier through to a test case. The final section shows actual installation checks from two local projects.",
      },
    },
    tags: ["Unity", "Codex", "Second Brain", "OpenGame MCP", "MIT"],
    category: "Tools",
    accent: "#a78bfa",
    github: "https://github.com/eFurkanSngl/SGL-Game-Studio-Base",
  },
  {
    id: "sgl-unity-ci-cd",
    title: "CI/CD Pipeline",
    status: { tr: "Deneysel", en: "Experimental" },
    description: {
      tr: "Android için Unity EditMode testleri, APK/AAB derleme ve Google Play Internal Testing adımlarını tasarladım. Gerçek derleme ve mağaza teslimi henüz doğrulanmadı. iOS ve TestFlight bu sürümde yok.",
      en: "I designed a Unity pipeline for Android EditMode tests, APK/AAB builds and Google Play Internal Testing. Real builds and store delivery remain unverified. iOS and TestFlight are not in this revision.",
    },
    image: "sgl-unity-cicd.svg",
    video: "sgl-ci-source-walkthrough.mp4",
    videoLabel: { tr: "İş akışı incelemesini izle", en: "Watch workflow walkthrough" },
    videoNote: {
      tr: "Kaynak kod ve yerel kontroller. Çalışmış bir Actions derlemesi veya mağaza teslimi gösterilmiyor.",
      en: "Source code and local checks. Does not show a completed Actions build or store delivery.",
    },
    tags: ["Unity", "GitHub Actions", "GameCI", "Fastlane"],
    category: "Tools",
    accent: "#f97316",
    github: "https://github.com/eFurkanSngl/SGL-Unity-CI-CD",
  },

  {
    id: "car-stack",
    title: "Car Stack",
    status: { tr: "Google Play'de", en: "Available on Google Play" },
    description: {
      tr: "Renkli arabaları eşleştirip şeritleri temizlemeye dayalı mobil puzzle oyunu. Hamle planlama, lane düzeni, booster sistemi, level progression ve yayın öncesi mobil polish akışları içerir.",
      en: "A mobile puzzle game about matching colorful cars and clearing lanes, featuring move planning, lane layouts, boosters, level progression and release-ready mobile polish.",
    },
    image: "CarStack-Store-01.png",
    video: "CarStack-Gameplay.mp4",
    gallery: [
      "CarStack-GamePage-2.png",
      "CarStack-Store-01.png",
      "CarStack-Store-03.png",
      "CarStack-Store-06.png",
      "CarStack-page-4.png",
      "CarStack-page-5.png",
      "CarStack-page-6.png",
      "CarStack-page-8.png",
      "CarStack-page-9.png",
    ],
    tags: ["Unity", "C#", "Mobile Puzzle", "Google Play"],
    category: "Puzzle",
    accent: "#1689f5",
    googlePlay: "https://play.google.com/store/apps/details?id=com.sglgames.carstack",
  },
  {
    id: "color-blast-match",
    title: "Color Blast Match",
    status: { tr: "Aktif prototip", en: "Active prototype" },
    description: {
      tr: "Match puzzle prototipi. Level dengesi, görsel kalite, mobile game feel ve yayınlanabilir sistem akışı üzerinde aktif geliştirme sürüyor.",
      en: "A match puzzle prototype with active work on level balance, visual quality, mobile game feel and release-ready systems.",
    },
    image: "ColorBlastMatch.webp",
    previewVideo: "ColorBlastMatchHero.mp4",
    video: "ColorBlastMatchHero.mp4",
    tags: ["Unity", "C#", "Match Puzzle", "Mobile"],
    category: "Puzzle",
    accent: "#23d3b2",
    googlePending: true,
  },
  {
    id: "level-generator",
    title: "Puzzle Generator",
    status: { tr: "Unity Editor aracı", en: "Unity Editor tool" },
    description: {
      tr: "Unity Editor içinde çalışan, grid tabanlı hücre ve obstacle yerleşimiyle level prefab ve level data üretimini hızlandıran özel araç.",
      en: "A custom Unity Editor tool that accelerates grid-based cell, obstacle, level prefab and level data production.",
    },
    image: "LevelGenerator.png",
    tags: ["Unity", "C#", "Editor Tool", "Automation"],
    category: "Tooling",
    accent: "#f6b73c",
    github: "https://github.com/eFurkanSngl/colorblastmatch-level-generator",
  },
  {
    id: "unity-level-generator",
    title: "Unity Level Generator",
    status: { tr: "UPM Editor aracı", en: "UPM Editor tool" },
    description: {
      tr: "Odin TableMatrix ile renk tabanlı lane/grid seviyeleri görsel düzenleyen Unity Editor aracı. GridX/GridY, canlı renk bütçesi, validasyon, auto-fill, Undo ve LevelData ScriptableObject'e kayıt akışı içerir.",
      en: "A Unity Editor level authoring tool for color-based lane/grid puzzles. It uses Odin TableMatrix, GridX/GridY editing, live color budgets, validation, auto-fill, Undo and LevelData ScriptableObject saving.",
    },
    image: "UnityLevelGenerator.gif",
    tags: ["Unity", "C#", "Odin", "ScriptableObject"],
    category: "Tooling",
    accent: "#f6b73c",
    github: "https://github.com/eFurkanSngl/Unity-Level-Generator",
  },
  {
    id: "unity-folder-forge",
    title: "Unity Folder Forge",
    status: { tr: "Unity Editor paketi", en: "Unity Editor package" },
    description: {
      tr: "Unity Editor içinde hızlı proje klasör yapısı oluşturan Tools paneli. Seçili ana klasöre alt klasör ekleme, Scripts/Sprites presetleri ve root path kontrolü sunar.",
      en: "A Unity Editor Tools panel for quickly creating project folder structures, with selected-folder subfolders, Scripts/Sprites presets and root path control.",
    },
    image: "UnityFolderForge.png",
    video: "UnityFolderForge-demo.mp4",
    tags: ["Unity", "C#", "Editor Tool", "UPM"],
    category: "Tooling",
    accent: "#7dd3fc",
    github: "https://github.com/eFurkanSngl/Unity-Folder-Forge",
  },
  {
    id: "fill-the-block",
    title: "Fill The Blocks",
    status: { tr: "Google Play’de", en: "Available on Google Play" },
    description: {
      tr: "Grid tabanlı mobil puzzle oyunu. ScriptableObject data akışı, object pooling, localized grid validation, particle pooling, audio/haptic servisleri ve Google Play süreci içerir.",
      en: "A grid-based mobile puzzle game with ScriptableObject data flow, object pooling, localized grid validation, particle pooling, audio/haptic services and Google Play workflow.",
    },
    image: "FTB.png",
    tags: ["Unity", "C#", "Google Play", "Performance"],
    category: "Released",
    accent: "#ff6b5f",
    play: "https://mellifluous-faloodeh-fbbf29.netlify.app/#game",
    googlePlay: "https://play.google.com/store/apps/details?id=com.SGLGAMES.FillTheBlocks",
  },
  {
    id: "find-the-differences",
    title: "DoubleTake",
    status: { tr: "Freelance client işi", en: "Freelance client work" },
    description: {
      tr: "AI kişiselleştirme akışı olan 2D fark bulma oyunu. Difference detection, hint/lives sistemi, player progression, coin economy ve IAP-ready store yapısı geliştirildi.",
      en: "A 2D spot-the-difference game with AI personalization, difference detection, hint/lives systems, player progression, coin economy and IAP-ready store structure.",
    },
    image: "FDTH.png",
    video: "GAmePlayVideos.mp4",
    tags: ["Unity", "C#", "AI Flow", "Client"],
    category: "Client",
    accent: "#5cc8ff",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.drawtopia.doubletake",
  },
  {
    id: "block-sort",
    title: "Block Sort",
    status: { tr: "Virtual Projects", en: "Virtual Projects" },
    description: {
      tr: "Renkli blokları doğru sırayla eşleştirme ve zincirleme reaksiyon oluşturma üzerine kurulu tekrar oynanabilir puzzle deneyimi.",
      en: "A replayable puzzle experience built around sorting colorful blocks, matching colors and creating chain reactions.",
    },
    image: "blocksortss.png",
    video: "Block Sort.mp4",
    tags: ["Unity", "C#", "Sorting", "Casual"],
    category: "Puzzle",
    accent: "#a9e44d",
  },
  {
    id: "royal-match-clone",
    title: "Royal Match Clone",
    status: { tr: "Match-3 clone", en: "Match-3 clone" },
    description: {
      tr: "Match-3 core, L/T/2x2 shape detection, rocket, bomb, light bomb, propeller ve obstacle sistemi içeren modular prototip.",
      en: "A modular prototype with Match-3 core, L/T/2x2 shape detection, rockets, bombs, light bomb, propeller and obstacle systems.",
    },
    image: "RoyalMatch.png",
    video: "royal-match-video.mp4",
    tags: ["Unity", "Zenject", "Object Pooling", "DOTween"],
    category: "Puzzle",
    accent: "#d9b563",
    github: "https://github.com/eFurkanSngl/Royal-Match-Clone",
  },
  {
    id: "this-is-blast",
    title: "This is Blast Clone",
    status: { tr: "Tap-to-blast", en: "Tap-to-blast" },
    description: {
      tr: "Zenject SignalBus, ScriptableObject grid data, object pooling ve güçlü squash/push feedback ile GC allocation azaltımına odaklanan prototip.",
      en: "A prototype focused on Zenject SignalBus, ScriptableObject grid data, object pooling, squash/push feedback and reduced GC allocations.",
    },
    image: "ThisIsBlast.png",
    video: "ThisIsBlastVideo.mp4",
    tags: ["Unity", "SignalBus", "Performance", "Game Feel"],
    category: "Puzzle",
    accent: "#ff7f87",
    github: "https://github.com/eFurkanSngl/This-is-Blast-Clone-VP",
  },
  {
    id: "funny-match",
    title: "Funny Match",
    status: { tr: "Match-2", en: "Match-2" },
    description: {
      tr: "UnityEvent/UnityAction ile gevşek bağlı gameplay iletişimi, responsive Safe Area UI, SFX/Music kontrolü ve PlayerPrefs kalıcılığı.",
      en: "A match game with UnityEvent/UnityAction communication, responsive Safe Area UI, SFX/Music controls and PlayerPrefs persistence.",
    },
    image: "Funny.png",
    video: "Funny Match.mp4",
    tags: ["Unity", "C#", "Match-2", "UI Polish"],
    category: "Casual",
    accent: "#ff9f43",
    googlePending: true,
  },
  {
    id: "flip-it",
    title: "Flip It",
    status: { tr: "Itch.io", en: "Itch.io" },
    description: {
      tr: "Solo geliştirilen hafıza oyunu. OOP/SOLID mimari, central GameManager flow, genişleyebilir power-up sistemi ve adaptive UI içerir.",
      en: "A solo-developed memory game with OOP/SOLID architecture, central GameManager flow, extensible power-up system and adaptive UI.",
    },
    image: "FliptIt.png",
    tags: ["Unity", "OOP/SOLID", "Power-Up", "Puzzle"],
    category: "Puzzle",
    accent: "#c084fc",
    play: "https://frknsngl.itch.io/flip-it",
    github: "https://github.com/eFurkanSngl/FlipIt-",
  },
  {
    id: "dino-run",
    title: "Dino Run",
    status: { tr: "Endless runner", en: "Endless runner" },
    description: {
      tr: "Dinamik zorluk, engel çeşitliliği ve yüksek hızlı sonsuz koşu akışı üzerine kurulu arcade oyun.",
      en: "An arcade endless runner built around dynamic difficulty, varied obstacles and high-speed movement.",
    },
    image: "DinoRun.png",
    tags: ["Unity", "C#", "Runner", "Arcade"],
    category: "Casual",
    accent: "#65d68b",
    play: "https://frknsngl.itch.io/dino-run-dino",
    github: "https://github.com/eFurkanSngl/Dino-Run-Game",
  },
  {
    id: "ocean-blast",
    title: "OceanBlast",
    status: { tr: "Match & launch", en: "Match & launch" },
    description: {
      tr: "3D match & launch puzzle sistemi. Grid tabanlı color matching, launcher mechanics, merge yapısı, Zenject SignalBus ve ScriptableObject level data.",
      en: "A 3D match and launch puzzle system with grid color matching, launcher mechanics, merge systems, Zenject SignalBus and ScriptableObject level data.",
    },
    image: "OceanBlast.png",
    video: "OceanBlast.mp4",
    tags: ["Unity", "3D Puzzle", "Zenject", "Grid"],
    category: "Puzzle",
    accent: "#30d5c8",
    github: "https://github.com/eFurkanSngl/OceanBlast",
  },
];

const googlePlayProjects = [
  {
    id: "fill-the-block",
    title: "Fill The Block",
    image: "FTB.png",
    description: {
      tr: "Fill The Block Google Play uzerinde konumlandirilan mobil puzzle projesi. Android optimizasyonu, SDK entegrasyonu, Firebase Analytics, reklam altyapisi, performans ve magaza beklentileri urun akisinin parcasi.",
      en: "Fill The Block is the mobile puzzle project positioned on Google Play. Android optimization, SDK integration, Firebase Analytics, ad foundations, performance and store expectations are part of the product flow.",
    },
    cards: {
      tr: [
        ["Fill The Block", "Google Play yayinda / yayin akisi hazir"],
        ["Android Pipeline", "SDK, Firebase Analytics, reklam ve build akisi"],
        ["Store Ready Polish", "Haptic, audio, particle pooling ve mobil UI"],
      ],
      en: [
        ["Fill The Block", "Published / release flow ready"],
        ["Android Pipeline", "SDK, Firebase Analytics, ads and build flow"],
        ["Store Ready Polish", "Haptics, audio, particle pooling and mobile UI"],
      ],
    },
    googlePlay: "https://play.google.com/store/apps/details?id=com.SGLGAMES.FillTheBlocks",
    website: "https://mellifluous-faloodeh-fbbf29.netlify.app/",
  },
  {
    id: "doubletake",
    title: "DoubleTake",
    image: "FDTH.png",
    description: {
      tr: "DoubleTake, dikkat ve gozlem odakli mobil fark bulma oyunu. Yapay zeka destekli icerik akisiyla seviye cesitliligi, progression ve monetization taraflarinda gelistirme suruyor.",
      en: "DoubleTake is a mobile spot-the-difference game focused on attention and observation. Development continues on AI-assisted content flow, level variety, progression and monetization.",
    },
    cards: {
      tr: [
        ["DoubleTake", "Google Play yayininda"],
        ["Core Gameplay", "Difference detection, hint/lives sistemi"],
        ["Progression", "Coin economy, level flow ve IAP-ready store"],
      ],
      en: [
        ["DoubleTake", "Published on Google Play"],
        ["Core Gameplay", "Difference detection and hint/lives systems"],
        ["Progression", "Coin economy, level flow and IAP-ready store"],
      ],
    },
    googlePlay: "https://play.google.com/store/apps/details?id=com.drawtopia.doubletake",
  },
];

const focusItems = [
  {
    icon: Layers3,
    title: "Scalable Architecture",
    text: {
      tr: "OOP/SOLID, event-driven yapı, ScriptableObject data akışı ve modüler gameplay sistemleriyle genişleyebilir kod tabanı kurarım.",
      en: "I build extensible codebases with OOP/SOLID, event-driven structures, ScriptableObject data flow and modular gameplay systems.",
    },
  },
  {
    icon: Zap,
    title: "Performance & Pooling",
    text: {
      tr: "Object Pooling, GC azaltımı, localized validation, Unity Profiler ve Android optimizasyonu ile mobil stabiliteyi güçlendiririm.",
      en: "I improve mobile stability through Object Pooling, reduced GC allocations, localized validation, Unity Profiler and Android optimization.",
    },
  },
  {
    icon: Sparkles,
    title: "Game Feel & Polish",
    text: {
      tr: "DOTween animasyonları, camera feedback, haptic, SFX, particle pooling ve UI transition ile oyuna daha canlı bir his kazandırırım.",
      en: "I improve feel through DOTween animation, camera feedback, haptics, SFX, particle pooling and UI transitions.",
    },
  },
];

const featuredGameIds = ["tile-voyage", "car-stack", "fill-the-block"];
const developerToolIds = ["sgl-game-studio-base", "sgl-unity-ci-cd"];
const otherProjects = projects.filter(({ id }) => !featuredGameIds.includes(id) && !developerToolIds.includes(id));
const projectById = new Map(projects.map((project) => [project.id, project]));

const projectOrder = [
  "unity-level-generator",
  "color-blast-match",
  "level-generator",
  "unity-folder-forge",
  "find-the-differences",
  "block-sort",
  "this-is-blast",
  "royal-match-clone",
  "funny-match",
  "flip-it",
  "dino-run",
  "ocean-blast",
];

const showcaseGames = [
  { id: "tile-voyage", loop: "voyage-loop.mp4", poster: "tile-voyage.webp" },
  { id: "car-stack", loop: "car-stack-loop.mp4", poster: "car-stack-preview.webp" },
  { id: "color-blast-match", loop: "color-blast-loop.mp4", poster: "ColorBlastMatch.webp" },
].map((game) => ({ ...game, project: projects.find((project) => project.id === game.id) }));

function asset(name) {
  return `${import.meta.env.BASE_URL}${encodeURI(name)}`;
}

function readmeLink(url) {
  return `${url}#readme`;
}

function App() {
  const [lang, setLang] = useState("tr");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showWorkshop, setShowWorkshop] = useState(false);
  const [video, setVideo] = useState(null);
  const [pendingOpen, setPendingOpen] = useState(false);
  const [playIndex, setPlayIndex] = useState(0);
  const [adminOpen, setAdminOpen] = useState(false);
  const visitTracked = useRef(false);
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (visitTracked.current) {
      return;
    }

    visitTracked.current = true;
    recordVisit();
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.shiftKey && event.key.toLowerCase() === "a") {
        event.preventDefault();
        setAdminOpen(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filters = useMemo(
    () => ["All", ...Array.from(new Set(otherProjects.map((project) => project.category)))],
    [],
  );

  const filteredProjects = useMemo(() => {
    const scopedProjects =
      activeFilter === "All"
        ? otherProjects
        : otherProjects.filter((project) => project.category === activeFilter);

    return [...scopedProjects].sort(
      (first, second) => projectOrder.indexOf(first.id) - projectOrder.indexOf(second.id),
    );
  }, [activeFilter]);

  const renderProjectCard = (project) => (
    <ProjectCard
      key={project.id}
      lang={lang}
      project={project}
      t={t}
      onOpenVideo={(clip = project) => {
        recordPortfolioEvent(clip.video ? "video_open" : "project_click", { projectId: project.id, label: clip.title });
        setVideo(clip);
      }}
      onOpenPending={() => setPendingOpen(true)}
      onTrackEvent={recordPortfolioEvent}
    />
  );
  const activePlayProject = googlePlayProjects[playIndex];
  const onPrevPlay = () => {
    setPlayIndex((current) => (current - 1 + googlePlayProjects.length) % googlePlayProjects.length);
  };
  const onNextPlay = () => {
    setPlayIndex((current) => (current + 1) % googlePlayProjects.length);
  };

  const trackExternal = (label, projectId = "") => {
    recordPortfolioEvent("external_click", { label, projectId });
  };

  return (
    <main className="site-shell">
      <Header t={t} onToggleLang={() => setLang(lang === "tr" ? "en" : "tr")} />

      <section className="hero" id="top">
        <div className="hero__copy">
          <p className="hero-role">{lang === "tr" ? "Mobil oyun geliştiricisi" : "Mobile game developer"}</p>
          <h1><span>Enes Furkan</span> <span>Şengül</span></h1>
          <p className="hero__text">{lang === "tr"
            ? "Unity ve C# ile bulmaca oyunları geliştiriyorum. Oyun tahtalarını, bölüm tasarım araçlarını ve Android derlemelerini hazırlayan otomasyonu yazıyorum."
            : "I make puzzle games in Unity and C#. I build the boards players solve, the tools I use to design levels, and the pipeline that builds the Android games."}</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#projects">{t.primaryCta} <ArrowDown size={18} aria-hidden="true" /></a>
            <button type="button" className="workshop-switch" aria-pressed={showWorkshop} aria-controls="showcase" onClick={() => setShowWorkshop(!showWorkshop)}>
              {showWorkshop ? (lang === "tr" ? "Oyunlara dön" : "Back to games") : (lang === "tr" ? "3D atölyeyi aç" : "Open 3D workshop")}
            </button>
          </div>
        </div>
        <div className="hero-art" id="showcase">
          {showWorkshop ? (
            <Suspense fallback={<div className="scene-loading">{lang === "tr" ? "Atölye yükleniyor…" : "Loading workshop…"}</div>}>
              <WorkshopScene lang={lang} />
            </Suspense>
          ) : (
            <GameShowcase lang={lang} onDetails={() => setActiveFilter("All")} onWatch={(project) => {
              recordPortfolioEvent("video_open", { projectId: project.id, label: project.title });
              setVideo(project);
            }} />
          )}
        </div>
      </section>

      <section className="section section--projects" id="projects">
        <header className="section__heading">
          <div>
            <h2>{t.projectsTitle}</h2>
            <p>{t.projectsText}</p>
          </div>
        </header>
        <div className="project-groups">
          <section className="project-group" aria-labelledby="featured-games-title">
            <h3 id="featured-games-title">{t.featuredGames}</h3>
            <div className="project-grid">
              {featuredGameIds.map((id) => renderProjectCard(projectById.get(id)))}
            </div>
          </section>
          <section className="project-group project-group--tools" id="developer-tools" aria-labelledby="developer-tools-title">
            <h3 id="developer-tools-title">{t.developerTools}</h3>
            <p>{t.toolsIntro}</p>
            <div className="project-grid">
              {developerToolIds.map((id) => renderProjectCard(projectById.get(id)))}
            </div>
          </section>
          <section className="project-group" aria-labelledby="other-projects-title">
            <div className="project-group__head">
              <h3 id="other-projects-title">{t.otherProjects}</h3>
              <div className="filters" role="group" aria-label={t.projectFilters}>
                {filters.map((filter) => (
                  <button
                    className={activeFilter === filter ? "filter is-active" : "filter"}
                    aria-pressed={activeFilter === filter}
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    type="button"
                  >
                    {filter === "All" ? t.allFilter : filter}
                  </button>
                ))}
              </div>
            </div>
            <div className="project-grid" key={activeFilter}>
              {filteredProjects.map(renderProjectCard)}
            </div>
          </section>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="about__content">
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>
          <div className="about__highlights">
            {t.highlights.map((item) => (
              <span key={item}>
                <ShieldCheck size={16} />
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="timeline">
          <h3>{t.experienceTitle}</h3>
          {t.experience.map((item) => (
            <article key={`${item.role}-${item.place}`}>
              <span>{item.date}</span>
              <h4>{item.role}</h4>
              <strong>{item.place}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="google-play" id="google-play">
        <div className="google-play__media">
          <img key={activePlayProject.id || activePlayProject.title} src={asset(activePlayProject.image)} alt={activePlayProject.title} />
          <div className="store-badge">
            <Store size={18} />
            Google Play
          </div>
          <button className="play-nav play-nav--prev" type="button" onClick={onPrevPlay} aria-label={t.playPrev}>
            <ChevronLeft size={18} />
          </button>
          <button className="play-nav play-nav--next" type="button" onClick={onNextPlay} aria-label={t.playNext}>
            <ChevronRight size={18} />
          </button>
        </div>
        <div className="google-play__content">
          <Store size={28} />
          <h2>{t.playTitle}</h2>
          <h3 className="google-play__game-title">{activePlayProject.title}</h3>
          <p>{activePlayProject.description[lang]}</p>
          <div className="play-card-row">
            {activePlayProject.cards[lang].map(([title, text]) => (
              <div key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            ))}
          </div>
          <div className="hero__actions">
            <a
              className="button button--store"
              href={activePlayProject.googlePlay}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackExternal(`${activePlayProject.title} Google Play`, activePlayProject.id)}
            >
              <Store size={18} />
              {t.playCta}
            </a>
            {activePlayProject.website && (
              <a
                className="button button--ghost"
                href={activePlayProject.website}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackExternal(`${activePlayProject.title} website`, activePlayProject.id)}
              >
                <Globe2 size={18} />
                {t.playWebsite}
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="section game-corner" id="game-corner">
        <div className="section__heading game-corner__heading">
          <div>
            <h2>{t.gameCornerTitle}</h2>
            <p>{t.gameCornerText}</p>
          </div>
          <span className="game-corner__badge">
            <Gamepad2 size={18} />
            {t.gameCornerBadge}
          </span>
        </div>
        <div className="game-corner__frame">
          <iframe
            title="Wiggle Out mini game"
            src={asset("wiggle-out.html")}
            loading="lazy"
            allow="autoplay; fullscreen"
          />
        </div>
        <div className="game-corner__actions">
          <a
            className="icon-button"
            href={asset("wiggle-out.html")}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackExternal("Wiggle Out full screen", "wiggle-out")}
          >
            <Play size={16} />
            {t.gameCornerOpen}
          </a>
        </div>
      </section>

      <section className="section focus" id="focus">
        <div className="focus__intro">
          <Cpu size={24} />
          <h2>{t.skillsTitle}</h2>
          <p>{t.skillsText}</p>
          <div className="tool-cloud">
            {[
              "Unity",
              "C#",
              "Zenject",
              "DOTween",
              "Odin",
              "Profiler",
              "SDK",
              "Firebase Analytics",
              "Git",
              "Google Play Console",
              "Unity CI/CD",
              "GitHub Actions",
              "GameCI",
            ].map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
        <div className="focus__grid">
          {focusItems.map((item) => {
            const Icon = item.icon;
            return (
              <article className="focus-card" key={item.title}>
                <Icon size={24} />
                <h3>{item.title}</h3>
                <p>{item.text[lang]}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="cert-strip" aria-label="Certificates and education">
        <div>
          <Award size={22} />
          <span>Unity Essentials Pathway</span>
        </div>
        <div>
          <GraduationCap size={22} />
          <span>Game Developer Certificate / 240h technical training</span>
        </div>
        <div>
          <Wrench size={22} />
          <span>C#, Python, JavaScript basics, SQL fundamentals</span>
        </div>
      </section>

      <section className="contact-band" id="contact">
        <div>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
        </div>
        <div className="contact-actions">
          <a href="mailto:efrknsngl@gmail.com">
            <Mail size={18} />
            Email
          </a>
          <a href="https://github.com/eFurkanSngl?tab=overview" target="_blank" rel="noreferrer">
            <Github size={18} />
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/efurkansengull/" target="_blank" rel="noreferrer">
            <Linkedin size={18} />
            LinkedIn
          </a>
        </div>
      </section>

      <footer>{t.footer}</footer>

      {video && <VideoModal project={video} lang={lang} t={t} onClose={() => setVideo(null)} />}
      {pendingOpen && <PendingModal t={t} onClose={() => setPendingOpen(false)} />}
      {adminOpen && <AdminModal t={t} onClose={() => setAdminOpen(false)} />}
    </main>
  );
}

function GameShowcase({ lang, onDetails, onWatch }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const videoRef = useRef(null);
  const stageRef = useRef(null);
  const game = showcaseGames[index];
  const tr = lang === "tr";

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(preference.matches);
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const clip = videoRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (paused || !entry.isIntersecting) clip.pause();
      else clip.play().catch(() => { if (videoRef.current === clip && clip.paused) setPaused(true); });
    });
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, [index, paused]);

  return (
    <div className={`reel reel--${game.id}`} ref={stageRef}>
      <div className="reel__stage" key={game.id}>
        <div className="reel__tracks" aria-hidden="true"><i /><i /><i /></div>
        <div className="reel__device">
          <video ref={videoRef} muted playsInline loop poster={asset(game.poster)} preload="none"
            aria-label={tr ? `${game.project.title} oynanış önizlemesi` : `${game.project.title} gameplay preview`} src={asset(game.loop)} />
        </div>
        <div className="reel__caption" aria-live="polite">
          <span>{game.project.status[lang]}</span>
          <h2>{game.project.title}</h2>
          <button type="button" onClick={() => onWatch(game.project)}><Play size={15} fill="currentColor" />{game.project.videoLabel?.[lang] ?? (tr ? "Oynanışı izle" : "Watch gameplay")}</button>
        </div>
        <button className="reel__pause" type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? (tr ? "Önizlemeyi oynat" : "Play preview") : (tr ? "Önizlemeyi duraklat" : "Pause preview")}>
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
      </div>
      <div className="reel__controls">
        <div className="reel__picks" aria-label={tr ? "Oyun seçimi" : "Game selection"}>
          {showcaseGames.map((entry, i) => <button key={entry.id} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
            <span aria-hidden="true" />{entry.project.title}
          </button>)}
        </div>
        <a href={`#project-${game.id}`} onClick={onDetails} aria-label={tr ? `${game.project.title} proje detayları` : `${game.project.title} project details`}><ArrowUpRight size={23} /></a>
      </div>
    </div>
  );
}

function Header({ onToggleLang, t }) {
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Portfolio home">
        <img src={asset("My Photo.jpg")} alt="Furkan Şengül" />
        <span>
          <strong>Furkan</strong>
          <small>Unity Developer</small>
        </span>
      </a>

      <nav aria-label="Primary navigation">
        <a href="#about">{t.nav[0]}</a>
        <a href="#projects">{t.nav[1]}</a>
        <a href="#google-play">{t.nav[2]}</a>
        <a href="#game-corner">{t.nav[3]}</a>
        <a href="#focus">{t.nav[4]}</a>
        <a href="#contact">{t.nav[5]}</a>
      </nav>

      <button className="language-button" onClick={onToggleLang} type="button" aria-label="Change language">
        <Languages size={17} />
        {t.language}
      </button>
    </header>
  );
}

function ReleaseDiagram({ lang }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const steps = [
    [FlaskConical, "EditMode", lang === "tr" ? "Unity testleri" : "Unity tests"],
    [Package, "Android", lang === "tr" ? "AAB derlemesi" : "AAB build"],
    [Upload, "Google Play", "Internal Testing"],
  ];
  return (
    <ol ref={ref} className={`release-path${visible ? " in-view" : ""}`} aria-label={lang === "tr" ? "Android test dağıtımı" : "Android test distribution"}>
      {steps.map(([Icon, title, detail], i) => (
        <li key={title} style={{ "--step": i }}>
          <span><Icon size={24} aria-hidden="true" /></span>
          <strong>{title}</strong><small>{detail}</small>
        </li>
      ))}
    </ol>
  );
}

function StudioWorkflowGraphic({ lang }) {
  const stages = lang === "tr"
    ? [[Code2, "Geliştir"], [ShieldCheck, "İncele"], [FlaskConical, "Test et"]]
    : [[Code2, "Develop"], [ShieldCheck, "Review"], [FlaskConical, "Test"]];
  return (
    <div className="studio-workflow" aria-hidden="true">
      <div className="studio-workflow__steps">
        {stages.map(([Icon, label]) => (
          <span key={label}><Icon size={25} /><strong>{label}</strong></span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ lang, onOpenPending, onOpenVideo, onTrackEvent, project, t }) {
  const trackProjectClick = (label) => {
    onTrackEvent("project_click", { projectId: project.id, label });
  };

  return (
    <article className="project-card" id={`project-${project.id}`}>
      <div className="project-card__media">
        {project.gallery && (!project.video || project.id === "tile-voyage")
          ? <div className="voyage-preview">{project.gallery.slice(project.previewStart ?? 0, (project.previewStart ?? 0) + 3).map((src, index) => (
              <img key={src} src={asset(src)} alt={project.captions[lang][(project.previewStart ?? 0) + index]} loading="lazy" />
            ))}</div>
          : project.id === "sgl-unity-ci-cd"
          ? <ReleaseDiagram lang={lang} />
          : project.id === "sgl-game-studio-base" && !project.evidenceImage
            ? <StudioWorkflowGraphic lang={lang} />
            : <img src={asset(project.evidenceImage ?? project.image)} alt={project.evidenceAlt?.[lang] ?? project.title} loading="lazy" decoding="async" />}
        <span className="project-card__status">{project.status[lang]}</span>
      </div>
      <div className="project-card__body">
        <div>
          <h3>{project.title}</h3>
          <p>{project.description[lang]}</p>
        </div>
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        {project.id === "tile-voyage" && <div className="voyage-stores">
          {["Google Play", "App Store"].map(name => <button key={name} type="button" disabled>
            <strong>{name}</strong><small>{lang === "tr" ? "Hazırlanıyor" : "Coming soon"}</small>
          </button>)}
        </div>}
        <div className="project-card__actions">
          {project.id === "tile-voyage" && <a className="icon-button" onClick={() => trackProjectClick("architecture")} href={asset(lang === "tr" ? "tile-voyage-tr.html" : "tile-voyage.html")}>
            {lang === "tr" ? "Oyun ve mimari" : "Game & architecture"}</a>}
          {project.gallery && !project.video && (
            <button className="icon-button" onClick={() => onOpenVideo()} type="button">
              <Eye size={16} />{lang === "tr" ? "Oyun ekranları" : "View screenshots"}
            </button>
          )}
          {project.video && (
            <button className="icon-button" onClick={() => onOpenVideo()} type="button">
              <Play size={16} />
              {project.videoLabel?.[lang] ?? t.watchVideo}
            </button>
          )}
          {project.walkthrough && (
            <button className="icon-button" type="button" onClick={() => onOpenVideo({ ...project, ...project.walkthrough })}>
              <Play size={16} />
              {project.walkthrough.videoLabel[lang]}
            </button>
          )}
          {project.play && (
            <a
              className="icon-button"
              href={project.play}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackProjectClick(`${project.title} project`)}
            >
              <Globe2 size={16} />
              {t.visitProject}
            </a>
          )}
          {project.googlePlay && (
            <a
              className="icon-button icon-button--store"
              href={project.googlePlay}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackProjectClick(`${project.title} Google Play`)}
            >
              <Store size={16} />
              {t.googlePlay}
            </a>
          )}
          {project.googlePending && (
            <button
              className="icon-button icon-button--store"
              onClick={() => {
                trackProjectClick(`${project.title} Google Play pending`);
                onOpenPending();
              }}
              type="button"
            >
              <Store size={16} />
              {t.googlePlay}
            </button>
          )}
          {project.github && (
            <a
              className="icon-button"
              href={developerToolIds.includes(project.id) ? project.github : readmeLink(project.github)}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackProjectClick(`${project.title} technical details`)}
            >
              {developerToolIds.includes(project.id) ? <Github size={16} aria-hidden="true" /> : <Code2 size={16} aria-hidden="true" />}
              {developerToolIds.includes(project.id) ? t.githubRepository : t.technicalDetails}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function VideoModal({ onClose, project, lang, t }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const controls = [...(panelRef.current?.querySelectorAll("button, video[controls], a[href]") ?? [])];
      const first = controls[0];
      const last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.body.classList.add("modal-open");
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("modal-open");
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  const type = project.video?.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4";

  return (
    <div className="modal" onClick={onClose} role="presentation">
      <div
        className={`modal__panel${project.gallery?.length ? " modal__panel--media" : ""}`}
        ref={panelRef}
        onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true"
        aria-labelledby="video-modal-title" aria-describedby={project.videoNote ? "video-modal-note" : undefined}
      >
        <button ref={closeRef} className="modal__close" onClick={onClose} type="button" aria-label={lang === "tr" ? "Kapat" : "Close"}>
          <X size={20} />
        </button>
        <div className="modal__heading">
          <BriefcaseBusiness size={18} />
          <h3 id="video-modal-title">{project.title}</h3>
        </div>
        {project.videoNote && <p id="video-modal-note" className="modal__video-note">{project.videoNote[lang]}</p>}
        {project.video && <video controls autoPlay={!developerToolIds.includes(project.id)} playsInline preload="metadata" poster={asset(project.evidenceImage ?? project.image)}>
          <source src={asset(project.video)} type={type} />
          {project.subtitles && Object.entries(project.subtitles).map(([code, file]) => (
            <track key={code} kind="subtitles" src={asset(file)} srcLang={code}
              label={code === "tr" ? "Türkçe" : "English"} default={lang === code} />
          ))}
          {t.watchVideo}
        </video>}
        {project.gallery?.length > 0 && (
          <div className="project-gallery" data-stills={!project.video || undefined} aria-label={project.title}>
            {project.gallery.map((image, index) => (
              <a href={asset(image)} key={image} target="_blank" rel="noreferrer">
                <img
                  src={asset(image)}
                  alt={project.captions?.[lang]?.[index] ?? `${project.title} screenshot ${index + 1}`}
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PendingModal({ onClose, t }) {
  return (
    <div className="modal" onClick={onClose} role="presentation">
      <div className="modal__panel modal__panel--compact" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal__close" onClick={onClose} type="button" aria-label="Close status">
          <X size={20} />
        </button>
        <Store size={28} />
        <h3>{t.pendingTitle}</h3>
        <p>{t.pendingText}</p>
      </div>
    </div>
  );
}

function AdminModal({ onClose, t }) {
  const [password, setPassword] = useState("");
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const configured = isAnalyticsConfigured();

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.classList.add("modal-open");
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("modal-open");
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const fetchStats = async (event) => {
    event?.preventDefault();

    if (!configured) {
      setError(t.adminNotConfigured);
      return;
    }

    if (!password.trim()) {
      setError(t.adminPassword);
      return;
    }

    setLoading(true);
    setError("");

    try {
      setStats(await loadAdminStats(password));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal" onClick={onClose} role="presentation">
      <div
        className="modal__panel modal__panel--admin"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button className="modal__close" onClick={onClose} type="button" aria-label="Close admin">
          <X size={20} />
        </button>

        <div className="admin-header">
          <div>
            <span>
              <Lock size={16} />
              Admin
            </span>
            <h3>{t.adminTitle}</h3>
            <p>{t.adminSubtitle}</p>
          </div>
          {stats && (
            <button className="icon-button" disabled={loading} onClick={fetchStats} type="button">
              <RefreshCw size={16} />
              {t.adminRefresh}
            </button>
          )}
        </div>

        {!stats ? (
          <form className="admin-login" onSubmit={fetchStats}>
            <label>
              {t.adminPassword}
              <input
                autoFocus
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="******"
              />
            </label>
            {error && <p className="admin-error">{error}</p>}
            <button className="button button--primary" disabled={loading} type="submit">
              <Lock size={17} />
              {loading ? "..." : t.adminUnlock}
            </button>
          </form>
        ) : (
          <AdminDashboard stats={stats} t={t} error={error} loading={loading} />
        )}
      </div>
    </div>
  );
}

function AdminDashboard({ error, loading, stats, t }) {
  const statCards = [
    [t.adminToday, stats.todayVisits, Eye],
    [t.adminTotal, stats.totalVisits, BarChart3],
    [t.adminUnique, stats.uniqueVisitors, Users],
    [t.adminLive, stats.activeVisitors, Activity],
    [t.adminCvDownloads, stats.cvDownloads, Download],
  ];
  const projectClicks = Object.entries(stats.projectClicks || {}).sort((a, b) => b[1] - a[1]);

  return (
    <div className="admin-dashboard" aria-busy={loading}>
      {error && <p className="admin-error">{error}</p>}

      <div className="admin-stat-grid">
        {statCards.map(([label, value, Icon]) => (
          <article key={label}>
            <Icon size={19} />
            <strong>{value ?? 0}</strong>
            <span>{label}</span>
          </article>
        ))}
      </div>

      <div className="admin-columns">
        <section>
          <h4>
            <Clock size={17} />
            {t.adminRecent}
          </h4>
          <div className="admin-table">
            {(stats.recentEvents || []).length ? (
              stats.recentEvents.map((event) => (
                <div key={event.id}>
                  <span>{formatAdminTime(event.occurred_at)}</span>
                  <strong>{event.project_id || event.event_type}</strong>
                  <small>
                    {event.device_type || "device"} / {event.browser || "browser"}
                  </small>
                </div>
              ))
            ) : (
              <p>{t.adminNoData}</p>
            )}
          </div>
        </section>

        <section>
          <h4>
            <Monitor size={17} />
            {t.adminProjects}
          </h4>
          <div className="admin-list">
            {projectClicks.length ? (
              projectClicks.map(([projectId, count]) => (
                <div key={projectId}>
                  <span>{projectId}</span>
                  <strong>{count}</strong>
                </div>
              ))
            ) : (
              <p>{t.adminNoData}</p>
            )}
          </div>

          <h4>
            <BarChart3 size={17} />
            {t.adminHourly}
          </h4>
          <div className="admin-list">
            {(stats.hourly || []).length ? (
              stats.hourly.slice(0, 12).map((item) => (
                <div key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.count}</strong>
                </div>
              ))
            ) : (
              <p>{t.adminNoData}</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function formatAdminTime(value) {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      timeZone: "Europe/Istanbul",
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export default App;
