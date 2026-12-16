const STORAGE_THEME = "color-scheme";
const STORAGE_LANG = "opennetsim-lang";
const STORAGE_RELEASE = "opennetsim-release-cache-v1";
const REPO = "jose-ponce-1/OpenNetSim";
const RELEASE_CACHE_TTL_MS = 30 * 60 * 1000;

const PROFILES = {
  slow3g: {
    downKbps: 384,
    upKbps: 128,
    latencyMs: 200,
    jitterMs: 40,
    lossPct: 2,
    burstMean: 1.4,
    nameKey: "profileSlow3g",
    descKey: "descSlow3g",
  },
  edge: {
    downKbps: 128,
    upKbps: 48,
    latencyMs: 400,
    jitterMs: 80,
    lossPct: 5,
    burstMean: 2.0,
    nameKey: "profileEdge",
    descKey: "descEdge",
  },
  flakyWifi: {
    downKbps: 5000,
    upKbps: 2000,
    latencyMs: 120,
    jitterMs: 60,
    lossPct: 8,
    burstMean: 3.2,
    nameKey: "profileFlakyWifi",
    descKey: "descFlakyWifi",
  },
  highLatency: {
    downKbps: 10000,
    upKbps: 2000,
    latencyMs: 600,
    jitterMs: 20,
    lossPct: 0,
    burstMean: 1.0,
    nameKey: "profileHighLatency",
    descKey: "descHighLatency",
  },
};

const I18N = {
  en: {
    pageTitle: "OpenNetSim — Android Network Simulator (No Root)",
    skipToContent: "Skip to main content",
    navLabel: "Primary",
    navSimulator: "Simulator",
    navFeatures: "Features",
    navScreens: "Screens",
    navInstall: "Install",
    langSwitchLabel: "Cambiar a español",
    langToggleCode: "ES",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    githubAria: "OpenNetSim on GitHub",
    heroTitle: "Simulate hostile networks right on your Android phone.",
    heroLead: "Test how your apps behave on slow 3G, EDGE, flaky Wi-Fi or high-latency links. No root, no external proxy: everything runs locally via Android’s <code>VpnService</code>.",
    ctaDownload: "Download APK",
    ctaGithub: "View source",
    trustLabel: "Key highlights",
    trustNoRoot: "No root or ADB",
    trustStack: "IPv4 / IPv6 · TCP · UDP · ICMP",
    trustFoss: "Free, open source & ad-free",
    altHeroLight: "OpenNetSim Simulate screen running the Slow 3G profile in light mode",
    altHeroDark: "OpenNetSim Simulate screen running the Slow 3G profile in dark mode",
    simEyebrow: "Interactive preview",
    simTitle: "See each profile in motion",
    simSub: "Pick one of OpenNetSim’s built-in profiles to visualize how the Token Bucket limiter, latency queue and packet loss shape real traffic.",
    simProfilesAria: "Network profiles",
    simPause: "Pause",
    simPlay: "Resume",
    metricDownload: "Download",
    metricUpload: "Upload",
    metricLatency: "Extra latency",
    metricLoss: "Packet loss",
    metricLossEachWay: "Each way",
    metricTransfer: "Est. 1 MB download",
    simCanvasTitle: "Simulated tunnel · Token Bucket & 60 s throughput",
    legendDown: "Down",
    legendUp: "Up",
    legendDrop: "Drop",
    profileSlow3g: "Slow 3G",
    profileEdge: "2G / EDGE",
    profileFlakyWifi: "Flaky Wi-Fi",
    profileHighLatency: "High Latency",
    profileCustom: "Custom",
    profileCustomValues: "20 kbps – 50 Mbps · up to 3000 ms · burst loss & reordering · saveable",
    descSlow3g: "Weak, congested 3G mobile link.",
    descEdge: "Legacy cellular link with tight bandwidth and high delay.",
    descFlakyWifi: "Fast link disrupted by jitter and bursty packet drops.",
    descHighLatency: "Satellite or distant server link with long round-trip times.",
    jitterPrefix: "Jitter ±",
    featEyebrow: "Built for mobile QA & devs",
    featTitle: "Realistic network degradation, zero root",
    feat1Title: "Non-root VpnService",
    feat1Body: "Intercepts traffic transparently on any Android 8.0+ phone using a local userspace TUN interface — no external server or root needed.",
    feat2Title: "Asymmetric Token Bucket",
    feat2Body: "Independent download and upload bandwidth limits from 20 kbps to 50 Mbps with exact numeric input in kbps or Mbps.",
    feat3Title: "Smooth jitter & reordering",
    feat3Body: "Adds extra round-trip delay and continuous jitter that preserves packet order by default, plus optional netem-style reordering (0–25%).",
    feat4Title: "Directional & burst loss",
    feat4Body: "Configure upload and download packet loss separately, either independently or in correlated bursts via a Gilbert model.",
    feat5Title: "Real ICMP ping",
    feat5Body: "Forwards ICMP echo to the real network via unprivileged ping sockets: RTT reflects real latency plus your rules, and offline hosts stay silent.",
    feat6Title: "Pure Kotlin L3/L4 stack",
    feat6Body: "Userspace TCP (flow control, RTO & reassembly), UDP and ICMP forwarders with dual-stack IPv4/IPv6 and a JVM-tested <code>:core</code> engine (>90% coverage).",
    screensEyebrow: "Material 3 interface",
    screensTitle: "Three focused screens, light & dark",
    screensSub: "Designed around fast everyday testing in English and Spanish. Swipe, use arrows or pick a tab — click any screenshot to inspect it full size.",
    screensTabsAria: "App screens",
    carouselRoleDesc: "carousel",
    slideRoleDesc: "slide",
    chooseScreenAria: "Choose a screen",
    carouselPrev: "Previous screen",
    carouselNext: "Next screen",
    carouselSlidesAria: "App screenshots",
    carouselMarkersAria: "Slide indicators",
    slide1Aria: "1 of 3: Simulate",
    slide2Aria: "2 of 3: Parameters",
    slide3Aria: "3 of 3: Telemetry",
    marker1Aria: "Go to Simulate screen",
    marker2Aria: "Go to Parameters screen",
    marker3Aria: "Go to Telemetry screen",
    announceSlide: (idx, total, title) => `Slide ${idx} of ${total}: ${title}.`,
    tabSimulate: "Simulate",
    tabParameters: "Parameters",
    tabTelemetry: "Telemetry",
    zoomHint: "Expand",
    inspectSimulate: "Inspect Simulate screenshot full size",
    inspectParameters: "Inspect Parameters screenshot full size",
    inspectTelemetry: "Inspect Telemetry screenshot full size",
    altScreenSimLight: "Simulate screen showing active Slow 3G tunnel and profile chips",
    altScreenSimDark: "Simulate screen in dark mode showing active Slow 3G tunnel",
    altScreenParam: "Parameters screen with exact numeric inputs for bandwidth, latency, jitter and packet loss",
    altScreenTelLight: "Telemetry screen with live 60-second throughput graph and transferred, dropped and retransmitted counters",
    altScreenTelDark: "Telemetry screen in dark mode showing throughput pinned to the 384 kbps Slow 3G limit",
    screenSimTitle: "One-tap simulation & saved profiles",
    screenSimLead: "Turn traffic shaping on or off in one tap, monitor active elapsed time and tunnel stack (IPv4/IPv6, MTU), and switch profiles live without restarting the VPN.",
    screenSimB1: "Four built-in network presets ready out of the box.",
    screenSimB2: "Save, reuse and delete your own custom profiles with undo.",
    screenSimB3: "Clear summary cards of applied bandwidth, latency and round-trip loss.",
    screenParamTitle: "Exact numeric control, zero guesswork",
    screenParamLead: "Type precise values instead of fighting imprecise sliders. Bandwidth supports kbps and Mbps with automatic unit memory.",
    screenParamB1: "Validation keeps invalid values from ever reaching the active tunnel.",
    screenParamB2: "Separate upload/download loss, burst length (Gilbert) and reordering %.",
    screenParamB3: "Reset back to the base profile in one tap — with Undo.",
    screenTelTitle: "Live 60-second throughput telemetry",
    screenTelLead: "Verify that throttling matches your target right on the device: watch real goodput against the configured ceiling line.",
    screenTelB1: "Filter chart by Download, Upload, or Both directions.",
    screenTelB2: "Real-time transferred, dropped packets, retransmitted bytes and uptime counters.",
    screenTelB3: "Quick stop button and live VPN IPv4/IPv6 tunnel status.",
    archEyebrow: "Under the hood",
    archTitle: "How packets flow through OpenNetSim",
    archSub: "Android’s <code>VpnService</code> routes packets into a local TUN interface. The pure Kotlin <code>:core</code> engine shapes uplink and downlink traffic independently before protected sockets reach the real network.",
    svgApps: "Device Apps",
    svgTun: "TUN Interface",
    svgUplink: "Uplink Engine",
    svgDownlink: "Downlink Engine",
    svgEngineOps: "Token bucket · delay · loss",
    svgEngineOps2: "Token bucket · delay · loss",
    svgForwarders: "Forwarders",
    svgInternet: "Internet",
    archCaption: "Protected sockets bypass the VPN loop so packets reach the physical Wi-Fi or cellular radio cleanly.",
    tableCaption: "Built-in connection profiles",
    colProfile: "Profile",
    colDown: "Download",
    colUp: "Upload",
    colLatency: "Extra latency",
    colJitter: "Jitter",
    colLoss: "Loss (each way)",
    installEyebrow: "Get started",
    installTitle: "Install in under a minute",
    installSub: "Requires Android 8.0 (API 26) or newer. Signed APKs are published directly on GitHub Releases and can also be kept up to date automatically with Obtainium.",
    step1Title: "Download the signed APK",
    step1Body: "Grab the latest release directly from GitHub Releases (~1.5 MB, R8-shrunk, no tracking).",
    step2Title: "Install & allow VPN permission",
    step2Body: "Open the APK on your device and grant Android’s standard VPN consent on first launch.",
    step3Title: "Pick a profile & toggle ON",
    step3Body: "The tunnel only runs when you enable it. Switch profiles or tweak values live anytime.",
    downloadCardAria: "Download release",
    downloadCardTitle: "Latest stable release",
    downloadCardDesc: "Signed with APK Signature Scheme v2 (RSA 4096). Install manually or track updates from GitHub Releases with Obtainium.",
    ctaDownloadApk: "Download OpenNetSim APK",
    allReleases: "All releases",
    obtainiumLink: "Obtainium",
    supportKofi: "Support on Ko-fi",
    verifySummary: "Verify the APK signing certificate (SHA-256)",
    verifyIntro: "Release APKs are signed with an RSA 4096 key (Scheme v2). Check the downloaded APK with <code>apksigner</code> from the Android SDK build tools:",
    verifyFingerprintLabel: "Expected certificate SHA-256 digest:",
    copyBtn: "Copy",
    copiedBtn: "Copied",
    copiedAnnounce: "Copied to clipboard.",
    footerLicense: "Apache License 2.0",
    footerDisclaimer: "Provided “as is”, without warranty of any kind. Intended for network testing, not as a security or privacy VPN.",
    footerReleases: "Releases",
    footerIssues: "Issues",
    footerMadeBy: "Made with ♥ by",
    lightboxClose: "Close preview",
    canvasApps: "Apps",
    canvasTun: "TUN",
    canvasNet: "Net",
    canvasLimit: "Limit",
    announceProfile: (name, down, up, lat, loss) =>
      `${name} selected: ${down} download, ${up} upload, +${lat} ms latency, ${loss}% packet loss.`,
  },
  es: {
    pageTitle: "OpenNetSim — Simulador de redes para Android (sin root)",
    skipToContent: "Saltar al contenido principal",
    navLabel: "Principal",
    navSimulator: "Simulador",
    navFeatures: "Funciones",
    navScreens: "Pantallas",
    navInstall: "Instalar",
    langSwitchLabel: "Switch to English",
    langToggleCode: "EN",
    themeToDark: "Cambiar a tema oscuro",
    themeToLight: "Cambiar a tema claro",
    githubAria: "OpenNetSim en GitHub",
    heroTitle: "Simula redes hostiles en tu propio móvil Android.",
    heroLead: "Comprueba cómo responden tus apps ante 3G lento, EDGE, Wi-Fi inestable o alta latencia. Sin root ni servidores externos: todo corre en el teléfono mediante <code>VpnService</code>.",
    ctaDownload: "Descargar APK",
    ctaGithub: "Ver código",
    trustLabel: "Características principales",
    trustNoRoot: "Sin root ni ADB",
    trustStack: "IPv4 / IPv6 · TCP · UDP · ICMP",
    trustFoss: "Libre, abierto y sin anuncios",
    altHeroLight: "Pantalla Simular de OpenNetSim con el perfil 3G Lento activo en modo claro",
    altHeroDark: "Pantalla Simular de OpenNetSim con el perfil 3G Lento activo en modo oscuro",
    simEyebrow: "Vista interactiva",
    simTitle: "Observa cada perfil en acción",
    simSub: "Elige un perfil integrado de OpenNetSim para ver cómo el limitador Token Bucket, la cola de retardo y la pérdida de paquetes moldean el tráfico.",
    simProfilesAria: "Perfiles de red",
    simPause: "Pausar",
    simPlay: "Reanudar",
    metricDownload: "Bajada",
    metricUpload: "Subida",
    metricLatency: "Latencia extra",
    metricLoss: "Pérdida",
    metricLossEachWay: "Por sentido",
    metricTransfer: "Descarga est. de 1 MB",
    simCanvasTitle: "Túnel simulado · Token Bucket y caudal (60 s)",
    legendDown: "Bajada",
    legendUp: "Subida",
    legendDrop: "Descarte",
    profileSlow3g: "3G Lento",
    profileEdge: "2G / EDGE",
    profileFlakyWifi: "Wi-Fi Inestable",
    profileHighLatency: "Alta Latencia",
    profileCustom: "Personalizado",
    profileCustomValues: "20 kbps – 50 Mbps · hasta 3000 ms · pérdida en ráfagas y reordenación · guardable",
    descSlow3g: "Conectividad móvil 3G débil y congestionada.",
    descEdge: "Red celular heredada con poco ancho de banda y retardo alto.",
    descFlakyWifi: "Enlace rápido afectado por jitter y ráfagas de descartes.",
    descHighLatency: "Satélite o servidores lejanos con ida y vuelta muy larga.",
    jitterPrefix: "Jitter ±",
    featEyebrow: "Pensado para desarrollo y QA móvil",
    featTitle: "Degradación realista de red, sin root",
    feat1Title: "VpnService sin root",
    feat1Body: "Intercepta el tráfico de forma transparente en cualquier Android 8.0+ mediante una interfaz TUN en espacio de usuario, sin proxies externos.",
    feat2Title: "Token Bucket asimétrico",
    feat2Body: "Límites independientes de bajada y subida entre 20 kbps y 50 Mbps, introducidos con valores exactos en kbps o Mbps.",
    feat3Title: "Jitter suave y reordenación",
    feat3Body: "Añade retardo de ida y vuelta y jitter continuo que respeta el orden de los paquetes, más reordenación opcional estilo netem (0–25 %).",
    feat4Title: "Pérdida direccional y en ráfagas",
    feat4Body: "Configura por separado la pérdida de subida y bajada, de forma independiente o en ráfagas correlacionadas (modelo de Gilbert).",
    feat5Title: "Ping ICMP real",
    feat5Body: "Reenvía ICMP echo a la red real con sockets sin privilegios: el RTT suma tu degradación al real y los destinos caídos no responden.",
    feat6Title: "Stack L3/L4 en Kotlin puro",
    feat6Body: "Reenviadores TCP (control de flujo, RTO y reensamblado), UDP e ICMP con doble pila IPv4/IPv6 y motor <code>:core</code> probado en JVM (>90 % cobertura).",
    screensEyebrow: "Interfaz Material 3",
    screensTitle: "Tres secciones claras, en claro y oscuro",
    screensSub: "Diseñada para pruebas rápidas del día a día en español e inglés. Desliza, usa las flechas o elige una pestaña; pulsa en cualquier captura para ampliarla.",
    screensTabsAria: "Pantallas de la aplicación",
    carouselRoleDesc: "carrusel",
    slideRoleDesc: "diapositiva",
    chooseScreenAria: "Elegir pantalla",
    carouselPrev: "Pantalla anterior",
    carouselNext: "Pantalla siguiente",
    carouselSlidesAria: "Capturas de la aplicación",
    carouselMarkersAria: "Indicadores de pantalla",
    slide1Aria: "1 de 3: Simular",
    slide2Aria: "2 de 3: Parámetros",
    slide3Aria: "3 de 3: Telemetría",
    marker1Aria: "Ir a la pantalla Simular",
    marker2Aria: "Ir a la pantalla Parámetros",
    marker3Aria: "Ir a la pantalla Telemetría",
    announceSlide: (idx, total, title) => `Pantalla ${idx} de ${total}: ${title}.`,
    tabSimulate: "Simular",
    tabParameters: "Parámetros",
    tabTelemetry: "Telemetría",
    zoomHint: "Ampliar",
    inspectSimulate: "Ampliar captura de Simular",
    inspectParameters: "Ampliar captura de Parámetros",
    inspectTelemetry: "Ampliar captura de Telemetría",
    altScreenSimLight: "Pantalla Simular mostrando el túnel 3G Lento activo y los perfiles",
    altScreenSimDark: "Pantalla Simular en modo oscuro con el túnel 3G Lento activo",
    altScreenParam: "Pantalla Parámetros con campos numéricos exactos para ancho de banda, latencia, jitter y pérdida",
    altScreenTelLight: "Pantalla Telemetría con gráfica de caudal de 60 segundos y contadores de transferido, descartados y retransmitido",
    altScreenTelDark: "Pantalla Telemetría en modo oscuro mostrando el caudal ajustado al límite de 384 kbps",
    screenSimTitle: "Simulación en un toque y perfiles guardados",
    screenSimLead: "Activa o detiene la degradación al instante, muestra el tiempo activo y el estado del túnel (IPv4/IPv6, MTU) y permite cambiar de perfil en caliente.",
    screenSimB1: "Cuatro perfiles de red integrados listos para usar.",
    screenSimB2: "Guarda, reutiliza y elimina tus propios perfiles con opción de deshacer.",
    screenSimB3: "Tarjetas claras con bajada, subida, latencia y pérdida de ida y vuelta.",
    screenParamTitle: "Valores exactos, sin pelear con deslizadores",
    screenParamLead: "Escribe las cifras exactas en campos de texto con selector de unidad kbps/Mbps recordado automáticamente.",
    screenParamB1: "La validación impide que valores fuera de rango lleguen nunca al túnel activo.",
    screenParamB2: "Pérdida separada en subida/bajada, longitud de ráfaga (Gilbert) y porcentaje de reordenación.",
    screenParamB3: "Restablece el perfil base en un toque, con opción de Deshacer.",
    screenTelTitle: "Telemetría de caudal en vivo (60 s)",
    screenTelLead: "Comprueba sobre el propio teléfono que el límite se cumple: visualiza el caudal útil real frente a la línea techo configurada.",
    screenTelB1: "Filtra la gráfica por Bajada, Subida o Ambos sentidos.",
    screenTelB2: "Contadores en tiempo real de bytes transferidos, paquetes descartados, retransmisiones y tiempo activo.",
    screenTelB3: "Botón rápido de parada y diagnóstico vivo del túnel VPN IPv4/IPv6.",
    archEyebrow: "Por dentro",
    archTitle: "Cómo circula cada paquete en OpenNetSim",
    archSub: "<code>VpnService</code> redirige el tráfico a una interfaz TUN local. El motor <code>:core</code> en Kotlin puro degrada subida y bajada por separado antes de salir por sockets protegidos.",
    svgApps: "Apps del móvil",
    svgTun: "Interfaz TUN",
    svgUplink: "Motor de subida",
    svgDownlink: "Motor de bajada",
    svgEngineOps: "Token bucket · retardo · pérdida",
    svgEngineOps2: "Token bucket · retardo · pérdida",
    svgForwarders: "Reenviadores",
    svgInternet: "Internet",
    archCaption: "Los sockets protegidos evitan bucles con la VPN para salir directamente por Wi-Fi o datos móviles.",
    tableCaption: "Perfiles de conexión integrados",
    colProfile: "Perfil",
    colDown: "Bajada",
    colUp: "Subida",
    colLatency: "Latencia extra",
    colJitter: "Jitter",
    colLoss: "Pérdida (sentido)",
    installEyebrow: "Empezar",
    installTitle: "Instálalo en menos de un minuto",
    installSub: "Requiere Android 8.0 (API 26) o superior. Los APK firmados se publican en GitHub Releases y pueden actualizarse automáticamente con Obtainium.",
    step1Title: "Descarga el APK firmado",
    step1Body: "Obtén la última versión desde GitHub Releases (~1,5 MB, optimizado con R8, sin rastreo).",
    step2Title: "Instala y acepta el permiso VPN",
    step2Body: "Abre el APK en el teléfono y concede el permiso estándar de VPN de Android en el primer arranque.",
    step3Title: "Elige perfil y activa el túnel",
    step3Body: "El túnel solo funciona cuando tú lo enciendes. Cambia de perfil o ajusta parámetros en caliente.",
    downloadCardAria: "Descargar versión",
    downloadCardTitle: "Última versión estable",
    downloadCardDesc: "Firmado con APK Signature Scheme v2 (RSA 4096). Instálalo manualmente o recibe actualizaciones desde GitHub Releases con Obtainium.",
    ctaDownloadApk: "Descargar APK de OpenNetSim",
    allReleases: "Todas las versiones",
    obtainiumLink: "Obtainium",
    supportKofi: "Apoyar en Ko-fi",
    verifySummary: "Verificar el certificado de firma del APK (SHA-256)",
    verifyIntro: "Los APK de release están firmados con una clave RSA 4096 (esquema v2). Compruébalo con <code>apksigner</code> de las build-tools del SDK de Android:",
    verifyFingerprintLabel: "Huella SHA-256 esperada del certificado:",
    copyBtn: "Copiar",
    copiedBtn: "Copiado",
    copiedAnnounce: "Copiado al portapapeles.",
    footerLicense: "Licencia Apache 2.0",
    footerDisclaimer: "Se ofrece «tal cual», sin garantía de ningún tipo. Pensado para pruebas de red, no como VPN de seguridad o privacidad.",
    footerReleases: "Versiones",
    footerIssues: "Incidencias",
    footerMadeBy: "Hecho con ♥ por",
    lightboxClose: "Cerrar vista ampliada",
    canvasApps: "Apps",
    canvasTun: "TUN",
    canvasNet: "Red",
    canvasLimit: "Límite",
    announceProfile: (name, down, up, lat, loss) =>
      `Perfil ${name} seleccionado: ${down} bajada, ${up} subida, +${lat} ms latencia, ${loss} % pérdida.`,
  },
};

const announcer = document.getElementById("live-announcer");
function announce(text) {
  if (!announcer) return;
  announcer.textContent = "";
  requestAnimationFrame(() => {
    announcer.textContent = text;
  });
}

/* ---------- 1. Theme (2-state override synced with <meta name="color-scheme">) ---------- */
const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");

function getSystemScheme() {
  return darkMedia.matches ? "dark" : "light";
}

function getStoredScheme() {
  try {
    const val = localStorage.getItem(STORAGE_THEME);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function getEffectiveScheme() {
  return getStoredScheme() ?? getSystemScheme();
}

function applySchemeMeta(stored) {
  if (metaColorScheme) {
    metaColorScheme.content = stored ?? "light dark";
  }
}

document.getElementById("theme-toggle")?.addEventListener("click", () => {
  const current = getEffectiveScheme();
  const target = current === "dark" ? "light" : "dark";
  const system = getSystemScheme();

  try {
    if (target === system) {
      localStorage.removeItem(STORAGE_THEME);
      applySchemeMeta(null);
    } else {
      localStorage.setItem(STORAGE_THEME, target);
      applySchemeMeta(target);
    }
  } catch {
    applySchemeMeta(target === system ? null : target);
  }
  simulator?.refreshColors();
});

window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_THEME) {
    applySchemeMeta(getStoredScheme());
    simulator?.refreshColors();
  }
  if (event.key === STORAGE_LANG) {
    setLanguage(resolveInitialLanguage(), false);
  }
});

darkMedia.addEventListener("change", () => {
  simulator?.refreshColors();
});

/* ---------- 2. Bilingual ES / EN ---------- */
let currentLang = "en";
let activeProfileKey = "slow3g";

function resolveInitialLanguage() {
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "es" || param === "en") return param;
  try {
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved === "es" || saved === "en") return saved;
  } catch {}
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}

function formatBandwidth(kbps) {
  if (kbps >= 1000) {
    const mbps = kbps / 1000;
    return `${Number.isInteger(mbps) ? mbps : mbps.toFixed(1)} Mbps`;
  }
  return `${kbps} kbps`;
}

function shotPath(shotName, lang) {
  return lang === "en"
    ? `images/screenshots/en/${shotName}.png`
    : `images/screenshots/${shotName}.png`;
}

function setLanguage(lang, persist = true) {
  currentLang = lang === "es" ? "es" : "en";
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.title = dict.pageTitle;

  if (persist) {
    try {
      localStorage.setItem(STORAGE_LANG, currentLang);
    } catch {}
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key in dict) {
      const val = dict[key];
      if (typeof val === "string") {
        if (val.includes("<code>")) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });

  document.querySelectorAll("[data-i18n-roledesc]").forEach((el) => {
    const key = el.dataset.i18nRoledesc;
    if (dict[key]) el.setAttribute("aria-roledescription", dict[key]);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.dataset.i18nAlt;
    if (dict[key]) el.setAttribute("alt", dict[key]);
  });

  document.querySelectorAll("[data-i18n-svg]").forEach((el) => {
    const key = el.dataset.i18nSvg;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("img[data-shot]").forEach((img) => {
    img.src = shotPath(img.dataset.shot, currentLang);
  });

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.setAttribute("aria-label", dict.langSwitchLabel);
    const codeSpan = langBtn.querySelector(".lang-code");
    if (codeSpan) codeSpan.textContent = dict.langToggleCode;
  }

  const table = document.getElementById("profiles-table");
  if (table) {
    table.style.setProperty("--label-2", `"${dict.colDown}"`);
    table.style.setProperty("--label-3", `"${dict.colUp}"`);
    table.style.setProperty("--label-4", `"${dict.colLatency}"`);
    table.style.setProperty("--label-5", `"${dict.colJitter}"`);
    table.style.setProperty("--label-6", `"${dict.colLoss}"`);
  }

  updateSimulatorLabels(activeProfileKey, false);
  simulator?.syncToggleText();
  simulator?.draw();
  if (latestReleaseData) applyReleaseData(latestReleaseData);
}

document.getElementById("lang-toggle")?.addEventListener("click", () => {
  setLanguage(currentLang === "en" ? "es" : "en", true);
});

/* ---------- 3. Interactive Network Simulator ---------- */
function estimateOneMbSeconds(profile) {
  const effectiveLoss = Math.min(0.45, profile.lossPct / 100);
  const effectiveKbps = profile.downKbps * (1 - effectiveLoss * 1.45);
  const transferSec = (1024 * 8) / Math.max(20, effectiveKbps);
  const handshakeSec = (profile.latencyMs * 2.5) / 1000;
  return transferSec + handshakeSec;
}

function updateSimulatorLabels(key, shouldAnnounce = true) {
  const profile = PROFILES[key];
  if (!profile) return;
  activeProfileKey = key;
  const dict = I18N[currentLang];

  const downText = formatBandwidth(profile.downKbps);
  const upText = formatBandwidth(profile.upKbps);
  const eta = estimateOneMbSeconds(profile);
  const etaStr = currentLang === "es"
    ? `~${eta.toFixed(1).replace(".", ",")} s`
    : `~${eta.toFixed(1)} s`;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("sim-down", downText);
  setText("sim-up", upText);
  setText("sim-latency", `+${profile.latencyMs} ms`);
  setText("sim-jitter", `${dict.jitterPrefix}${profile.jitterMs} ms`);
  setText("sim-loss", `${profile.lossPct}%`);
  setText("sim-eta", etaStr);
  setText("sim-desc", dict[profile.descKey]);

  const summary = document.getElementById("sim-summary");
  const profileName = dict[profile.nameKey];
  if (summary) {
    summary.textContent = dict.announceProfile(profileName, downText, upText, profile.latencyMs, profile.lossPct);
  }
  if (shouldAnnounce) {
    announce(dict.announceProfile(profileName, downText, upText, profile.latencyMs, profile.lossPct));
  }
}

class NetworkSimulator {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Active by default so the live simulation is immediately visible; Pause button always available.
    this.userPaused = false;
    this.inView = true;
    this.rafId = null;
    this.lastTime = 0;
    this.spawnTimer = 0;
    this.chartTimer = 0;
    this.inBurst = false;
    this.packets = [];
    this.downSeries = Array.from({ length: 60 }, () => 0.86);
    this.upSeries = Array.from({ length: 60 }, () => 0.2);
    this.colors = {};

    this.toggleBtn = document.getElementById("sim-toggle");
    this.toggleLabel = document.getElementById("sim-toggle-label");

    this.refreshColors();
    this.seedSeries();
    this.bindEvents();
    this.syncToggleText();
    this.draw();
    if (!this.userPaused) this.start();
  }

  refreshColors() {
    // Canvas 2D cannot parse CSS light-dark(), so read the concrete scheme tokens directly.
    const suffix = getEffectiveScheme() === "dark" ? "dark" : "light";
    const style = getComputedStyle(document.documentElement);
    const tok = (name, fallback) =>
      style.getPropertyValue(`--${name}-${suffix}`).trim() || fallback;

    this.colors = {
      primary: tok("primary", suffix === "dark" ? "#a8c8ff" : "#3f5f90"),
      primaryContainer: tok("primary-container", suffix === "dark" ? "#254777" : "#d6e3ff"),
      onPrimaryContainer: tok("on-primary-container", suffix === "dark" ? "#d6e3ff" : "#254777"),
      tertiary: tok("tertiary", suffix === "dark" ? "#f0be6d" : "#7d570e"),
      error: tok("error", suffix === "dark" ? "#ffb4ab" : "#904a43"),
      surfaceLow: tok("surface-low", suffix === "dark" ? "#191c20" : "#f3f3fa"),
      onSurface: tok("on-surface", suffix === "dark" ? "#e2e2e9" : "#191c20"),
      muted: tok("on-surface-variant", suffix === "dark" ? "#c4c6cf" : "#43474e"),
      outline: tok("outline-variant", suffix === "dark" ? "#43474e" : "#c4c6cf"),
      pulse: style.getPropertyValue("--logo-pulse").trim() || "#00c4ff",
    };
    this.draw();
  }

  seedSeries() {
    const p = PROFILES[activeProfileKey];
    const upRatio = Math.min(0.65, Math.max(0.12, p.upKbps / Math.max(1, p.downKbps)));
    this.downSeries = Array.from({ length: 60 }, (_, i) => {
      const dip = p.lossPct > 0 && i % 11 === 0 ? (p.lossPct / 100) * 1.8 : 0;
      return Math.max(0.25, 0.92 - dip - Math.random() * 0.1);
    });
    this.upSeries = Array.from({ length: 60 }, () =>
      Math.max(0.05, upRatio * (0.35 + Math.random() * 0.45))
    );
    this.packets = [
      { dir: 1, x: 0.22, speed: 0.26, dropAt: null, dropped: false, fade: 1 },
      { dir: -1, x: 0.72, speed: 0.28, dropAt: null, dropped: false, fade: 1 },
      { dir: -1, x: 0.44, speed: 0.28, dropAt: null, dropped: false, fade: 1 },
    ];
  }

  setProfile(key) {
    if (!PROFILES[key]) return;
    this.inBurst = false;
    this.seedSeries();
    this.draw();
  }

  syncToggleText() {
    if (!this.toggleBtn || !this.toggleLabel) return;
    const dict = I18N[currentLang];
    this.toggleLabel.textContent = this.userPaused ? dict.simPlay : dict.simPause;
    this.toggleBtn.dataset.state = this.userPaused ? "paused" : "running";
  }

  bindEvents() {
    this.toggleBtn?.addEventListener("click", () => {
      this.userPaused = !this.userPaused;
      this.syncToggleText();
      if (this.userPaused) {
        this.stop();
        this.draw();
      } else {
        this.start();
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        this.inView = entries[0]?.isIntersecting ?? true;
        if (this.inView && !this.userPaused) this.start();
        else this.stop();
      },
      { threshold: 0.05 }
    );
    io.observe(this.canvas);
  }

  start() {
    if (this.rafId !== null || this.userPaused || !this.inView) return;
    this.lastTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this.step(dt);
      this.draw();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  nextLoss(profile) {
    const lossRate = profile.lossPct / 100;
    if (lossRate <= 0) return false;
    const leaveBurst = 1 / Math.max(1, profile.burstMean);
    const enterBurst = (lossRate * leaveBurst) / Math.max(0.001, 1 - lossRate);
    if (this.inBurst) {
      if (Math.random() < leaveBurst) this.inBurst = false;
      return true;
    }
    if (Math.random() < enterBurst) {
      this.inBurst = true;
      return true;
    }
    return false;
  }

  step(dt) {
    const motionScale = this.reducedMotion.matches ? 0.55 : 1;
    const scaledDt = dt * motionScale;
    const p = PROFILES[activeProfileKey];
    const rateFactor = Math.min(1, Math.log10(p.downKbps / 40) / 2.4);
    const spawnInterval = 0.58 - rateFactor * 0.36;
    const baseSpeed = Math.max(0.14, 0.56 - (p.latencyMs / 1200));

    this.spawnTimer += scaledDt;
    if (this.spawnTimer >= spawnInterval) {
      this.spawnTimer = 0;
      const dir = Math.random() < 0.62 ? -1 : 1; // more downlink traffic
      const willDrop = this.nextLoss(p);
      const jitterDelta = ((Math.random() - 0.5) * (p.jitterMs / 350));
      this.packets.push({
        dir,
        x: dir === 1 ? 0.06 : 0.94,
        speed: Math.max(0.1, baseSpeed + jitterDelta),
        dropAt: willDrop ? 0.44 + Math.random() * 0.14 : null,
        dropped: false,
        fade: 1,
      });
      if (this.packets.length > 26) this.packets.shift();
    }

    for (const pkt of this.packets) {
      if (pkt.dropped) {
        pkt.fade -= scaledDt * 2.2;
      } else {
        pkt.x += pkt.dir * pkt.speed * scaledDt;
        if (pkt.dropAt !== null) {
          const hit = pkt.dir === 1 ? pkt.x >= pkt.dropAt : pkt.x <= pkt.dropAt;
          if (hit) pkt.dropped = true;
        }
      }
    }
    this.packets = this.packets.filter((pkt) => pkt.fade > 0 && pkt.x > 0.03 && pkt.x < 0.97);

    this.chartTimer += scaledDt;
    if (this.chartTimer >= 0.22) {
      this.chartTimer = 0;
      const dropHit = this.packets.some((pkt) => pkt.dropped && pkt.fade > 0.65);
      const jitterNoise = (p.jitterMs / 800) * (Math.random() - 0.5);
      const nextDown = dropHit
        ? Math.max(0.18, 0.62 - (p.lossPct / 24))
        : Math.min(0.97, Math.max(0.55, 0.91 + jitterNoise - Math.random() * 0.07));
      const upRatio = Math.min(0.6, Math.max(0.1, p.upKbps / Math.max(1, p.downKbps)));
      const nextUp = Math.min(0.85, Math.max(0.05, upRatio * (0.28 + Math.random() * 0.42)));
      this.downSeries.push(nextDown);
      this.downSeries.shift();
      this.upSeries.push(nextUp);
      this.upSeries.shift();
    }
  }

  draw() {
    const ctx = this.ctx;
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 680;
    const h = 270;
    if (this.canvas.width !== w * dpr || this.canvas.height !== h * dpr) {
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const c = this.colors;
    const dict = I18N[currentLang];
    const p = PROFILES[activeProfileKey];

    // --- Top section: Pipeline lanes ---
    const padX = 20;
    const laneYUp = 38;
    const laneYDown = 74;
    const trackStart = padX + 58;
    const trackEnd = w - padX - 58;
    const trackW = trackEnd - trackStart;

    // Track lines
    ctx.strokeStyle = c.outline;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(trackStart, laneYUp);
    ctx.lineTo(trackEnd, laneYUp);
    ctx.moveTo(trackStart, laneYDown);
    ctx.lineTo(trackEnd, laneYDown);
    ctx.stroke();

    // Central TUN/Engine pill
    const midX = w / 2;
    ctx.fillStyle = c.primaryContainer;
    ctx.strokeStyle = c.primary;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(midX - 58, 18, 116, 76, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = c.onPrimaryContainer;
    ctx.font = "700 12.5px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(dict.canvasTun, midX, 46);
    ctx.fillStyle = c.onPrimaryContainer;
    ctx.globalAlpha = 0.85;
    ctx.font = "600 11px ui-monospace, monospace";
    ctx.fillText(`+${p.latencyMs}ms`, midX, 66);
    ctx.globalAlpha = 1;

    // Endpoint pills
    const drawNode = (x, label) => {
      ctx.fillStyle = c.surfaceLow;
      ctx.strokeStyle = c.outline;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.roundRect(x - 28, 30, 56, 52, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = c.onSurface;
      ctx.font = "600 12px system-ui, sans-serif";
      ctx.fillText(label, x, 56);
    };
    drawNode(padX + 28, dict.canvasApps);
    drawNode(w - padX - 28, dict.canvasNet);

    // Packets
    for (const pkt of this.packets) {
      const px = trackStart + pkt.x * trackW;
      const py = pkt.dir === 1 ? laneYUp : laneYDown;
      if (pkt.dropped) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pkt.fade);
        ctx.strokeStyle = c.error;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, 5 + (1 - pkt.fade) * 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = c.error;
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.fillStyle = pkt.dir === 1 ? c.tertiary : c.primary;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // --- Bottom section: 60s Throughput Sparkline ---
    const chartX = padX;
    const chartY = 122;
    const chartW = w - padX * 2;
    const chartH = 122;

    // Grid lines
    ctx.strokeStyle = c.outline;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 3; i++) {
      const gy = chartY + (chartH / 3) * i;
      ctx.beginPath();
      ctx.moveTo(chartX, gy);
      ctx.lineTo(chartX + chartW, gy);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Dashed limit line (like OpenNetSim Telemetry)
    const limitY = chartY + 12;
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = c.tertiary;
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.moveTo(chartX, limitY);
    ctx.lineTo(chartX + chartW, limitY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = c.muted;
    ctx.font = "600 11px ui-monospace, monospace";
    ctx.textAlign = "right";
    ctx.fillText(`${dict.canvasLimit} ↓ ${formatBandwidth(p.downKbps)}`, chartX + chartW, chartY - 2);

    const drawSeries = (series, color, fillAlpha) => {
      const stepX = chartW / (series.length - 1);
      ctx.beginPath();
      series.forEach((v, idx) => {
        const sx = chartX + idx * stepX;
        const sy = chartY + chartH - v * (chartH - 16);
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.25;
      ctx.stroke();

      ctx.lineTo(chartX + chartW, chartY + chartH);
      ctx.lineTo(chartX, chartY + chartH);
      ctx.closePath();
      ctx.save();
      ctx.globalAlpha = fillAlpha;
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    };

    drawSeries(this.downSeries, c.primary, 0.14);
    drawSeries(this.upSeries, c.tertiary, 0.1);

    // Axis ticks
    ctx.fillStyle = c.muted;
    ctx.font = "500 11px ui-monospace, monospace";
    ctx.textAlign = "left";
    ctx.fillText("-60 s", chartX, chartY + chartH + 16);
    ctx.textAlign = "center";
    ctx.fillText("-30 s", chartX + chartW / 2, chartY + chartH + 16);
    ctx.textAlign = "right";
    ctx.fillText(currentLang === "es" ? "ahora" : "now", chartX + chartW, chartY + chartH + 16);
  }
}

const simCanvas = document.getElementById("sim-canvas");
const simulator = simCanvas ? new NetworkSimulator(simCanvas) : null;

document.querySelectorAll(".chip[data-profile]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.profile;
    document.querySelectorAll(".chip[data-profile]").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip === btn));
    });
    updateSimulatorLabels(key, true);
    simulator?.setProfile(key);
  });
});

/* ---------- 4. Screens Scroll-Snap Carousel synced with 3 tabs & markers ---------- */
const carouselTrack = document.getElementById("screens-track");
const carouselSlides = Array.from(carouselTrack?.querySelectorAll(".carousel-slide") ?? []);
const screenTabs = Array.from(document.querySelectorAll(".screen-tab[data-slide-to]"));
const screenMarkers = Array.from(document.querySelectorAll(".marker-btn[data-slide-to]"));
const carouselCounter = document.getElementById("carousel-counter");

let activeSlideIdx = 0;
let settledSlideIdx = 0;
let pendingSlideIdx = null;
let scrollRaf = null;
let scrollEndTimer = null;

function setActiveSlideUI(index) {
  if (index === activeSlideIdx && carouselCounter?.textContent === `${index + 1} / ${carouselSlides.length}`) {
    return;
  }
  activeSlideIdx = index;
  screenTabs.forEach((btn, idx) => {
    if (idx === index) btn.setAttribute("aria-current", "true");
    else btn.removeAttribute("aria-current");
  });
  screenMarkers.forEach((btn, idx) => {
    if (idx === index) btn.setAttribute("aria-current", "true");
    else btn.removeAttribute("aria-current");
  });
  if (carouselCounter) {
    carouselCounter.textContent = `${index + 1} / ${carouselSlides.length}`;
  }
}

function getNearestSlideIndex() {
  if (!carouselTrack || !carouselSlides.length) return 0;
  const trackCenter = carouselTrack.scrollLeft + carouselTrack.clientWidth / 2;
  let bestIdx = 0;
  let bestDist = Infinity;
  carouselSlides.forEach((slide, idx) => {
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
    const dist = Math.abs(slideCenter - trackCenter);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = idx;
    }
  });
  return bestIdx;
}

function scrollToSlide(index, announceAfter = true) {
  if (!carouselTrack || !carouselSlides.length) return;
  const total = carouselSlides.length;
  const normalized = ((index % total) + total) % total;
  const targetSlide = carouselSlides[normalized];
  pendingSlideIdx = normalized;
  setActiveSlideUI(normalized);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  carouselTrack.scrollTo({
    left: targetSlide.offsetLeft,
    behavior: reduced ? "instant" : "smooth",
  });

  if (reduced && announceAfter && normalized !== settledSlideIdx) {
    settledSlideIdx = normalized;
    pendingSlideIdx = null;
    announceSlide(normalized);
  }
}

function announceSlide(index) {
  const dict = I18N[currentLang];
  const titles = [dict.tabSimulate, dict.tabParameters, dict.tabTelemetry];
  announce(dict.announceSlide(index + 1, carouselSlides.length, titles[index] || ""));
}

function handleCarouselSettled() {
  const nearest = getNearestSlideIndex();
  pendingSlideIdx = null;
  setActiveSlideUI(nearest);
  if (nearest !== settledSlideIdx) {
    settledSlideIdx = nearest;
    announceSlide(nearest);
  }
}

if (carouselTrack) {
  carouselTrack.addEventListener("scroll", () => {
    if (pendingSlideIdx === null && scrollRaf === null) {
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        setActiveSlideUI(getNearestSlideIndex());
      });
    }
    if (!("onscrollend" in window)) {
      clearTimeout(scrollEndTimer);
      scrollEndTimer = setTimeout(handleCarouselSettled, 140);
    }
  }, { passive: true });

  if ("onscrollend" in window) {
    carouselTrack.addEventListener("scrollend", handleCarouselSettled);
  }
}

document.querySelectorAll("[data-slide-to]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.slideTo);
    if (!Number.isNaN(idx)) scrollToSlide(idx);
  });
});

document.querySelectorAll("[data-carousel-dir]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const base = pendingSlideIdx ?? getNearestSlideIndex();
    const delta = btn.dataset.carouselDir === "next" ? 1 : -1;
    scrollToSlide(base + delta);
  });
});

screenTabs.forEach((tab, idx) => {
  tab.addEventListener("keydown", (event) => {
    let nextIdx = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % screenTabs.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + screenTabs.length) % screenTabs.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = screenTabs.length - 1;
    if (nextIdx !== null) {
      event.preventDefault();
      screenTabs[nextIdx].focus();
      scrollToSlide(nextIdx);
    }
  });
});

/* ---------- 5. Native Dialog Lightbox (with closedby & top-layer exit fallbacks) ---------- */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxClose = document.getElementById("lightbox-close");

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeLightbox() {
  if (!lightbox?.open) return;
  if (!supportsTopLayerExit()) {
    lightbox.setAttribute("data-closing", "");
    const animations = lightbox.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400)),
      ]);
    }
    if (!lightbox.hasAttribute("data-closing")) return;
    lightbox.removeAttribute("data-closing");
  }
  lightbox.close();
}

document.querySelectorAll(".shot-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    if (!lightbox || !lightboxImg || !lightboxTitle) return;
    const shotBase = trigger.dataset.lightboxShot;
    const isDark = getEffectiveScheme() === "dark";
    const resolvedShot =
      isDark && (shotBase === "simulate" || shotBase === "telemetry")
        ? `${shotBase}-dark`
        : shotBase;

    const titleMap = {
      simulate: I18N[currentLang].tabSimulate,
      parameters: I18N[currentLang].tabParameters,
      telemetry: I18N[currentLang].tabTelemetry,
    };

    lightboxImg.src = shotPath(resolvedShot, currentLang);
    const activeImg = trigger.querySelector(
      isDark ? 'img.only-dark, img[data-shot-theme="any"]' : 'img.only-light, img[data-shot-theme="any"]'
    );
    lightboxImg.alt = activeImg?.alt || titleMap[shotBase] || "OpenNetSim";
    lightboxTitle.textContent = titleMap[shotBase] || "OpenNetSim";
    lightbox.removeAttribute("data-closing");
    lightbox.showModal();
  });
});

lightboxClose?.addEventListener("click", () => closeLightbox());

lightbox?.addEventListener("cancel", (event) => {
  if (!supportsTopLayerExit()) {
    event.preventDefault();
    closeLightbox();
  }
});

// Fallback light-dismiss for browsers without <dialog closedby="any"> (Safari)
if (lightbox && !("closedBy" in HTMLDialogElement.prototype)) {
  lightbox.addEventListener("click", (event) => {
    if (event.target !== lightbox) return;
    const rect = lightbox.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) closeLightbox();
  });
}

/* ---------- 6. Scroll-reveal fallback when CSS Scroll-Driven Animations are unsupported ---------- */
if (
  !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
  window.matchMedia("(prefers-reduced-motion: no-preference)").matches
) {
  const revealEls = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("js-reveal-visible");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => {
    el.classList.add("js-reveal-pending");
    io.observe(el);
  });
}

/* ---------- 7. Copy to clipboard ---------- */
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const target = document.getElementById(btn.dataset.copyTarget);
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      const dict = I18N[currentLang];
      btn.textContent = dict.copiedBtn;
      announce(dict.copiedAnnounce);
      setTimeout(() => {
        btn.textContent = I18N[currentLang].copyBtn;
      }, 1800);
    } catch {}
  });
});

/* ---------- 8. Dynamic Latest GitHub Release (with sessionStorage cache + static fallback) ---------- */
let latestReleaseData = null;

function applyReleaseData(data) {
  if (!data?.tag) return;
  latestReleaseData = data;
  document.querySelectorAll("[data-release-version]").forEach((el) => {
    el.textContent = data.tag;
  });
  if (data.apkUrl) {
    document.querySelectorAll("[data-apk-link]").forEach((link) => {
      link.href = data.apkUrl;
    });
  }
  if (data.sizeLabel) {
    document.querySelectorAll("[data-release-size]").forEach((el) => {
      el.textContent = data.sizeLabel;
    });
  }
  if (data.apkName) {
    const cmd = document.getElementById("apksigner-cmd");
    if (cmd) cmd.textContent = `apksigner verify --print-certs ${data.apkName}`;
  }
  if (data.publishedAt) {
    const dateEl = document.querySelector("[data-release-date]");
    if (dateEl) {
      try {
        const formatted = new Intl.DateTimeFormat(currentLang === "es" ? "es-ES" : "en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }).format(new Date(data.publishedAt));
        dateEl.textContent = formatted;
      } catch {}
    }
  }
}

async function hydrateLatestRelease() {
  try {
    const cachedRaw = sessionStorage.getItem(STORAGE_RELEASE);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (Date.now() - cached.savedAt < RELEASE_CACHE_TTL_MS) {
        applyReleaseData(cached.data);
        return;
      }
    }
  } catch {}

  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return;
    const json = await res.json();
    const apk = json.assets?.find((a) => a.name?.endsWith(".apk"));
    const data = {
      tag: json.tag_name,
      apkUrl: apk?.browser_download_url || json.html_url,
      apkName: apk?.name,
      sizeLabel: apk?.size ? `${(apk.size / (1024 * 1024)).toFixed(2)} MB` : undefined,
      publishedAt: json.published_at,
    };
    applyReleaseData(data);
    try {
      sessionStorage.setItem(STORAGE_RELEASE, JSON.stringify({ savedAt: Date.now(), data }));
    } catch {}
  } catch {}
}

/* ---------- Init ---------- */
setLanguage(resolveInitialLanguage(), false);
hydrateLatestRelease();
