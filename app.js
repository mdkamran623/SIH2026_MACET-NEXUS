/* ============================================
   MAUSAM GANGA - Personalized Weather Intelligence
   Application Logic (Complete)
   ============================================ */

// ============================================
// STATE MANAGEMENT
// ============================================
const state = {
  user: {
    personas: [],
    location: null,
    language: "en",
    settings: {
      rainAlerts: true,
      severeAlerts: true,
      dailySummary: false
    }
  },
  weather: null,
  airQuality: null,
  currentPage: "home",
  onboardingStep: 1
};

// ============================================
// PERSONA CONFIGURATION (Event instead of Gymer)
// ============================================
const PERSONAS = {
  health: { name: "Health", icon: "🩺", color: "#66bb6a", iconBg: "rgba(102, 187, 106, 0.2)", weight: 80 },
  fitness: { name: "Fitness", icon: "🏃", color: "#ff9800", iconBg: "rgba(255, 152, 0, 0.2)", weight: 75 },
  beach: { name: "Beach", icon: "🏖️", color: "#42a5f5", iconBg: "rgba(66, 165, 245, 0.2)", weight: 70 },
  traveler: { name: "Traveler", icon: "✈️", color: "#ab47bc", iconBg: "rgba(171, 71, 188, 0.2)", weight: 65 },
  family: { name: "Family", icon: "👨‍👩‍👧", color: "#ec407a", iconBg: "rgba(236, 64, 122, 0.2)", weight: 72 },
  farmer: { name: "Farmer", icon: "🌾", color: "#8d6e63", iconBg: "rgba(141, 110, 99, 0.25)", weight: 78 },
  student: { name: "Student", icon: "📚", color: "#26c6da", iconBg: "rgba(38, 198, 218, 0.25)", weight: 68 },
  driver: { name: "Driver", icon: "🚗", color: "#78909c", iconBg: "rgba(120, 144, 156, 0.25)", weight: 76 },
  event: { name: "Event", icon: "🎉", color: "#ff4081", iconBg: "rgba(255, 64, 129, 0.2)", weight: 70 },
  general: { name: "General", icon: "🌤️", color: "#ffd54f", iconBg: "rgba(255, 213, 79, 0.2)", weight: 50 }
};

// ============================================
// WEATHER CODE MAPPING
// ============================================
const WEATHER_CODES = {
  0: { label: "Clear sky", icon: "☀️", bg: "clear" },
  1: { label: "Mainly clear", icon: "🌤️", bg: "clear" },
  2: { label: "Partly cloudy", icon: "⛅", bg: "clouds" },
  3: { label: "Overcast", icon: "☁️", bg: "clouds" },
  45: { label: "Foggy", icon: "🌫️", bg: "mist" },
  48: { label: "Rime fog", icon: "🌫️", bg: "mist" },
  51: { label: "Light drizzle", icon: "🌦️", bg: "rain" },
  53: { label: "Drizzle", icon: "🌦️", bg: "rain" },
  55: { label: "Dense drizzle", icon: "🌧️", bg: "rain" },
  56: { label: "Freezing drizzle", icon: "🌧️", bg: "rain" },
  57: { label: "Freezing drizzle", icon: "🌧️", bg: "rain" },
  61: { label: "Slight rain", icon: "🌦️", bg: "rain" },
  63: { label: "Rain", icon: "🌧️", bg: "rain" },
  65: { label: "Heavy rain", icon: "🌧️", bg: "rain" },
  66: { label: "Freezing rain", icon: "🌧️", bg: "rain" },
  67: { label: "Freezing rain", icon: "🌧️", bg: "rain" },
  71: { label: "Slight snow", icon: "🌨️", bg: "snow" },
  73: { label: "Snow", icon: "❄️", bg: "snow" },
  75: { label: "Heavy snow", icon: "❄️", bg: "snow" },
  77: { label: "Snow grains", icon: "🌨️", bg: "snow" },
  80: { label: "Rain showers", icon: "🌦️", bg: "rain" },
  81: { label: "Rain showers", icon: "🌧️", bg: "rain" },
  82: { label: "Violent showers", icon: "⛈️", bg: "rain" },
  85: { label: "Snow showers", icon: "🌨️", bg: "snow" },
  86: { label: "Snow showers", icon: "❄️", bg: "snow" },
  95: { label: "Thunderstorm", icon: "⛈️", bg: "thunderstorm" },
  96: { label: "Thunderstorm + hail", icon: "⛈️", bg: "thunderstorm" },
  99: { label: "Severe thunderstorm", icon: "⛈️", bg: "thunderstorm" }
};

function getWeatherInfo(code, lang = (typeof state !== "undefined" ? state.user.language : "en")) {
  const base = WEATHER_CODES[code] || { label: "Unknown", icon: "🌫️", bg: "clouds" };
  if (!lang || lang === "en") return base;
  const localized = getWeatherLabelLocalized(code, lang);
  return { ...base, label: localized };
}

const WEATHER_LABELS_I18N = {
  hi: { 0: "साफ़ आसमान", 1: "ज्यादातर साफ़", 2: "आंशिक बादल", 3: "बादल छाए हुए", 45: "कोहरा", 48: "कोहरा", 51: "हल्की बूंदाबांदी", 53: "बूंदाबांदी", 55: "घनी बूंदाबांदी", 56: "हिमी बूंदाबांदी", 57: "हिमी बूंदाबांदी", 61: "हल्की बारिश", 63: "बारिश", 65: "भारी बारिश", 66: "हिमी बारिश", 67: "हिमी बारिश", 71: "हल्की बर्फ़बारी", 73: "बर्फ़बारी", 75: "भारी बर्फ़बारी", 77: "बर्फ के कण", 80: "बारिश की बौछार", 81: "बारिश की बौछार", 82: "तेज बौछार", 85: "बर्फ़ की बौछार", 86: "बर्फ़ की बौछार", 95: "गरज के साथ बारिश", 96: "ओलों के साथ गरज", 99: "भयंकर गरज" },
  mr: { 0: "स्वच्छ आभास", 1: "मुख्यतः स्वच्छ", 2: "अर्धवट ढग", 3: "ढगाळ", 45: "धुके", 48: "धुके", 51: "हलकी दवापावसा", 53: "दवापावसा", 55: "घन दवापावसा", 56: "हिमवाही दवापावसा", 57: "हिमवाही दवापावसा", 61: "हलका पाऊस", 63: "पाऊस", 65: "जोरदार पाऊस", 66: "हिमवाही पाऊस", 67: "हिमवाही पाऊस", 71: "हलकी बर्फवादी", 73: "बर्फवादी", 75: "जोरदार बर्फवादी", 77: "बर्फ के कण", 80: "पावसाची झड", 81: "पावसाची झड", 82: "तीव्र झड", 85: "बर्फाची झड", 86: "बर्फाची झड", 95: "गडगडाटासह पाऊस", 96: "गारासह गडगडाट", 99: "प्रचंड गडगडाट" },
  ta: { 0: "தெளிவான வானம்", 1: "பெரும்பாலும் தெளிவு", 2: "பகுதி மேகமூட்டம்", 3: "மேகமூட்டம்", 45: "பனி", 48: "பனி", 51: "லேசான தூறல்", 53: "தூறல்", 55: "அடர் தூறல்", 56: "உறைவு தூறல்", 57: "உறைவு தூறல்", 61: "லேசான மழை", 63: "மழை", 65: "கன மழை", 66: "உறைவு மழை", 67: "உறைவு மழை", 71: "லேசான பனி", 73: "பனி", 75: "கன பனி", 77: "பனி துகள்கள்", 80: "மழை பெய்ச்சு", 81: "மழை பெய்ச்சு", 82: "வன்மையான பெய்ச்சு", 85: "பனி பெய்ச்சு", 86: "பனி பெய்ச்சு", 95: "டியுடன் மழை", 96: "ஆலாங்கல்லுடன் இடி", 99: "கடும் இடி" },
  te: { 0: "స్వచ్ఛమైన ఆకాశం", 1: "ఎక్కువగా స్వచ్ఛం", 2: "పాక్షిక మేఘావృతం", 3: "మేఘావృతం", 45: "పొగమంచు", 48: "పొగమంచు", 51: "సన్నని చినుకులు", 53: "చినుకులు", 55: "దట్టమైన చినుకులు", 56: "గడ్డకట్టే చినుకులు", 57: "గడ్డకట్టే చినుకులు", 61: "సన్నని వర్షం", 63: "వర్షం", 65: "భారీ వర్షం", 66: "గడ్డకట్టే వర్షం", 67: "గడ్డకట్టే వర్షం", 71: "సన్నని మంచు", 73: "మంచు", 75: "భారీ మంచు", 77: "మంచు రేణువులు", 80: "వర్షపు జల్లులు", 81: "వర్షపు జల్లులు", 82: "తీవ్రమైన జల్లులు", 85: "మంచు జల్లులు", 86: "మంచు జల్లులు", 95: "ఉరుముతో వర్షం", 96: "వడగండ్లతో ఉరుము", 99: "తీవ్రమైన ఉరుము" },
  bn: { 0: "পরিষ্কার আকাশ", 1: "অধিকাংশ পরিষ্কার", 2: "আংশিক মেঘলা", 3: "মেঘাচ্ছন্ন", 45: "কুয়াশা", 48: "কুয়াশা", 51: "হালকা গুঁড়ি বৃষ্টি", 53: "গুঁড়ি বৃষ্টি", 55: "ঘন গুঁড়ি বৃষ্টি", 56: "হিমায়িত গুঁড়ি বৃষ্টি", 57: "হিমায়িত গুঁড়ি বৃষ্টি", 61: "হালকা বৃষ্টি", 63: "বৃষ্টি", 65: "ভারী বৃষ্টি", 66: "হিমায়িত বৃষ্টি", 67: "হিমায়িত বৃষ্টি", 71: "হালকা তুষারপাত", 73: "তুষারপাত", 75: "ভারী তুষারপাত", 77: "তুষার দানা", 80: "বৃষ্টির ঝাপটা", 81: "বৃষ্টির ঝাপটা", 82: "প্রবল ঝাপটা", 85: "তুষারের ঝাপটা", 86: "তুষারের ঝাপটা", 95: "বজ্রবৃষ্টি", 96: "শিলাসহ বজ্রপাত", 99: "ভয়াবহ বজ্রপাত" }
};

function getWeatherLabelLocalized(code, lang) {
  const labels = WEATHER_LABELS_I18N[lang];
  if (labels && labels[code]) return labels[code];
  return WEATHER_CODES[code]?.label || "Unknown";
}

// ============================================
// PWA INSTALL & SERVICE WORKER
// ============================================


function setupPWAInstall() {
  let deferredPrompt = null;
  const installModal = document.getElementById('installModal');
  const btnYes = document.getElementById('installModalYes');
  const btnNo = document.getElementById('installModalNo');
  const textP = installModal ? installModal.querySelector('p') : null;

  if (!installModal || !btnYes || !btnNo) return;

  const isInstalled = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.navigator.standalone === true;

  const isMobile = () =>
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    window.innerWidth <= 768;

  const showInstallModal = () => {
    if (!isInstalled() && isMobile()) {
      installModal.style.display = 'block';
    }
  };

  const hideInstallModal = () => {
    installModal.style.display = 'none';
  };

  if (isInstalled()) {
    hideInstallModal();
    return;
  }

  // Android/Chromium: capture the real install prompt.
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    btnYes.style.display = 'block';
    if (textP) textP.textContent = 'Install Mausam Ganga on your home screen for a full app experience.';
    showInstallModal();
  });

  // Some Chromium versions fire this when the install UI becomes available.
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    hideInstallModal();
  });

  btnYes.addEventListener('click', async () => {
    if (deferredPrompt) {
      const promptEvent = deferredPrompt;
      deferredPrompt = null;

      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice && choice.outcome === 'accepted') {
          hideInstallModal();
          return;
        }
      } catch (error) {
        console.warn('PWA install prompt failed:', error);
      }

      // If the native prompt was dismissed/failed, keep the manual option.
      if (textP) {
        textP.innerHTML = '<strong>Install manually:</strong> Browser Menu (⋮) → Add to Home screen / Install app.';
      }
      btnYes.textContent = 'Got it';
      btnYes.onclick = hideInstallModal;
      return;
    }

    // iOS Safari does not support beforeinstallprompt; give the correct manual path.
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      if (textP) {
        textP.innerHTML = '<strong>iPhone/iPad:</strong> tap Share (□↑) → Add to Home Screen.';
      }
    } else {
      if (textP) {
        textP.innerHTML = '<strong>Install:</strong> Browser Menu (⋮) → Add to Home screen / Install app.';
      }
    }
    btnYes.style.display = 'none';
    btnNo.style.display = 'block';
  });

  btnNo.addEventListener('click', hideInstallModal);

  // Always offer the in-app install UI on mobile, even if beforeinstallprompt
  // is delayed by the browser. The native prompt itself is only invoked after
  // the user taps Install Now.
  if (isMobile()) {
    setTimeout(showInstallModal, 1800);
  }
}

// ============================================
// SERVICE WORKER REGISTRATION
// ============================================
function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  // Service workers require HTTPS (or localhost). Netlify/GitHub Pages are HTTPS.
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./sw.js', { scope: './' });
      console.log('Mausam Ganga Service Worker registered:', registration.scope);

      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        newWorker?.addEventListener('statechange', () => {
          if (newWorker.state === 'activated') {
            window.location.reload(); // new SW active, refresh once to load fresh assets
          }
        });
      });
    } catch (error) {
      console.error('Mausam Ganga Service Worker registration failed:', error);
    }
  });
}
// ============================================
// INITIALIZATION
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  loadUserState();
  setupIntroSplash();
  setupWelcomePage();
  setupOnboarding();
  setupNavigation();
  setupSearch();
  setupSettings();
  setupPWAInstall();
  registerServiceWorker();
  setupVoiceButton();
  applyTranslations();
});

// ============================================
// CINEMATIC INTRO SPLASH
// ============================================
function setupIntroSplash() {
  const intro = document.getElementById("introSplash");
  const enter = document.getElementById("btnIntroEnter");
  const skip = document.getElementById("btnIntroSkip");
  if (!intro) return;

  document.getElementById("welcomePage").style.display = "none";
  document.getElementById("onboarding").style.display = "none";
  document.getElementById("mainApp").style.display = "none";
  intro.style.display = "flex";

  let closed = false;
  const revealWelcome = () => {
    if (closed) return;
    closed = true;
    intro.classList.add("intro-exit");
    setTimeout(() => {
      intro.style.display = "none";
      intro.classList.remove("intro-exit");
      const welcome = document.getElementById("welcomePage");
      welcome.style.display = "flex";
      welcome.classList.remove("welcome-reveal");
      void welcome.offsetWidth;
      welcome.classList.add("welcome-reveal");
    }, 720);
  };

  enter?.addEventListener("click", revealWelcome);
  skip?.addEventListener("click", revealWelcome);
  setTimeout(revealWelcome, 5200);
}

// ============================================
// WELCOME PAGE
// ============================================
function setupWelcomePage() {
  const btnWelcome = document.getElementById("btnWelcomeNext");
  if (btnWelcome) {
    btnWelcome.addEventListener("click", () => {
      document.getElementById("welcomePage").classList.add("welcome-exit");
      setTimeout(() => {
        document.getElementById("welcomePage").style.display = "none";
        document.getElementById("welcomePage").classList.remove("welcome-exit");
        document.getElementById("onboarding").style.display = "flex";
        document.getElementById("onboarding").classList.remove("onboarding-enter");
        void document.getElementById("onboarding").offsetWidth;
        document.getElementById("onboarding").classList.add("onboarding-enter");
        state.user.personas = [];
        document.querySelectorAll("#personaGrid .persona-card").forEach(card => card.classList.remove("selected"));
        const btnNext = document.getElementById("btnNextStep");
        if (btnNext) btnNext.style.display = "none";
        showOnboardingStep(1);
      }, 420);
    });
  }
}

function showOnboardingStep(step) {
  state.onboardingStep = step;
  document.querySelectorAll(".onboarding-progress .step").forEach(s => {
    const sStep = parseInt(s.dataset.step);
    s.classList.toggle("active", sStep === step);
  });
  document.querySelectorAll(".onboarding-step").forEach(s => {
    const sStep = parseInt(s.dataset.step);
    if (sStep === step) {
      s.style.display = "block";
      s.classList.remove("step-enter");
      void s.offsetWidth;
      s.classList.add("step-enter");
    } else {
      s.style.display = "none";
      s.classList.remove("step-enter");
    }
  });
  const btnNext = document.getElementById("btnNextStep");
  const btnGetStarted = document.getElementById("btnGetStarted");
  if (step === 1) {
    btnNext.style.display = "none";
    btnGetStarted.style.display = "none";
  } else if (step === 2) {
    btnNext.style.display = "none";
    btnGetStarted.style.display = "none";
  } else {
    btnNext.style.display = "none";
    btnGetStarted.style.display = "block";
    updateGetStartedButton();
  }
}

function goToNextOnboardingStep() {
  if (state.onboardingStep < 3) {
    showOnboardingStep(state.onboardingStep + 1);
  }
}

// ============================================
// USER STATE PERSISTENCE
// ============================================
function saveUserState() {
  try { localStorage.setItem("mausam_user", JSON.stringify(state.user)); }
  catch (err) { console.warn("Could not save user state:", err); }
}

function loadUserState() {
  try {
    const saved = localStorage.getItem("mausam_user");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object") state.user = { ...state.user, ...parsed };
    }
  } catch (err) {
    console.warn("Could not restore saved user state; resetting local preferences.", err);
    try { localStorage.removeItem("mausam_user"); } catch (_) {}
  }

  if (!Array.isArray(state.user.personas)) state.user.personas = [];
  if (!state.user.language) state.user.language = "en";
  state.user.settings = {
    rainAlerts: true, severeAlerts: true, dailySummary: false,
    ...(state.user.settings && typeof state.user.settings === "object" ? state.user.settings : {})
  };
  if (state.user.location) {
    const lat = Number(state.user.location.lat);
    const lon = Number(state.user.location.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      state.user.location = null;
    } else {
      state.user.location.lat = lat;
      state.user.location.lon = lon;
    }
  }
}

// ✅ यह NEW function यहाँ ADD करें
function updateLocationDisplay() {
  if (!state.user.location) return;
  const name = state.user.location.name || 'My Location';
  ['currentLocationName', 'heroLocation', 'settingsLocationValue'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = name;
  });
}

// ============================================
// [HIGHLIGHT] ✅ ADD THIS FUNCTION (GLOBAL SCOPE)
// ============================================
function updateGetStartedButton() {
  const ready = state.user.personas.length > 0 && state.user.location !== null;
  const btn = document.getElementById("btnGetStarted");
  if (btn) btn.disabled = !ready;
}
// ============================================

// ============================================
// ONBOARDING
// ============================================
function setupOnboarding() {
  const personaGrid = document.getElementById("personaGrid");
  const btnGetStarted = document.getElementById("btnGetStarted");
  const btnNextStep = document.getElementById("btnNextStep");
  const locationInput = document.getElementById("locationInput");
  const locationSuggestions = document.getElementById("locationSuggestions");
  const btnGps = document.getElementById("btnGps");

  if (btnNextStep) btnNextStep.style.display = "none";

  setupLanguageSelector();

  if (!personaGrid || !locationInput || !locationSuggestions || !btnGps || !btnGetStarted) return;

  personaGrid.querySelectorAll(".persona-card").forEach(card => {
    card.addEventListener("click", () => {
      const persona = card.dataset.persona;
      personaGrid.querySelectorAll(".persona-card").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      state.user.personas = [persona];
      setTimeout(() => showOnboardingStep(2), 360);
    });
  });

  let searchTimer;
  locationInput.addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    const query = e.target.value.trim();
    if (query.length < 2) {
      locationSuggestions.innerHTML = "";
      return;
    }
    searchTimer = setTimeout(() => searchLocations(query, locationSuggestions, true), 400);
  });

  // ---------- GPS BUTTON - HIGH ACCURACY ----------
  // IMPORTANT: Weather is fetched from the GPS coordinates themselves.
  // Reverse-geocoding is used ONLY for the display name and must never
  // replace/round the coordinates used by the weather API.
  const originalGpsText = btnGps.innerHTML;

  btnGps.addEventListener("click", async () => {
    if (btnGps.disabled) return;

    btnGps.disabled = true;
    btnGps.innerHTML =
      '<span class="spinner" style="width:20px;height:20px;border-width:2px;"></span> ' +
      t("detecting");

    try {
      if (!navigator.geolocation) {
        throw new Error("GEO_UNSUPPORTED");
      }

      const pos = await getHighAccuracyPosition();
      const { latitude, longitude, accuracy } = pos.coords;

      // Basic coordinate validation.
      if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        latitude < -90 || latitude > 90 ||
        longitude < -180 || longitude > 180
      ) {
        throw new Error("INVALID_COORDINATES");
      }

      console.log(
        `📍 GPS acquired: ${latitude.toFixed(6)}, ${longitude.toFixed(6)} ` +
        `(accuracy ≈ ${Math.round(accuracy || 0)}m)`
      );

      // Keep the ORIGINAL GPS coordinates at full precision.
      // Do NOT use reverse-geocoded coordinates for weather.
      state.user.location = {
        name: `📍 ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
        lat: latitude,
        lon: longitude,
        accuracy: Number.isFinite(accuracy) ? accuracy : null,
        source: "gps",
        updatedAt: Date.now()
      };

      locationInput.value = state.user.location.name;
      updateGetStartedButton();

      // Resolve a friendly name, but preserve the GPS lat/lon.
      const loc = await reverseGeocode(latitude, longitude);
      state.user.location = {
        ...state.user.location,
        name: loc?.name || "My Location",
        lat: latitude,
        lon: longitude,
        accuracy: Number.isFinite(accuracy) ? accuracy : null,
        source: "gps",
        updatedAt: Date.now()
      };

      locationInput.value = state.user.location.name;
      updateGetStartedButton();
      saveUserState();

      // If onboarding location was selected, immediately verify the exact
      // coordinates with a fresh weather request when Get Started is used.
      console.log("🌦️ Weather coordinates locked to GPS:", {
        lat: state.user.location.lat,
        lon: state.user.location.lon,
        accuracy: state.user.location.accuracy
      });

      btnGps.innerHTML = '✅ ' + t("use_gps");
      setTimeout(() => {
        btnGps.innerHTML = originalGpsText;
        btnGps.disabled = false;
      }, 2000);

    } catch (err) {
      console.error("GPS processing error:", err);

      let message = t("geo_denied");
      if (err.message === "GEO_UNSUPPORTED") {
        message = t("geo_unsupported");
      } else if (err.code === 1) {
        message = t("geo_permission_denied");
      } else if (err.code === 2) {
        message = t("geo_position_unavailable");
      } else if (err.code === 3) {
        message = t("geo_timeout");
      }

      alert(message);
      btnGps.innerHTML = originalGpsText;
      btnGps.disabled = false;
    }
  });

  // Get a fresh GPS position. maximumAge=0 prevents an old cached position
  // from being accepted as the current location.
  function getHighAccuracyPosition() {
    return new Promise((resolve, reject) => {
      let best = null;
      let watchId = null;
      let settled = false;
      const timer = setTimeout(() => {
        if (best) finish(best);
        else finish(null, { code: 3, message: "Location timeout" });
      }, 15000);

      const finish = (result, error) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (watchId !== null) navigator.geolocation.clearWatch(watchId);
        error ? reject(error) : resolve(result);
      };

      const accept = (pos) => {
        const accuracy = Number(pos?.coords?.accuracy);
        if (!best || (Number.isFinite(accuracy) && accuracy < Number(best.coords.accuracy))) best = pos;
        if (Number.isFinite(accuracy) && accuracy <= 50) finish(best);
      };

      try {
        watchId = navigator.geolocation.watchPosition(
          accept,
          (err) => { if (!best) finish(null, err); },
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
        );
      } catch (err) {
        finish(null, err);
      }
    });
  }

  // ---------- GET STARTED BUTTON ----------
  btnGetStarted.addEventListener("click", () => {
    saveUserState();
    showMainApp();
    fetchWeatherData();
    applyTranslations();
  });
}
// ============================================
// LANGUAGE SELECTOR
// ============================================
function setupLanguageSelector() {
  const selector = document.getElementById("langSelector");
  if (!selector) return;
  selector.innerHTML = "";
  Object.entries(LANGUAGES).forEach(([code, lang]) => {
    const item = document.createElement("div");
    item.className = "lang-item" + (state.user.language === code ? " selected" : "");
    item.dataset.lang = code;
    item.innerHTML = `<span class="lang-flag">${lang.flag}</span><span class="lang-name">${lang.nativeName}</span>`;
    item.addEventListener("click", () => {
      state.user.language = code;
      selector.querySelectorAll(".lang-item").forEach(i => i.classList.remove("selected"));
      item.classList.add("selected");
      applyTranslations();
      saveUserState();
      setTimeout(() => showOnboardingStep(3), 420);
    });
    selector.appendChild(item);
  });
}

function setupSettingsLanguageSelector() {
  const selector = document.getElementById("settingsLangSelector");
  if (!selector) return;
  selector.innerHTML = "";
  Object.entries(LANGUAGES).forEach(([code, lang]) => {
    const item = document.createElement("div");
    item.className = "lang-item" + (state.user.language === code ? " selected" : "");
    item.dataset.lang = code;
    item.innerHTML = `<span class="lang-flag">${lang.flag}</span><span class="lang-name">${lang.nativeName}</span>`;
    item.addEventListener("click", () => {
      state.user.language = code;
      saveUserState();
      selector.querySelectorAll(".lang-item").forEach(i => i.classList.remove("selected"));
      item.classList.add("selected");
      applyTranslations();
      if (state.weather) {
        renderWeather();
        renderSmartCards();
        renderDecisionCenter();
        renderHourlyForecast();
        renderDailyForecast();
        renderAIDashboard();
      }
    });
    selector.appendChild(item);
  });
}

// ============================================
// APPLY TRANSLATIONS
// ============================================
function applyTranslations() {
  const lang = state.user.language || "en";
  document.documentElement.lang = lang === "ar" ? "ar" : lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  setText("onboardingTitle", t("app_name"));
  setText("onboardingTagline", t("tagline"));
  setText("choosePersonasTitle", t("choose_personas"));
  setText("choosePersonasDesc", t("select_desc"));
  setText("languageSectionTitle", t("select_language"));
  setText("locationSectionTitle", t("your_location"));
  const locInput = document.getElementById("locationInput");
  if (locInput) locInput.placeholder = t("search_city");
  const searchInput = document.getElementById("searchInput");
  if (searchInput) searchInput.placeholder = t("search_city");
  const btnGps = document.getElementById("btnGps");
  if (btnGps) btnGps.innerHTML = "<span>🛰️</span> " + t("use_gps");
  const btnGetStarted = document.getElementById("btnGetStarted");
  if (btnGetStarted) btnGetStarted.textContent = t("get_started") + " →";
  const btnNextStep = document.getElementById("btnNextStep");
  if (btnNextStep) btnNextStep.textContent = "Next →";
  document.querySelectorAll(".persona-card").forEach(card => {
    const persona = card.dataset.persona;
    const nameEl = card.querySelector(".persona-name");
    const descEl = card.querySelector(".persona-desc");
    if (nameEl) nameEl.textContent = t("persona_" + persona);
    if (descEl) descEl.textContent = t("persona_desc_" + persona);
  });
  setText("smartCardsTitle", "⚡ " + t("smart_cards"));
  setText("hourlyTitle", "🕐 " + t("hourly_forecast"));
  setText("dailyTitle", "📅 " + t("daily_forecast"));
  setText("qmHumidityLabel", t("humidity"));
  setText("qmWindLabel", t("wind"));
  setText("qmUvLabel", t("uv_index"));
  document.querySelectorAll(".nav-item").forEach(item => {
    const page = item.dataset.page;
    const labelEl = item.querySelector(".nav-label");
    if (labelEl) labelEl.textContent = t(page);
  });
  setText("settingsGroupPrefs", t("preferences"));
  setText("settingsMyPersonasLabel", t("my_personas"));
  setText("settingsLocationLabel", t("location"));
  setText("settingsTempUnitLabel", t("temp_unit"));
  setText("settingsGroupNotif", t("notifications"));
  setText("settingsRainAlertsLabel", t("rain_alerts"));
  setText("settingsSevereWeatherLabel", t("severe_weather"));
  setText("settingsDailySummaryLabel", t("daily_summary"));
  setText("settingsGroupAbout", t("about"));
  setText("settingsVersionLabel", t("version"));
  setText("settingsResetLabel", t("reset_app"));
  setText("settingsLanguageLabel", t("language"));
  setText("settingsLangSectionTitle", t("select_language"));
  setText("profileName", t("mausam_user"));
  const settingsPersonasValue = document.getElementById("settingsPersonasValue");
  if (settingsPersonasValue) settingsPersonasValue.textContent = t("edit") + " →";
  document.title = t("app_name") + " - " + t("tagline");
  if (typeof applyVoiceTranslations === "function") applyVoiceTranslations();
  if (typeof applyAIDashboardTranslations === "function") applyAIDashboardTranslations();
  if (typeof renderAIDashboard === "function" && state.weather) renderAIDashboard();
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// ============================================
// LOCATION SEARCH
// ============================================
// ============================================
// LOCATION SEARCH — SMART INDIA PRIORITY
// ============================================
async function searchLocations(query, container, isOnboarding = false) {
  try {
    const cleanQuery = query.trim().replace(/\s+/g, " ");

    if (cleanQuery.length < 2) return;

    const langCode = (state.user.language || "en").substring(0, 2);

    // Get multiple results instead of only relying on API's first result
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanQuery)}&count=10&language=${langCode}&format=json`
    );

    if (!res.ok) {
      throw new Error(`Geocoding API HTTP ${res.status}`);
    }

    const data = await res.json();
    let results = Array.isArray(data.results) ? data.results : [];

    if (results.length === 0) {
      container.innerHTML =
        '<div style="padding:16px;text-align:center;color:rgba(255,255,255,0.4);font-size:13px;">' +
        t("no_cities") +
        "</div>";
      return;
    }

    const q = cleanQuery.toLowerCase();

    // Smart ranking:
    // 1. Exact city-name match
    // 2. India result
    // 3. Higher population
    results.sort((a, b) => {
      const aName = (a.name || "").toLowerCase();
      const bName = (b.name || "").toLowerCase();

      const aExact = aName === q ? 1 : 0;
      const bExact = bName === q ? 1 : 0;

      if (aExact !== bExact) {
        return bExact - aExact;
      }

      const aIndia = a.country_code === "IN" ? 1 : 0;
      const bIndia = b.country_code === "IN" ? 1 : 0;

      if (aIndia !== bIndia) {
        return bIndia - aIndia;
      }

      return (Number(b.population) || 0) - (Number(a.population) || 0);
    });

    container.innerHTML = "";

    results.forEach(loc => {
      const item = document.createElement("div");
      item.className = "location-suggestion-item";

      const countryFlag = countryToFlag(loc.country_code);

      const locationParts = [];

      if (loc.name) locationParts.push(loc.name);

      if (loc.admin1 && loc.admin1 !== loc.name) {
        locationParts.push(loc.admin1);
      }

      if (loc.country && loc.country !== loc.name) {
        locationParts.push(loc.country);
      }

      const displayName = locationParts.join(", ");

      item.innerHTML = `
        <span>${countryFlag}</span>
        <span>
          <strong>${loc.name || "Unknown"}</strong>
          ${loc.admin1 ? `, ${loc.admin1}` : ""}
          ${loc.country ? `, ${loc.country}` : ""}
        </span>
      `;

      item.addEventListener("click", () => {
        state.user.location = {
          name: displayName,
          lat: Number(loc.latitude),
          lon: Number(loc.longitude),
          source: "search",
          updatedAt: Date.now()
        };

        if (isOnboarding) {
          const locationInput = document.getElementById("locationInput");

          if (locationInput) {
            locationInput.value = state.user.location.name;
          }

          updateGetStartedButton();
          container.innerHTML = "";
        } else {
          const searchInput = document.getElementById("searchInput");
          const searchOverlay = document.getElementById("searchOverlay");

          if (searchInput) {
            searchInput.value = "";
          }

          if (searchOverlay) {
            searchOverlay.classList.remove("active");
          }

          saveUserState();
          fetchWeatherData();
        }
      });

      container.appendChild(item);
    });

  } catch (err) {
    console.error("Location search error:", err);

    container.innerHTML =
      '<div style="padding:16px;text-align:center;color:rgba(255,255,255,0.4);font-size:13px;">' +
      t("search_failed") +
      "</div>";
  }
}

// ============================================
// REVERSE GEOCODING (MAX PRECISION - Nominatim zoom=20)
// ============================================
async function reverseGeocode(lat, lon) {
  console.log(`🔍 Reverse geocoding: lat=${lat}, lon=${lon}`);

  // ---------- PRIMARY: Nominatim, zoom=20 = building/road level (max detail) ----------
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=20&addressdetails=1&accept-language=${state.user.language || 'en'}`,
      {
        signal: controller.signal,
        headers: {
          'User-Agent': 'MausamGanga/2.0 (contact@example.com)',
          'Accept': 'application/json'
        }
      }
    );
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error(`Nominatim HTTP ${res.status}`);
    const data = await res.json();
    console.log('📍 Nominatim response:', data);

    if (data && data.address) {
      const addr = data.address;

      // ---------- MOST exact first: house/road/amenity level ----------
      const exact =
        addr.amenity ||
        addr.building ||
        (addr.house_number && addr.road ? `${addr.house_number} ${addr.road}` : addr.road) ||
        addr.residential ||
        addr.neighbourhood ||
        addr.suburb ||
        addr.quarter ||
        addr.city_district;

      const locality =
        addr.neighbourhood ||
        addr.suburb ||
        addr.city_district ||
        addr.quarter ||
        addr.village ||
        addr.town ||
        addr.municipality ||
        addr.city;

      const city = addr.city || addr.town || addr.village || addr.municipality || '';
      const state_ = addr.state || addr.province || addr.region || '';
      const country = addr.country || '';

      let parts = [];
      if (exact) parts.push(exact);
      if (locality && locality !== exact) parts.push(locality);
      if (city && city !== locality && city !== exact) parts.push(city);
      if (state_ && !parts.includes(state_)) parts.push(state_);
      else if (parts.length === 0 && country) parts.push(country);

      if (parts.length === 0) {
        parts = [addr.county || addr.state || 'My Location'];
      }

      // keep it readable: exact + city max (avoid overly long strings)
      const name = parts.filter(Boolean).slice(0, 3).join(', ');
      console.log(`✅ Nominatim resolved (max precision): "${name}"`);
      return { name: name || 'My Location', lat, lon, exact: true };
    }
  } catch (e) {
    console.warn('⚠️ Nominatim failed:', e.message || e);
  }

  // ---------- SECONDARY: Open-Meteo ----------
  try {
    const langCode = (state.user.language || 'en').substring(0, 2);
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&lang=${langCode}&format=json`
    );
    if (!res.ok) throw new Error(`Open-Meteo HTTP ${res.status}`);
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      const loc = data.results[0];
      const parts = [];
      if (loc.name) parts.push(loc.name);
      if (loc.admin1 && loc.admin1 !== loc.name) parts.push(loc.admin1);
      else if (loc.country && loc.country !== loc.name) parts.push(loc.country);
      const name = parts.filter(Boolean).join(', ') || 'My Location';
      return { name, lat, lon, exact: false };
    }
  } catch (e) {
    console.warn('⚠️ Open-Meteo reverse geocoding failed:', e.message || e);
  }

  // ---------- TERTIARY: BigDataCloud ----------
  try {
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=${state.user.language || 'en'}`
    );
    if (!res.ok) throw new Error(`BigDataCloud HTTP ${res.status}`);
    const data = await res.json();
    if (data && data.locality) {
      const parts = [];
      if (data.locality) parts.push(data.locality);
      if (data.city && data.city !== data.locality) parts.push(data.city);
      if (data.principalSubdivision && data.principalSubdivision !== data.locality && data.principalSubdivision !== data.city) {
        parts.push(data.principalSubdivision);
      } else if (data.countryName && data.countryName !== data.locality && data.countryName !== data.city) {
        parts.push(data.countryName);
      }
      const name = parts.filter(Boolean).join(', ') || 'My Location';
      return { name, lat, lon, exact: false };
    }
  } catch (e) {
    console.warn('⚠️ BigDataCloud reverse geocoding failed:', e.message || e);
  }

  // ---------- FINAL FALLBACK: exact coordinates (always 100% accurate, even if no name) ----------
  console.warn('❌ All reverse geocoding services failed — using coordinate fallback.');
  return { name: `📍 ${lat.toFixed(4)}, ${lon.toFixed(4)}`, lat, lon, exact: true };
}

// ============================================
// SHOW MAIN APP
// ============================================
function showMainApp() {
  document.getElementById("welcomePage").style.display = "none";
  document.getElementById("onboarding").style.display = "none";
  document.getElementById("mainApp").style.display = "block";
  updateLocationDisplay();
  updateProfilePersonas();
}

// ============================================
// HOURLY DATA INDEX — TIMEZONE SAFE
// Open-Meteo returns hourly timestamps in the requested location timezone.
// Never use browser getHours() as an array index.
// ============================================
function getHourlyIndex(w, targetTime = null) {
  const times = w?.hourly?.time;
  if (!Array.isArray(times) || times.length === 0) return 0;

  // The API current.time and hourly.time share the same local timezone when
  // timezone=auto is used. Matching the YYYY-MM-DDTHH prefix avoids parsing
  // a timezone-less API timestamp in the browser's timezone.
  const target = targetTime || w?.current?.time;
  if (typeof target === 'string') {
    const hourKey = target.slice(0, 13);
    const exact = times.findIndex(t => typeof t === 'string' && t.slice(0, 13) === hourKey);
    if (exact >= 0) return exact;
  }

  const targetMs = target instanceof Date ? target.getTime() : Date.now();
  let best = 0;
  let bestDiff = Infinity;
  times.forEach((value, index) => {
    const ms = Date.parse(value);
    if (!Number.isNaN(ms)) {
      const diff = Math.abs(ms - targetMs);
      if (diff < bestDiff) { bestDiff = diff; best = index; }
    }
  });
  return best;
}

function getSafeArrayValue(arr, index, fallback = 0) {
  const value = Array.isArray(arr) ? arr[index] : undefined;
  return Number.isFinite(Number(value)) ? Number(value) : fallback;
}

// ============================================
// WEATHER DATA FETCH
// ============================================
async function fetchWeatherData() {
  if (!state.user.location) return;
  const { lat, lon } = state.user.location;
  document.getElementById("currentTemp").textContent = "--";
  document.getElementById("currentCondition").textContent = t("loading");
  const params = new URLSearchParams({
    latitude: lat, longitude: lon,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,cloud_cover",
    hourly: "temperature_2m,relative_humidity_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,uv_index,visibility,pressure_msl",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max",
    timezone: "auto", forecast_days: 7
  });
  try {
    // Cache-bust weather requests so a previous API response cannot be reused.
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
    const res = await fetch(weatherUrl, { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Weather API HTTP ${res.status}`);
    }
    const data = await res.json();
    if (!data || !data.current) {
      throw new Error(data?.reason || "Invalid weather API response");
    }

    // Keep a record of the exact coordinates used for this weather response.
    data._location = {
      lat: Number(lat),
      lon: Number(lon),
      source: state.user.location.source || "unknown",
      accuracy: state.user.location.accuracy ?? null
    };

    state.weather = data;
    renderWeather();
    renderSmartCards();
    renderDecisionCenter();
    renderHourlyForecast();
    renderDailyForecast();
    if (typeof renderAIDashboard === "function") renderAIDashboard();
  } catch (err) {
    document.getElementById("currentCondition").textContent = t("failed_load");
    console.error("Weather fetch error:", err);
  }
}

// ============================================
// RENDER CURRENT WEATHER
// ============================================
function renderWeather() {
  const w = state.weather;
  if (!w || !w.current) return;
  const code = w.current.weather_code;
  const info = getWeatherInfo(code);
  const isDay = w.current.is_day === 1;
  const temp = Math.round(w.current.temperature_2m);
  const feels = Math.round(w.current.apparent_temperature);
  const iconEl = document.getElementById("weatherIconLarge");
  iconEl.textContent = isDay ? info.icon : getNightIcon(code);
  document.getElementById("currentTemp").textContent = temp;
  document.getElementById("currentCondition").textContent = info.label;
  document.getElementById("feelsLike").textContent = t("feels_like") + " " + feels + "°";
  document.getElementById("heroLocation").textContent = state.user.location.name;
  document.getElementById("qmHumidity").textContent = `${w.current.relative_humidity_2m}%`;
  document.getElementById("qmWind").textContent = Math.round(w.current.wind_speed_10m);
  const uvIndex = getSafeArrayValue(w.hourly?.uv_index, getHourlyIndex(w), 0);
  document.getElementById("qmUv").textContent = Math.round(uvIndex);
  document.getElementById("qmPressure").textContent = Math.round(w.current.pressure_msl);
  const bgClass = isDay ? `weather-bg-${info.bg}` : "weather-bg-night";
  document.body.className = bgClass;
  updateWeatherScene(code, isDay);
}

function getNightIcon(code) {
  if (code === 0 || code === 1) return "🌙";
  if (code === 2) return "☁️";
  if (code >= 51 && code <= 67) return "🌧️";
  if (code >= 71 && code <= 77) return "❄️";
  if (code >= 95) return "⛈️";
  return "🌙";
}

function handleRainAnimation(show) {
  let rainBg = document.querySelector(".rain-bg");
  if (show) {
    if (!rainBg) {
      rainBg = document.createElement("div");
      rainBg.className = "rain-bg";
      rainBg.style.cssText = "position:fixed;top:0;left:50%;transform:translateX(-50%);width:100%;max-width:480px;height:100vh;pointer-events:none;z-index:0;overflow:hidden;";
      document.body.appendChild(rainBg);
      for (let i = 0; i < 80; i++) {
        const drop = document.createElement("div");
        drop.className = "raindrop";
        drop.style.left = Math.random() * 100 + "%";
        drop.style.height = 12 + Math.random() * 18 + "px";
        drop.style.animationDuration = 0.4 + Math.random() * 0.6 + "s";
        drop.style.animationDelay = Math.random() * 2 + "s";
        drop.style.opacity = 0.3 + Math.random() * 0.5;
        rainBg.appendChild(drop);
      }
    }
  } else if (rainBg) {
    rainBg.remove();
  }
}

// ============================================
// REALISTIC WEATHER SCENE ANIMATIONS
// ============================================
function updateWeatherScene(weatherCode, isDay) {
  const existing = document.querySelector(".weather-scene");
  if (existing) existing.remove();
  const scene = document.createElement("div");
  scene.className = "weather-scene";
  const info = getWeatherInfo(weatherCode);
  const bgType = isDay ? info.bg : "night";

  if (!isDay) {
    const stars = document.createElement("div");
    stars.className = "stars";
    for (let i = 0; i < 40; i++) {
      const star = document.createElement("div");
      star.className = "star";
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";
      star.style.animationDuration = 1.5 + Math.random() * 2 + "s";
      star.style.animationDelay = Math.random() * 3 + "s";
      star.style.width = 1 + Math.random() * 2 + "px";
      star.style.height = star.style.width;
      stars.appendChild(star);
    }
    scene.appendChild(stars);
  }

  if (isDay && (weatherCode === 0 || weatherCode === 1)) {
    const sun = document.createElement("div");
    sun.className = "sun-rays";
    scene.appendChild(sun);
  }

  if (weatherCode === 2 || weatherCode === 3 || (weatherCode >= 45 && weatherCode <= 48)) {
    for (let i = 0; i < 3; i++) {
      const cloud = document.createElement("div");
      cloud.className = "cloud-drift";
      cloud.style.top = 10 + i * 15 + "%";
      cloud.style.fontSize = 50 + Math.random() * 40 + "px";
      cloud.style.animationDuration = 30 + Math.random() * 30 + "s";
      cloud.style.animationDelay = i * -10 + "s";
      cloud.textContent = "☁️";
      scene.appendChild(cloud);
    }
  }

  if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) {
    const rainContainer = document.createElement("div");
    rainContainer.className = "rain-container";
    for (let i = 0; i < 100; i++) {
      const drop = document.createElement("div");
      drop.className = "raindrop";
      drop.style.left = Math.random() * 100 + "%";
      drop.style.height = 12 + Math.random() * 20 + "px";
      drop.style.animationDuration = 0.4 + Math.random() * 0.5 + "s";
      drop.style.animationDelay = Math.random() * 2 + "s";
      drop.style.opacity = 0.3 + Math.random() * 0.5;
      rainContainer.appendChild(drop);
    }
    scene.appendChild(rainContainer);
  }

  if ((weatherCode >= 71 && weatherCode <= 77) || weatherCode === 85 || weatherCode === 86) {
    for (let i = 0; i < 50; i++) {
      const flake = document.createElement("div");
      flake.className = "snowflake";
      flake.style.left = Math.random() * 100 + "%";
      flake.style.fontSize = 8 + Math.random() * 12 + "px";
      flake.style.animationDuration = 4 + Math.random() * 4 + "s";
      flake.style.animationDelay = Math.random() * 5 + "s";
      flake.textContent = "❄";
      scene.appendChild(flake);
    }
  }

  if (weatherCode >= 95) {
    const lightning = document.createElement("div");
    lightning.className = "lightning-flash";
    scene.appendChild(lightning);
    const flashInterval = setInterval(() => {
      if (!document.querySelector(".lightning-flash")) {
        clearInterval(flashInterval);
        return;
      }
      lightning.classList.add("flash");
      setTimeout(() => lightning.classList.remove("flash"), 600);
    }, 5000 + Math.random() * 5000);
  }

  if (weatherCode === 45 || weatherCode === 48) {
    const fog = document.createElement("div");
    fog.className = "fog-overlay";
    scene.appendChild(fog);
  }

  document.body.appendChild(scene);
}

// ============================================
// PERSONALIZATION ENGINE (Event)
// ============================================
function calculatePriorityScore(cardType, weatherData) {
  let score = 0;
  const code = weatherData.current.weather_code;
  const hasRain = (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
  const hasStorm = code >= 95;
  const hasFog = code === 45 || code === 48;
  const uvMax = weatherData.daily?.uv_index_max?.[0] ?? 0;
  const humidity = weatherData.current.relative_humidity_2m;
  const temp = weatherData.current.temperature_2m;
  const wind = weatherData.current.wind_speed_10m;
  const rainProb = weatherData.daily?.precipitation_probability_max?.[0] ?? 0;
  const rainSum = weatherData.daily?.precipitation_sum?.[0] ?? 0;

  switch (cardType) {
    case "alert": score = (hasStorm ? 100 : hasRain ? 80 : 40) + (state.user.personas.includes("family") ? 20 : 0); break;
    case "health": score = 60 + (uvMax > 6 ? 30 : uvMax > 3 ? 15 : 0) + (humidity > 70 ? 10 : 0); break;
    case "fitness": score = 55 + (hasRain ? -20 : 20) + (uvMax > 7 ? -15 : 10); score = Math.max(20, score); break;
    case "beach": score = 50 + (uvMax > 5 ? 25 : -10) + (hasRain ? -30 : 15) + (code === 0 ? 20 : 0); score = Math.max(15, score); break;
    case "traveler": score = 50 + (hasRain ? 25 : 5); break;
    case "family": score = 55 + (hasRain ? 35 : 10) + (hasStorm ? 20 : 0); break;
    case "farmer": score = 65 + (rainProb > 60 ? 25 : rainProb > 30 ? 12 : 0) + (hasStorm ? 20 : 0) + (temp < 5 ? 15 : 0); break;
    case "event": score = 60 + (hasRain ? 25 : 10) + (hasStorm ? 30 : 0) + (temp > 35 ? 10 : 0); break;
    case "student": score = 55 + (temp > 35 ? 20 : temp < 10 ? 15 : 0) + (humidity > 80 ? 10 : 0); break;
    case "driver": score = 65 + (hasRain ? 30 : 0) + (hasFog ? 25 : 0) + (hasStorm ? 20 : 0) + (wind > 30 ? 15 : 0); break;
    case "aiInsight": score = 40 + (hasRain ? 20 : 0) + (uvMax > 6 ? 15 : 0); break;
    case "sunMoon": score = 45; break;
    default: score = 30;
  }
  if (state.user.personas.includes("general")) score += 5;
  return Math.min(100, Math.max(0, score));
}

function getPriorityLabel(score) {
  if (score >= 75) return { label: t("priority_high"), class: "priority-high" };
  if (score >= 50) return { label: t("priority_medium"), class: "priority-medium" };
  return { label: t("priority_low"), class: "priority-low" };
}

// ============================================
// RENDER SMART CARDS (Event)
// ============================================
function renderSmartCards() {
  const container = document.getElementById("smartCards");
  const w = state.weather;
  if (!w || !container || !w.current) return;
  let cards = [];
  (state.user.personas || []).forEach(persona => {
    switch (persona) {
      case "health": cards.push(buildHealthCard(w)); break;
      case "fitness": cards.push(buildFitnessCard(w)); break;
      case "beach": cards.push(buildBeachCard(w)); break;
      case "traveler": cards.push(buildTravelerCard(w)); break;
      case "family": cards.push(buildFamilyCard(w)); break;
      case "farmer": cards.push(buildFarmerCard(w)); break;
      case "event": cards.push(buildEventCard(w)); break;
      case "student": cards.push(buildStudentCard(w)); break;
      case "driver": cards.push(buildDriverCard(w)); break;
    }
  });
  const code = w.current.weather_code;
  const tomorrowCode = w.daily?.weather_code?.[1];
  const tomorrowRain = w.daily?.precipitation_sum?.[1] ?? 0;
  const hasCurrentAlert = code >= 95 || (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
  const hasTomorrowAlert = tomorrowRain > 10 || (tomorrowCode >= 61 && tomorrowCode <= 82);
  if (hasCurrentAlert || hasTomorrowAlert) {
    const alertCard = buildAlertCard(w);
    if (alertCard) cards.push(alertCard);
  }
  cards.push(buildAIInsightCard(w));
  cards.push(buildSunMoonCard(w));
  cards = cards.filter(c => c !== null && c !== undefined);
  cards.sort((a, b) => b.priority - a.priority);
  container.innerHTML = "";
  cards.forEach((card, index) => {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = card.html;
    const cardEl = wrapper.firstElementChild;
    if (cardEl) {
      cardEl.classList.add(`fade-in-delay-${Math.min(index + 1, 5)}`);
      container.appendChild(cardEl);
    }
  });
  const badge = document.getElementById("cardCountBadge");
  if (badge) badge.textContent = cards.length;
  triggerCardTypingAnimation();
}

// ============================================
// DECISION CENTER (Event)
// ============================================
function renderDecisionCenter() {
  const grid = document.getElementById("decisionGrid");
  const alertEl = document.getElementById("decisionAlert");
  const subtitle = document.getElementById("decisionSubtitle");
  const scoreEl = document.getElementById("personalizationScore");
  const noteEl = document.getElementById("decisionDataNote");
  if (!grid || !state.weather) return;
  const w = state.weather;
  const c = w.current || {};
  const d = w.daily || {};
  const hour = getHourlyIndex(w);
  const h = w.hourly || {};
  const code = Number(c.weather_code ?? 0);
  const temp = Number(c.temperature_2m ?? 0);
  const humidity = Number(c.relative_humidity_2m ?? 0);
  const wind = Number(c.wind_speed_10m ?? 0);
  const rainProb = Number(h.precipitation_probability?.[hour] ?? d.precipitation_probability_max?.[0] ?? 0);
  const visibility = Number(h.visibility?.[hour] ?? 10000);
  const uv = Number(d.uv_index_max?.[0] ?? h.uv_index?.[hour] ?? 0);
  const rainNow = (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
  const storm = code >= 95;
  const fog = code === 45 || code === 48;
  const selected = state.user.personas?.length ? state.user.personas : ["general"];
  const aq = state.airQuality?.current?.us_aqi;
  const pm25 = state.airQuality?.current?.pm2_5;

  const personaMeta = {
    health: { icon: "🫁", title: "Health", action: uv >= 8 || temp >= 35 ? "Limit prolonged outdoor exposure" : humidity >= 80 ? "Prefer a cooler, ventilated place" : "Outdoor conditions look comfortable" },
    fitness: { icon: "🏃", title: "Fitness", action: rainNow ? "Move workout indoors" : uv >= 8 || temp >= 33 ? "Train early morning or evening" : "Good window for outdoor activity" },
    beach: { icon: "🏖️", title: "Beach", action: storm || rainNow ? "Avoid beach activity for now" : wind >= 30 ? "Check wind conditions before water activity" : "Conditions are comparatively favorable" },
    traveler: { icon: "✈️", title: "Traveler", action: storm || rainNow ? "Keep a weather backup plan" : "Good time to continue planned travel" },
    family: { icon: "👨‍👩‍👧", title: "Family", action: storm || rainNow ? "Plan safe indoor activities" : "Conditions look family-friendly" },
    farmer: { icon: "🌾", title: "Farmer", action: storm || rainProb >= 70 ? "Delay spraying; monitor rainfall window" : rainProb >= 40 ? "Plan field work around the rain window" : "No strong rain signal for the current window" },
    event: { icon: "🎉", title: "Event", action: storm || rainNow ? "Consider indoor alternatives" : "Conditions are favorable for outdoor events" },
    student: { icon: "📚", title: "Student", action: storm || rainNow ? "Allow extra commute time and carry rain protection" : "Comfortable conditions for study/commute" },
    driver: { icon: "🚗", title: "Driver", action: visibility < 1000 || fog || storm ? "Drive slowly; visibility risk is high" : rainNow || visibility < 5000 ? "Use headlights and keep extra distance" : "Driving conditions are comparatively clear" },
    general: { icon: "🌤️", title: "General", action: storm || rainNow ? "Keep rain protection ready" : "No major immediate weather concern" }
  };

  const cards = selected.slice(0, 4).map((p) => {
    const m = personaMeta[p] || personaMeta.general;
    let metric = "Live conditions";
    let value = `${Math.round(temp)}°C`;
    if (p === "farmer") { metric = "Rain probability"; value = `${Math.round(rainProb)}%`; }
    if (p === "driver") { metric = "Visibility"; value = visibility >= 10000 ? "10+ km" : `${(visibility / 1000).toFixed(1)} km`; }
    if (p === "health") { metric = "UV index"; value = `${Math.round(uv)}`; }
    if (p === "event") { metric = "Event status"; value = "Scheduled"; }
    if (p === "fitness") { metric = "Feels like"; value = `${Math.round(c.apparent_temperature ?? temp)}°C`; }
    return { ...m, persona: p, metric, value };
  });

  const hasCritical = storm || visibility < 1000 || (rainNow && rainProb >= 70);
  if (hasCritical) {
    const reason = storm ? "Thunderstorm signal detected." : visibility < 1000 ? "Low visibility detected." : "High rain probability with active precipitation.";
    alertEl.hidden = false;
    alertEl.innerHTML = `<span class="decision-alert-icon">🚨</span><div><strong>Priority weather action</strong><span>${reason} Follow the recommendation for your selected persona.</span></div>`;
    alertEl.classList.toggle("critical", storm || visibility < 1000);
  } else {
    alertEl.hidden = true;
    alertEl.innerHTML = "";
  }

  grid.innerHTML = cards.map(card => `
    <article class="decision-card decision-${card.persona}">
      <div class="decision-card-top"><span class="decision-icon">${card.icon}</span><span class="decision-persona">${card.title}</span><span class="decision-live">LIVE</span></div>
      <div class="decision-metric"><strong>${card.value}</strong><span>${card.metric}</span></div>
      <div class="decision-action"><span>→</span><span>${card.action}</span></div>
    </article>
  `).join('');

  const signals = [temp, humidity, wind, rainProb, uv, visibility].filter(Number.isFinite).length;
  const aqSignals = Number.isFinite(aq) ? 1 : 0;
  const score = Math.min(100, Math.round(88 + (signals >= 6 ? 7 : 3) + (aqSignals ? 5 : 0)));
  if (scoreEl) scoreEl.textContent = `${score}% personalized`;
  if (subtitle) subtitle.textContent = `${selected.map(p => (personaMeta[p] || personaMeta.general).title).join(" • ")} · prioritized from live weather signals`;
  if (noteEl) noteEl.textContent = Number.isFinite(aq) ? `Live weather + US AQI${Number.isFinite(pm25) ? ` + PM2.5 ${Math.round(pm25)} µg/m³` : ""}` : "Live weather & forecast signals";
}

function triggerCardTypingAnimation() {
  const cards = document.querySelectorAll("#smartCards .smart-card");
  cards.forEach((card, index) => {
    const titleEl = card.querySelector(".card-title");
    if (!titleEl) return;
    const fullText = titleEl.textContent;
    titleEl.textContent = "";
    titleEl.classList.add("typing");
    card.classList.add("typing-active");
    const startDelay = index * 200;
    const charSpeed = 35;
    setTimeout(() => {
      let charIndex = 0;
      const typeInterval = setInterval(() => {
        if (charIndex < fullText.length) {
          titleEl.textContent = fullText.substring(0, charIndex + 1);
          charIndex++;
        } else {
          clearInterval(typeInterval);
          setTimeout(() => {
            titleEl.classList.remove("typing");
            card.classList.remove("typing-active");
            card.classList.add("content-revealed");
          }, 400);
        }
      }, charSpeed);
    }, startDelay);
  });
}

// ============================================
// CARD BUILDERS (All Personas)
// ============================================
function buildHealthCard(w) {
  const priority = calculatePriorityScore("health", w);
  const priorityInfo = getPriorityLabel(priority);
  const uvMax = w.daily?.uv_index_max?.[0] ?? 0;
  const humidity = w.current.relative_humidity_2m;
  const cloudCover = w.current.cloud_cover;
  const visibility = getSafeArrayValue(w.hourly?.visibility, getHourlyIndex(w), 10000);
  const realAqi = Number.isFinite(w.airQuality?.current?.us_aqi) ? w.airQuality.current.us_aqi : null;
  const aqiEstimate = realAqi !== null ? (realAqi <= 50 ? 1 : realAqi <= 100 ? 2 : realAqi <= 150 ? 3 : realAqi <= 200 ? 4 : 5) : Math.max(1, Math.min(5, Math.round((10000 - visibility) / 2000 + 1)));
  const aqiDisplay = realAqi !== null ? Math.round(realAqi) : aqiEstimate;
  const aqiLabels = [t("aqi_good"), t("aqi_fair"), t("aqi_moderate"), t("aqi_poor"), t("aqi_very_poor")];
  const aqiColors = ["#66bb6a", "#66bb6a", "#ffd54f", "#ff9800", "#ef5350"];
  const uvLevel = uvMax <= 2 ? t("uv_low") : uvMax <= 5 ? t("uv_moderate") : uvMax <= 7 ? t("uv_high") : uvMax <= 10 ? t("uv_very_high") : t("uv_extreme");
  const uvColor = uvMax <= 2 ? "#66bb6a" : uvMax <= 5 ? "#ffd54f" : uvMax <= 7 ? "#ff9800" : "#ef5350";
  const healthScore = Math.round(100 - (aqiEstimate * 12) - (uvMax > 5 ? (uvMax - 5) * 5 : 0) - (humidity > 80 ? 10 : 0));
  const scoreClass = healthScore >= 75 ? "score-excellent" : healthScore >= 50 ? "score-good" : healthScore >= 30 ? "score-moderate" : "score-poor";
  const scoreLabel = healthScore >= 75 ? t("score_excellent") : healthScore >= 50 ? t("score_good") : healthScore >= 30 ? t("score_moderate") : t("score_poor");
  const bestOutdoor = uvMax > 7 ? "6-8 AM" : "10 AM";
  return {
    priority: priority,
    html: `
      <div class="smart-card fade-in">
        <span class="card-priority-badge ${priorityInfo.class}">${priorityInfo.label}</span>
        <div class="card-header">
          <div class="card-icon" style="background: ${PERSONAS.health.iconBg};">${PERSONAS.health.icon}</div>
          <div class="card-title-group">
            <div class="card-title">${t("health_title")}</div>
            <div class="card-subtitle">${t("health_subtitle")}</div>
          </div>
        </div>
        <div class="score-display">
          <div class="score-circle ${scoreClass}">
            <div class="score-value">${healthScore}</div>
            <div class="score-max">/100</div>
            <div class="score-label">${scoreLabel}</div>
          </div>
          <div class="score-details">
            <div class="score-detail-row">
              <span class="detail-label">${t("aqi_level")}</span>
              <span class="detail-value" style="color:${aqiColors[aqiEstimate - 1]};">${aqiLabels[aqiEstimate - 1]} (${aqiDisplay})</span>
            </div>
            <div class="score-detail-row">
              <span class="detail-label">${t("uv_index")}</span>
              <span class="detail-value" style="color:${uvColor};">${Math.round(uvMax)} - ${uvLevel}</span>
            </div>
            <div class="score-detail-row">
              <span class="detail-label">${t("humidity_lbl")}</span>
              <span class="detail-value">${humidity}%</span>
            </div>
            <div class="score-detail-row">
              <span class="detail-label">${t("cloud_cover")}</span>
              <span class="detail-value">${cloudCover}%</span>
            </div>
          </div>
        </div>
        <div class="recommendation-box">
          <span class="rec-icon">💡</span>
          <span>${t("best_outdoor_time")}: <strong>${bestOutdoor}</strong>. ${uvMax > 7 ? t("health_rec_high_uv") : t("health_rec_favorable")}</span>
        </div>
      </div>
    `
  };
}

function buildFitnessCard(w) {
  const priority = calculatePriorityScore("fitness", w);
  const priorityInfo = getPriorityLabel(priority);
  const temp = w.current.temperature_2m;
  const humidity = w.current.relative_humidity_2m;
  const wind = w.current.wind_speed_10m;
  const code = w.current.weather_code;
  const hasRain = (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
  let fitnessScore = 100;
  if (temp < 5 || temp > 35) fitnessScore -= 25;
  else if (temp < 10 || temp > 30) fitnessScore -= 15;
  else if (temp < 15 || temp > 28) fitnessScore -= 8;
  if (humidity > 80) fitnessScore -= 15;
  else if (humidity > 70) fitnessScore -= 8;
  if (wind > 25) fitnessScore -= 15;
  else if (wind > 15) fitnessScore -= 8;
  if (hasRain) fitnessScore -= 20;
  fitnessScore = Math.max(10, Math.min(100, fitnessScore));
  const scoreClass = fitnessScore >= 75 ? "score-excellent" : fitnessScore >= 50 ? "score-good" : fitnessScore >= 30 ? "score-moderate" : "score-poor";
  const scoreLabel = fitnessScore >= 75 ? t("score_excellent") : fitnessScore >= 50 ? t("score_good") : fitnessScore >= 30 ? t("score_moderate") : t("score_poor");
  let bestTime = "6:00 AM - 7:30 AM";
  if (w.hourly?.precipitation_probability) {
    const currentHour = getHourlyIndex(w);
    let bestHour = -1;
    let bestScore = -1;
    for (let i = currentHour; i < Math.min(currentHour + 12, w.hourly.precipitation_probability.length); i++) {
      const rainProb = w.hourly.precipitation_probability[i] || 0;
      const hTemp = w.hourly.temperature_2m[i] || 20;
      const score = 100 - rainProb - Math.abs(hTemp - 18) * 2;
      if (score > bestScore) { bestScore = score; bestHour = i; }
    }
    if (bestHour >= 0) bestTime = `${bestHour % 24}:00 - ${(bestHour + 1) % 24}:00`;
  }
  const recText = fitnessScore >= 70 ? t("fitness_rec_great") : fitnessScore >= 40 ? t("fitness_rec_moderate") : t("fitness_rec_poor");
  return {
    priority: priority,
    html: `
      <div class="smart-card fade-in">
        <span class="card-priority-badge ${priorityInfo.class}">${priorityInfo.label}</span>
        <div class="card-header">
          <div class="card-icon" style="background: ${PERSONAS.fitness.iconBg};">${PERSONAS.fitness.icon}</div>
          <div class="card-title-group">
            <div class="card-title">${t("fitness_title")}</div>
            <div class="card-subtitle">${t("fitness_subtitle")}</div>
          </div>
        </div>
        <div class="score-display">
          <div class="score-circle ${scoreClass}">
            <div class="score-value">${fitnessScore}</div>
            <div class="score-max">/100</div>
            <div class="score-label">${scoreLabel}</div>
          </div>
          <div class="score-details">
            <div class="score-detail-row"><span class="detail-label">${t("best_time")}</span><span class="detail-value">${bestTime}</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("temperature")}</span><span class="detail-value">${Math.round(temp)}°C</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("wind")}</span><span class="detail-value">${Math.round(wind)} km/h</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("rain_risk")}</span><span class="detail-value">${hasRain ? "⚠️ " + t("yes") : "✅ " + t("no")}</span></div>
          </div>
        </div>
        <div class="recommendation-box">
          <span class="rec-icon">🏃</span>
          <span>${recText}</span>
        </div>
      </div>
    `
  };
}

function buildBeachCard(w) {
  const priority = calculatePriorityScore("beach", w);
  const priorityInfo = getPriorityLabel(priority);
  const uvMax = w.daily?.uv_index_max?.[0] ?? 0;
  const code = w.current.weather_code;
  const temp = w.current.temperature_2m;
  const wind = w.current.wind_speed_10m;
  const hasRain = code >= 51;
  let beachScore = 100;
  if (code !== 0 && code !== 1 && code !== 2) beachScore -= 25;
  if (hasRain) beachScore -= 30;
  if (uvMax > 10) beachScore -= 10;
  if (temp < 22) beachScore -= 15;
  else if (temp > 38) beachScore -= 10;
  if (wind > 25) beachScore -= 15;
  beachScore = Math.max(10, Math.min(100, beachScore));
  const scoreClass = beachScore >= 75 ? "score-excellent" : beachScore >= 50 ? "score-good" : beachScore >= 30 ? "score-moderate" : "score-poor";
  const scoreLabel = beachScore >= 75 ? t("score_excellent") : beachScore >= 50 ? t("score_good") : beachScore >= 30 ? t("score_moderate") : t("score_poor");
  const waterTemp = Math.round(temp - 3);
  const waveHeight = (wind / 15).toFixed(1);
  const now = new Date();
  const nextTideHour = now.getHours() < 4 ? "4:32 PM" : now.getHours() < 10 ? "10:15 AM" : now.getHours() < 16 ? "4:32 PM" : "10:45 PM";
  const recText = beachScore >= 70 ? t("beach_rec_perfect") : beachScore >= 40 ? t("beach_rec_decent") : t("beach_rec_poor");
  return {
    priority: priority,
    html: `
      <div class="smart-card fade-in">
        <span class="card-priority-badge ${priorityInfo.class}">${priorityInfo.label}</span>
        <div class="card-header">
          <div class="card-icon" style="background: ${PERSONAS.beach.iconBg};">${PERSONAS.beach.icon}</div>
          <div class="card-title-group">
            <div class="card-title">${t("beach_title")}</div>
            <div class="card-subtitle">${t("beach_subtitle")}</div>
          </div>
        </div>
        <div class="score-display">
          <div class="score-circle ${scoreClass}">
            <div class="score-value">${beachScore}</div>
            <div class="score-max">/100</div>
            <div class="score-label">${scoreLabel}</div>
          </div>
          <div class="score-details">
            <div class="score-detail-row"><span class="detail-label">${t("water_temp")}</span><span class="detail-value">${waterTemp}°C</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("uv_index")}</span><span class="detail-value">${Math.round(uvMax)}</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("wave_height")}</span><span class="detail-value">${waveHeight}m</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("next_high_tide")}</span><span class="detail-value">${nextTideHour}</span></div>
          </div>
        </div>
        <div class="recommendation-box">
          <span class="rec-icon">🌊</span>
          <span>${recText}</span>
        </div>
      </div>
    `
  };
}

function buildTravelerCard(w) {
  const priority = calculatePriorityScore("traveler", w);
  const priorityInfo = getPriorityLabel(priority);
  const code = w.current.weather_code;
  const tempMax = w.daily?.temperature_2m_max?.[0] ?? 0;
  const tempMin = w.daily?.temperature_2m_min?.[0] ?? 0;
  const rainProb = w.daily?.precipitation_probability_max?.[0] ?? 0;
  const hasRain = rainProb > 50;
  const packingItems = [];
  if (hasRain) packingItems.push({ icon: "🧥", name: t("raincoat") }, { icon: "☂️", name: t("umbrella") });
  if (tempMin < 15) packingItems.push({ icon: "🧣", name: t("warm_jacket") });
  if (tempMax > 30) packingItems.push({ icon: "🧴", name: t("sunscreen") }, { icon: "🧢", name: t("hat") });
  if (w.daily?.uv_index_max?.[0] > 6) packingItems.push({ icon: "🕶️", name: t("sunglasses") });
  if (tempMax > 25 && tempMin > 18) packingItems.push({ icon: "👕", name: t("light_clothes") });
  if (packingItems.length === 0) packingItems.push({ icon: "🎒", name: t("light_packing") }, { icon: "📱", name: t("charger") });
  const packingHtml = packingItems.map(p => `<div class="packing-item"><span class="pack-icon">${p.icon}</span><span>${p.name}</span></div>`).join('');
  return {
    priority: priority,
    html: `
      <div class="smart-card fade-in">
        <span class="card-priority-badge ${priorityInfo.class}">${priorityInfo.label}</span>
        <div class="card-header">
          <div class="card-icon" style="background: ${PERSONAS.traveler.iconBg};">${PERSONAS.traveler.icon}</div>
          <div class="card-title-group">
            <div class="card-title">${t("traveler_title")}</div>
            <div class="card-subtitle">${state.user.location.name} • ${t("traveler_subtitle")}</div>
          </div>
        </div>
        <div class="score-detail-row">
          <span class="detail-label">${t("today_range")}</span>
          <span class="detail-value">${Math.round(tempMin)}° - ${Math.round(tempMax)}°C</span>
        </div>
        <div class="score-detail-row" style="margin-top:10px;">
          <span class="detail-label">${t("rain_probability")}</span>
          <span class="detail-value">${rainProb}% ${hasRain ? "⚠️" : "✅"}</span>
        </div>
        <div style="margin-top:12px;font-size:13px;color:var(--text-muted);">📦 ${t("suggested_packing")}</div>
        <div class="packing-list">${packingHtml}</div>
      </div>
    `
  };
}

function buildFamilyCard(w) {
  const priority = calculatePriorityScore("family", w);
  const priorityInfo = getPriorityLabel(priority);
  const code = w.current.weather_code;
  const rainProb = getSafeArrayValue(w.hourly?.precipitation_probability, getHourlyIndex(w), 0);
  const hasRain = code >= 51 || rainProb > 50;
  const temp = w.current.temperature_2m;
  const now = new Date();
  const hour = now.getHours();
  let commuteAdvice = "";
  let commuteIcon = "✅";
  if (hour < 9) {
    commuteAdvice = hasRain ? t("family_rec_rain_morning") : temp < 15 ? t("family_rec_cold") : t("family_rec_good_morning");
    commuteIcon = hasRain ? "🌧️" : temp < 15 ? "🧥" : "✅";
  } else if (hour < 16) {
    commuteAdvice = hasRain ? t("family_rec_rain_pickup") : t("family_rec_normal");
    commuteIcon = hasRain ? "☂️" : "✅";
  } else {
    commuteAdvice = hasRain ? t("family_rec_rain_evening") : t("family_rec_good_evening");
    commuteIcon = hasRain ? "🌧️" : "👨‍👩‍👧";
  }
  return {
    priority: priority,
    html: `
      <div class="smart-card fade-in">
        <span class="card-priority-badge ${priorityInfo.class}">${priorityInfo.label}</span>
        <div class="card-header">
          <div class="card-icon" style="background: ${PERSONAS.family.iconBg};">${PERSONAS.family.icon}</div>
          <div class="card-title-group">
            <div class="card-title">${t("family_title")}</div>
            <div class="card-subtitle">${t("family_subtitle")}</div>
          </div>
        </div>
        <div class="score-detail-row">
          <span class="detail-label">${t("best_commute")}</span>
          <span class="detail-value">8:15 AM</span>
        </div>
        <div class="score-detail-row" style="margin-top:10px;">
          <span class="detail-label">${t("rain_risk")}</span>
          <span class="detail-value">${rainProb}% ${hasRain ? "⚠️" : "✅"}</span>
        </div>
        <div class="score-detail-row" style="margin-top:10px;">
          <span class="detail-label">${t("temperature")}</span>
          <span class="detail-value">${Math.round(temp)}°C</span>
        </div>
        <div class="recommendation-box">
          <span class="rec-icon">${commuteIcon}</span>
          <span>${commuteAdvice}</span>
        </div>
      </div>
    `
  };
}

function buildFarmerCard(w) {
  const priority = calculatePriorityScore("farmer", w);
  const priorityInfo = getPriorityLabel(priority);
  const code = w.current.weather_code;
  const actualRain = w.current?.precipitation ?? 0;
  const rainProb = w.daily?.precipitation_probability_max?.[0] ?? 0;
  const rainSumToday = w.daily?.precipitation_sum?.[0] ?? 0;
  const rainSum7Day = (w.daily?.precipitation_sum ?? []).reduce((a, b) => a + b, 0);
  const humidity = w.current.relative_humidity_2m;
  const temp = w.current.temperature_2m;
  const tempMin = w.daily?.temperature_2m_min?.[0] ?? temp;
  const soilMoisture = Math.min(100, Math.max(10, Math.round(humidity * 0.6 + rainSum7Day * 5)));
  let farmScore = 100;
  const hasHeavyRain = actualRain > 10;
  const hasGoodRain = actualRain > 2 && actualRain <= 10;
  const hasLowRain = rainSumToday < 1 && rainProb < 30;
  const hasFrost = tempMin < 5;
  if (hasHeavyRain) farmScore -= 15;
  if (hasLowRain) farmScore -= 20;
  if (hasFrost) farmScore -= 25;
  if (temp > 40) farmScore -= 15;
  if (humidity < 30) farmScore -= 10;
  farmScore = Math.max(10, Math.min(100, farmScore));
  const scoreClass = farmScore >= 75 ? "score-excellent" : farmScore >= 50 ? "score-good" : farmScore >= 30 ? "score-moderate" : "score-poor";
  const scoreLabel = farmScore >= 75 ? t("score_excellent") : farmScore >= 50 ? t("score_good") : farmScore >= 30 ? t("score_moderate") : t("score_poor");
  let plantingCondition = t("planting_condition");
  let plantingText = "";
  let plantingColor = "#66bb6a";
  let recText = "";
  let recIcon = "🌾";
  if (hasFrost) {
    plantingText = t("farm_rec_frost").split(".")[0];
    plantingColor = "#42a5f5";
    recText = t("farm_rec_frost");
    recIcon = "🥶";
  } else if (hasHeavyRain) {
    plantingText = "⚠️ " + (actualRain.toFixed(1) + "mm");
    plantingColor = "#ef5350";
    recText = t("farm_rec_heavy_rain");
    recIcon = "🌧️";
  } else if (hasGoodRain) {
    plantingText = "✓ " + (actualRain.toFixed(1) + "mm");
    plantingColor = "#66bb6a";
    recText = t("farm_rec_good_rain");
    recIcon = "🌱";
  } else if (hasLowRain) {
    plantingText = "⚡ Low";
    plantingColor = "#ff9800";
    recText = t("farm_rec_low_rain");
    recIcon = "💧";
  } else {
    plantingText = "✓ Dry";
    plantingColor = "#ffd54f";
    recText = t("farm_rec_harvest");
    recIcon = "🌾";
  }
  return {
    priority: priority,
    html: `
      <div class="smart-card fade-in">
        <span class="card-priority-badge ${priorityInfo.class}">${priorityInfo.label}</span>
        <div class="card-header">
          <div class="card-icon" style="background: ${PERSONAS.farmer.iconBg};">${PERSONAS.farmer.icon}</div>
          <div class="card-title-group">
            <div class="card-title">${t("farmer_title")}</div>
            <div class="card-subtitle">${t("farmer_subtitle")}</div>
          </div>
        </div>
        <div class="score-display">
          <div class="score-circle ${scoreClass}">
            <div class="score-value">${farmScore}</div>
            <div class="score-max">/100</div>
            <div class="score-label">${scoreLabel}</div>
          </div>
          <div class="score-details">
            <div class="score-detail-row"><span class="detail-label">${t("soil_moisture")}</span><span class="detail-value">${soilMoisture}%</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("rainfall_24h")}</span><span class="detail-value">${actualRain.toFixed(1)} mm</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("rainfall_7day")}</span><span class="detail-value">${rainSum7Day.toFixed(1)} mm</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("planting_condition")}</span><span class="detail-value" style="color:${plantingColor};">${plantingText}</span></div>
          </div>
        </div>
        <div class="recommendation-box">
          <span class="rec-icon">${recIcon}</span>
          <span>${recText}</span>
        </div>
      </div>
    `
  };
}

function buildEventCard(w) {
  const priority = calculatePriorityScore("event", w);
  const priorityInfo = getPriorityLabel(priority);
  const code = w.current.weather_code;
  const temp = Math.round(w.current.temperature_2m);
  const humidity = w.current.relative_humidity_2m;
  const wind = Math.round(w.current.wind_speed_10m);
  const rainProb = getSafeArrayValue(w.hourly?.precipitation_probability, getHourlyIndex(w), 0);
  const hasRain = code >= 51 && code <= 67;
  const hasStorm = code >= 95;
  let eventScore = 100;
  if (hasRain) eventScore -= 25;
  if (hasStorm) eventScore -= 40;
  if (temp > 35) eventScore -= 15;
  else if (temp < 10) eventScore -= 10;
  if (humidity > 80) eventScore -= 10;
  if (wind > 30) eventScore -= 10;
  eventScore = Math.max(10, Math.min(100, eventScore));
  const scoreClass = eventScore >= 75 ? "score-excellent" : eventScore >= 50 ? "score-good" : eventScore >= 30 ? "score-moderate" : "score-poor";
  const scoreLabel = eventScore >= 75 ? t("score_excellent") : eventScore >= 50 ? t("score_good") : eventScore >= 30 ? t("score_moderate") : t("score_poor");
  let eventAdvice = "";
  let eventIcon = "🎉";
  if (hasStorm) { eventAdvice = t("event_rec_storm"); eventIcon = "⛈️"; }
  else if (hasRain) { eventAdvice = t("event_rec_rain"); eventIcon = "☔"; }
  else if (temp > 35) { eventAdvice = t("event_rec_hot"); eventIcon = "🥵"; }
  else if (temp < 10) { eventAdvice = t("event_rec_cold"); eventIcon = "🧥"; }
  else if (rainProb > 50) { eventAdvice = t("event_rec_rain_prob"); eventIcon = "🌦️"; }
  else { eventAdvice = t("event_rec_perfect"); eventIcon = "🎊"; }
  return {
    priority: priority,
    html: `
      <div class="smart-card fade-in">
        <span class="card-priority-badge ${priorityInfo.class}">${priorityInfo.label}</span>
        <div class="card-header">
          <div class="card-icon" style="background: ${PERSONAS.event.iconBg};">${PERSONAS.event.icon}</div>
          <div class="card-title-group">
            <div class="card-title">${t("event_title")}</div>
            <div class="card-subtitle">${t("event_subtitle")}</div>
          </div>
        </div>
        <div class="score-display">
          <div class="score-circle ${scoreClass}">
            <div class="score-value">${eventScore}</div>
            <div class="score-max">/100</div>
            <div class="score-label">${scoreLabel}</div>
          </div>
          <div class="score-details">
            <div class="score-detail-row"><span class="detail-label">${t("temperature")}</span><span class="detail-value">${temp}°C</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("rain_risk")}</span><span class="detail-value">${rainProb}% ${hasRain ? "⚠️" : "✅"}</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("wind")}</span><span class="detail-value">${wind} km/h</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("humidity_lbl")}</span><span class="detail-value">${humidity}%</span></div>
          </div>
        </div>
        <div class="recommendation-box">
          <span class="rec-icon">${eventIcon}</span>
          <span>${eventAdvice}</span>
        </div>
      </div>
    `
  };
}

function buildStudentCard(w) {
  const priority = calculatePriorityScore("student", w);
  const priorityInfo = getPriorityLabel(priority);
  const temp = w.current.temperature_2m;
  const humidity = w.current.relative_humidity_2m;
  const code = w.current.weather_code;
  const hasRain = (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
  const noise = w.current.wind_speed_10m;
  let focusScore = 100;
  if (temp > 35) focusScore -= 25;
  else if (temp > 30) focusScore -= 12;
  else if (temp < 10) focusScore -= 15;
  else if (temp < 15) focusScore -= 8;
  if (humidity > 80) focusScore -= 12;
  if (humidity < 20) focusScore -= 8;
  if (hasRain) focusScore += 5;
  if (noise > 30) focusScore -= 10;
  focusScore = Math.max(10, Math.min(100, focusScore));
  const scoreClass = focusScore >= 75 ? "score-excellent" : focusScore >= 50 ? "score-good" : focusScore >= 30 ? "score-moderate" : "score-poor";
  const scoreLabel = focusScore >= 75 ? t("score_excellent") : focusScore >= 50 ? t("score_good") : focusScore >= 30 ? t("score_moderate") : t("score_poor");
  let studyCondition = "";
  let studyColor = "#66bb6a";
  if (focusScore >= 75) { studyCondition = t("student_rec_great").split(".")[0]; studyColor = "#66bb6a"; }
  else if (focusScore >= 50) { studyCondition = t("student_rec_good").split(".")[0]; studyColor = "#ffd54f"; }
  else if (focusScore >= 30) { studyCondition = t("student_rec_moderate").split(".")[0]; studyColor = "#ff9800"; }
  else { studyCondition = t("student_rec_poor").split(".")[0]; studyColor = "#ef5350"; }
  let comfortLevel = "";
  let comfortColor = "#66bb6a";
  if (temp >= 20 && temp <= 26 && humidity <= 70) { comfortLevel = t("comfort_comfortable"); comfortColor = "#66bb6a"; }
  else if (temp > 26 && temp <= 32) { comfortLevel = t("comfort_warm"); comfortColor = "#ffd54f"; }
  else if (temp > 32) { comfortLevel = t("comfort_hot"); comfortColor = "#ef5350"; }
  else { comfortLevel = t("comfort_cold"); comfortColor = "#42a5f5"; }
  let recText = "";
  if (focusScore >= 75) recText = t("student_rec_great");
  else if (focusScore >= 50) recText = t("student_rec_good");
  else if (focusScore >= 30) recText = t("student_rec_moderate");
  else recText = t("student_rec_poor");
  return {
    priority: priority,
    html: `
      <div class="smart-card fade-in">
        <span class="card-priority-badge ${priorityInfo.class}">${priorityInfo.label}</span>
        <div class="card-header">
          <div class="card-icon" style="background: ${PERSONAS.student.iconBg};">${PERSONAS.student.icon}</div>
          <div class="card-title-group">
            <div class="card-title">${t("student_title")}</div>
            <div class="card-subtitle">${t("student_subtitle")}</div>
          </div>
        </div>
        <div class="score-display">
          <div class="score-circle ${scoreClass}">
            <div class="score-value">${focusScore}</div>
            <div class="score-max">/100</div>
            <div class="score-label">${scoreLabel}</div>
          </div>
          <div class="score-details">
            <div class="score-detail-row"><span class="detail-label">${t("focus_index")}</span><span class="detail-value">${focusScore}/100</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("study_condition")}</span><span class="detail-value" style="color:${studyColor};">${studyCondition}</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("comfort_level")}</span><span class="detail-value" style="color:${comfortColor};">${comfortLevel}</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("temperature")}</span><span class="detail-value">${Math.round(temp)}°C</span></div>
          </div>
        </div>
        <div class="recommendation-box">
          <span class="rec-icon">📚</span>
          <span>${recText}</span>
        </div>
      </div>
    `
  };
}

function buildDriverCard(w) {
  const priority = calculatePriorityScore("driver", w);
  const priorityInfo = getPriorityLabel(priority);
  const code = w.current.weather_code;
  const visibility = getSafeArrayValue(w.hourly?.visibility, getHourlyIndex(w), 10000);
  const wind = w.current.wind_speed_10m;
  const temp = w.current.temperature_2m;
  const rainProb = getSafeArrayValue(w.hourly?.precipitation_probability, getHourlyIndex(w), 0);
  const hasRain = (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
  const hasFog = code === 45 || code === 48;
  const hasStorm = code >= 95;
  const hasStrongWind = wind > 30;
  let roadScore = 100;
  if (hasStorm) roadScore -= 40;
  if (hasRain) roadScore -= 20;
  if (hasFog) roadScore -= 25;
  if (hasStrongWind) roadScore -= 15;
  if (visibility < 1000) roadScore -= 20;
  else if (visibility < 5000) roadScore -= 10;
  roadScore = Math.max(5, Math.min(100, roadScore));
  const scoreClass = roadScore >= 75 ? "score-excellent" : roadScore >= 50 ? "score-good" : roadScore >= 30 ? "score-moderate" : "score-poor";
  const scoreLabel = roadScore >= 75 ? t("score_excellent") : roadScore >= 50 ? t("score_good") : roadScore >= 30 ? t("score_moderate") : t("score_poor");
  let roadStatus = "";
  let roadColor = "#66bb6a";
  if (roadScore >= 70) { roadStatus = t("road_safe"); roadColor = "#66bb6a"; }
  else if (roadScore >= 40) { roadStatus = t("road_caution"); roadColor = "#ff9800"; }
  else { roadStatus = t("road_hazard"); roadColor = "#ef5350"; }
  let visLabel = "";
  let visColor = "#66bb6a";
  const visKm = visibility / 1000;
  if (visKm >= 10) { visLabel = t("vis_good"); visColor = "#66bb6a"; }
  else if (visKm >= 4) { visLabel = t("vis_moderate"); visColor = "#ffd54f"; }
  else if (visKm >= 1) { visLabel = t("vis_low"); visColor = "#ff9800"; }
  else { visLabel = t("vis_poor"); visColor = "#ef5350"; }
  let windLabel = "";
  let windColor = "#66bb6a";
  if (wind < 15) { windLabel = t("vis_good"); windColor = "#66bb6a"; }
  else if (wind < 30) { windLabel = t("vis_moderate"); windColor = "#ffd54f"; }
  else { windLabel = t("vis_low"); windColor = "#ef5350"; }
  let recText = "";
  let recIcon = "🚗";
  if (hasStorm) { recText = t("driver_rec_storm"); recIcon = "⛈️"; }
  else if (hasFog) { recText = t("driver_rec_fog"); recIcon = "🌫️"; }
  else if (hasStrongWind) { recText = t("driver_rec_wind"); recIcon = "💨"; }
  else if (hasRain) { recText = t("driver_rec_rain"); recIcon = "🌧️"; }
  else { recText = t("driver_rec_clear"); recIcon = "🚗"; }
  return {
    priority: priority,
    html: `
      <div class="smart-card fade-in">
        <span class="card-priority-badge ${priorityInfo.class}">${priorityInfo.label}</span>
        <div class="card-header">
          <div class="card-icon" style="background: ${PERSONAS.driver.iconBg};">${PERSONAS.driver.icon}</div>
          <div class="card-title-group">
            <div class="card-title">${t("driver_title")}</div>
            <div class="card-subtitle">${t("driver_subtitle")}</div>
          </div>
        </div>
        <div class="score-display">
          <div class="score-circle ${scoreClass}">
            <div class="score-value">${roadScore}</div>
            <div class="score-max">/100</div>
            <div class="score-label">${scoreLabel}</div>
          </div>
          <div class="score-details">
            <div class="score-detail-row"><span class="detail-label">${t("road_safety")}</span><span class="detail-value" style="color:${roadColor};">${roadStatus}</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("visibility")}</span><span class="detail-value" style="color:${visColor};">${visKm.toFixed(1)} km - ${visLabel}</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("wind_impact")}</span><span class="detail-value" style="color:${windColor};">${Math.round(wind)} km/h</span></div>
            <div class="score-detail-row"><span class="detail-label">${t("driving_condition")}</span><span class="detail-value">${recIcon} ${recText.split(".")[0]}</span></div>
          </div>
        </div>
        <div class="recommendation-box">
          <span class="rec-icon">${recIcon}</span>
          <span>${recText}</span>
        </div>
      </div>
    `
  };
}

function buildAlertCard(w) {
  const code = w.current.weather_code;
  const priority = calculatePriorityScore("alert", w);
  const priorityInfo = getPriorityLabel(priority);
  let alertTitle = "";
  let alertMsg = "";
  let alertIcon = "⚠️";
  if (code >= 95) {
    alertTitle = t("alert_thunderstorm");
    alertMsg = t("alert_thunderstorm_msg");
    alertIcon = "⛈️";
  } else if (code >= 80 && code <= 82) {
    alertTitle = t("alert_heavy_rain");
    alertMsg = t("alert_heavy_rain_msg");
    alertIcon = "🌧️";
  } else if (code >= 61 && code <= 67) {
    alertTitle = t("alert_rain");
    alertMsg = t("alert_rain_msg");
    alertIcon = "☔";
  }
  const tomorrowCode = w.daily?.weather_code?.[1];
  const tomorrowRain = w.daily?.precipitation_sum?.[1] ?? 0;
  const hasTomorrowAlert = tomorrowRain > 10 || (tomorrowCode >= 61 && tomorrowCode <= 82);
  if (!alertTitle && !hasTomorrowAlert) return null;
  if (!alertTitle && hasTomorrowAlert) {
    alertTitle = "Weather Watch";
    alertMsg = t("alert_tomorrow_rain");
    alertIcon = "📅";
  } else if (hasTomorrowAlert) {
    alertMsg += t("alert_tomorrow_rain");
  }
  return {
    priority: priority,
    html: `
      <div class="smart-card alert-card fade-in">
        <span class="card-priority-badge ${priorityInfo.class}">${priorityInfo.label}</span>
        <div class="card-header">
          <div class="card-icon">${alertIcon}</div>
          <div class="card-title-group">
            <div class="card-title">${alertTitle}</div>
            <div class="card-subtitle">${state.user.location.name}</div>
          </div>
        </div>
        <div class="alert-message">${alertMsg}</div>
        <div class="alert-time">
          <span>🕐</span> <span>${t("updated")} ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
        </div>
      </div>
    `
  };
}

function buildAIInsightCard(w) {
  const priority = calculatePriorityScore("aiInsight", w);
  const priorityInfo = getPriorityLabel(priority);
  const code = w.current.weather_code;
  const temp = Math.round(w.current.temperature_2m);
  const uvMax = w.daily?.uv_index_max?.[0] ?? 0;
  const humidity = w.current.relative_humidity_2m;
  const rainProb = w.daily?.precipitation_probability_max?.[0] ?? 0;
  const tempMax = Math.round(w.daily?.temperature_2m_max?.[0] ?? temp);
  const tempMin = Math.round(w.daily?.temperature_2m_min?.[0] ?? temp);
  let insight = "";
  if (code >= 95) {
    insight = `${t("ai_severe_detected")} <strong>${state.user.location.name}</strong>. ${t("ai_stay_indoors")} ${t("ai_temp_range")} <strong>${tempMin}°C - ${tempMax}°C</strong>. ${t("ai_stay_safe")}`;
  } else if (isActuallyRaining(w)) {
    insight = `${t("ai_rain_chance")} <strong>${rainProb}%</strong> ${t("ai_today_in")} <strong>${state.user.location.name}</strong>. ${t("ai_carry_umbrella")} ${t("ai_temp_between")} <strong>${tempMin}°C - ${tempMax}°C</strong>. ${t("ai_humidity_at")} <strong>${humidity}%</strong>.`;
  } else if (uvMax > 7) {
    insight = `${t("ai_uv_high")} (<strong>${Math.round(uvMax)}</strong>) ${t("ai_today")}. ${t("ai_sunscreen_30")} ${t("ai_best_outdoor")}`;
  } else if (temp > 35) {
    insight = `${t("ai_hot_day")} <strong>${temp}°C</strong>. ${t("ai_stay_hydrated")} ${t("ai_light_clothing")}`;
  } else if (temp < 10) {
    insight = `${t("ai_cold_weather")} <strong>${temp}°C</strong>. ${t("ai_layer_up")} <strong>${tempMin}°C - ${tempMax}°C</strong>. ${t("ai_warm_beverage")}`;
  } else if (humidity > 80) {
    insight = `${t("ai_high_humidity")} (<strong>${humidity}%</strong>) ${t("ai_feel_warmer")} <strong>${temp}°C</strong>. ${t("ai_stay_hydrated")} ${t("ai_air_circulation")}`;
  } else {
    insight = `${t("ai_favorable")} <strong>${state.user.location.name}</strong>. ${t("ai_temp_between")} <strong>${tempMin}°C - ${tempMax}°C</strong>. ${t("ai_great_day")}`;
  }
  return {
    priority: priority,
    html: `
      <div class="smart-card ai-insight-card fade-in">
        <span class="card-priority-badge ${priorityInfo.class}">${priorityInfo.label}</span>
        <div class="card-header">
          <div class="card-icon">🤖</div>
          <div class="card-title-group">
            <div class="card-title">${t("ai_insight_title")}</div>
            <div class="card-subtitle">${t("ai_insight_subtitle")}</div>
          </div>
        </div>
        <div class="ai-insight-content">${insight}</div>
      </div>
    `
  };
}

function buildSunMoonCard(w) {
  const priority = calculatePriorityScore("sunMoon", w);
  const priorityInfo = getPriorityLabel(priority);
  const sunrise = w.daily?.sunrise?.[0];
  const sunset = w.daily?.sunset?.[0];
  const isDay = w.current.is_day === 1;
  const formatTime = (iso) => {
    if (!iso) return "--";
    const d = new Date(iso);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };
  const sunRise = formatTime(sunrise);
  const sunSet = formatTime(sunset);
  let daylight = "--";
  if (sunrise && sunset) {
    const diff = (new Date(sunset) - new Date(sunrise)) / 1000 / 60;
    const hrs = Math.floor(diff / 60);
    const mins = Math.round(diff % 60);
    daylight = `${hrs}h ${mins}m`;
  }
  return {
    priority: priority,
    html: `
      <div class="smart-card fade-in">
        <span class="card-priority-badge ${priorityInfo.class}">${priorityInfo.label}</span>
        <div class="card-header">
          <div class="card-icon" style="background: rgba(255, 213, 79, 0.2);">${isDay ? "☀️" : "🌙"}</div>
          <div class="card-title-group">
            <div class="card-title">${t("sun_moon_title")}</div>
            <div class="card-subtitle">${t("sun_moon_subtitle")}</div>
          </div>
        </div>
        <div class="metric-grid">
          <div class="metric-item">
            <div class="metric-icon" style="background:rgba(255,213,79,0.15);">🌅</div>
            <div class="metric-info"><div class="metric-label">${t("sunrise")}</div><div class="metric-val">${sunRise}</div></div>
          </div>
          <div class="metric-item">
            <div class="metric-icon" style="background:rgba(255,152,0,0.15);">🌇</div>
            <div class="metric-info"><div class="metric-label">${t("sunset")}</div><div class="metric-val">${sunSet}</div></div>
          </div>
          <div class="metric-item">
            <div class="metric-icon" style="background:rgba(255,213,79,0.15);">⏱️</div>
            <div class="metric-info"><div class="metric-label">${t("daylight")}</div><div class="metric-val">${daylight}</div></div>
          </div>
          <div class="metric-item">
            <div class="metric-icon" style="background:rgba(171,71,188,0.15);">${isDay ? "☀️" : "🌙"}</div>
            <div class="metric-info"><div class="metric-label">${t("status")}</div><div class="metric-val">${isDay ? t("daytime") : t("night")}</div></div>
          </div>
        </div>
      </div>
    `
  };
}

// ============================================
// HOURLY FORECAST
// ============================================
function isActuallyRaining(w) {
  if (!w || !w.current) return false;
  const code = w.current.weather_code;
  const precip = w.current.precipitation ?? 0;
  const isRainCode = (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
  return isRainCode && precip > 0;
}

function renderHourlyForecast() {
  const container = document.getElementById("hourlyForecast");
  const w = state.weather;
  if (!w?.hourly) return;
  const currentHour = getHourlyIndex(w);
  const currentCode = w.current?.weather_code ?? w.hourly.weather_code[currentHour];
  let html = "";
  const count = Math.min(24, w.hourly.time.length, w.hourly.temperature_2m?.length || 0);
  for (let offset = 0; offset < count; offset++) {
    const i = currentHour + offset;
    if (i >= w.hourly.time.length) break;
    const timeText = w.hourly.time[i];
    const time = new Date(timeText);
    const hour = Number.isNaN(time.getTime()) ? 0 : time.getHours();
    const temp = Math.round(w.hourly.temperature_2m[i]);
    const rainProb = w.hourly.precipitation_probability?.[i] ?? 0;
    const isDay = hour >= 6 && hour < 18;
    const isNow = offset === 0;
    const code = isNow ? currentCode : w.hourly.weather_code[i];
    const info = getWeatherInfo(code);
    const displayHour = isNow ? t("now") : `${hour % 12 || 12}${hour < 12 ? "AM" : "PM"}`;
    const nowClass = isNow ? "now" : "";
    html += `
      <div class="hourly-item ${nowClass}">
        <div class="hourly-time">${displayHour}</div>
        <div class="hourly-icon">${isDay ? info.icon : getNightIcon(code)}</div>
        <div class="hourly-temp">${temp}°</div>
        ${rainProb > 30 ? `<div class="hourly-rain">💧 ${rainProb}%</div>` : '<div class="hourly-rain">&nbsp;</div>'}
      </div>
    `;
  }
  container.innerHTML = html;
}

// ============================================
// DAILY FORECAST
// ============================================
function renderDailyForecast() {
  const container = document.getElementById("dailyForecast");
  const w = state.weather;
  if (!w?.daily) return;
  const days = [t("sun"), t("mon"), t("tue"), t("wed"), t("thu"), t("fri"), t("sat")];
  let html = "";
  const allTemps = [...w.daily.temperature_2m_max, ...w.daily.temperature_2m_min];
  const globalMin = Math.min(...allTemps);
  const globalMax = Math.max(...allTemps);
  const range = globalMax - globalMin || 1;
  for (let i = 0; i < w.daily.time.length; i++) {
    const date = new Date(w.daily.time[i]);
    const dayName = i === 0 ? t("today") : days[date.getDay()];
    const code = w.daily.weather_code[i];
    const info = getWeatherInfo(code);
    const tempMax = Math.round(w.daily.temperature_2m_max[i]);
    const tempMin = Math.round(w.daily.temperature_2m_min[i]);
    const rainProb = w.daily.precipitation_probability_max?.[i] ?? 0;
    const fillStart = ((tempMin - globalMin) / range) * 100;
    const fillEnd = ((tempMax - globalMin) / range) * 100;
    const fillWidth = fillEnd - fillStart;
    html += `
      <div class="daily-item">
        <div class="daily-day">${dayName}</div>
        <div class="daily-icon">${info.icon}</div>
        <div class="daily-desc">${info.label}${rainProb > 30 ? " · " + rainProb + "%" : ""}</div>
        <div class="temp-bar">
          <div class="temp-bar-fill" style="left:${fillStart}%;width:${fillWidth}%;"></div>
        </div>
        <div class="daily-temps">
          <span class="temp-low">${tempMin}°</span>
          <span class="temp-high">${tempMax}°</span>
        </div>
      </div>
    `;
  }
  container.innerHTML = html;
}

// ============================================
// NAVIGATION
// ============================================
function setupNavigation() {
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => {
      const page = btn.dataset.page;
      switchPage(page);
    });
  });
  const refreshBtn = document.getElementById("btnRefresh");
  if (!refreshBtn) return;
  refreshBtn.addEventListener("click", () => {
    const btn = refreshBtn;
    btn.style.transform = "rotate(360deg)";
    btn.style.transition = "transform 0.5s";
    setTimeout(() => { btn.style.transform = ""; }, 500);
    fetchWeatherData();
  });
}

function switchPage(page) {
  state.currentPage = page;
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === page);
  });
  document.getElementById("homePage").style.display = page === "home" ? "block" : "none";
  document.getElementById("settingsPage").classList.toggle("active", page === "settings");
  document.getElementById("aiPage").classList.toggle("active", page === "ai");
  if (page === "alerts") showAlertsPage();
  if (page === "ai") renderAIDashboard();
}

function showAlertsPage() {
  document.getElementById("homePage").style.display = "block";
  switchPage("home");
  setTimeout(() => {
    const alertCard = document.querySelector(".alert-card");
    if (alertCard) alertCard.scrollIntoView({ behavior: "smooth", block: "center" });
    else alert(t("no_alerts") + " ✅");
  }, 100);
}

// ============================================
// SEARCH OVERLAY
// ============================================
function setupSearch() {
  const overlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const backBtn = document.getElementById("searchBack");
  const searchBtn = document.getElementById("btnSearch");
  if (!overlay || !searchInput || !searchResults || !backBtn || !searchBtn) return;
  searchBtn.addEventListener("click", () => {
    overlay.classList.add("active");
    searchInput.focus();
  });
  backBtn.addEventListener("click", () => {
    overlay.classList.remove("active");
    searchInput.value = "";
    searchResults.innerHTML = "";
  });
  let searchTimer;
  searchInput.addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    const query = e.target.value.trim();
    if (query.length < 2) {
      searchResults.innerHTML = "";
      return;
    }
    searchTimer = setTimeout(() => searchLocations(query, searchResults, false), 400);
  });
}

// ============================================
// SETTINGS
// ============================================
function setupSettings() {
  document.querySelectorAll(".toggle-switch").forEach(toggle => {
    const setting = toggle.dataset.setting;
    if (state.user.settings[setting]) toggle.classList.add("active");
    else toggle.classList.remove("active");
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("active");
      state.user.settings[setting] = toggle.classList.contains("active");
      saveUserState();
    });
  });
  setupSettingsLanguageSelector();
  document.getElementById("settingsPersonas").addEventListener("click", () => {
    if (confirm(t("reset_onboarding_confirm"))) resetApp();
  });
  document.getElementById("settingsLocation").addEventListener("click", () => {
    document.getElementById("searchOverlay").classList.add("active");
    document.getElementById("searchInput").focus();
  });
  document.getElementById("btnReset").addEventListener("click", () => {
    if (confirm(t("reset_confirm"))) resetApp();
  });
}

function resetApp() {
  localStorage.removeItem("mausam_user");
  state.user = { personas: [], location: null, language: "en", settings: { rainAlerts: true, severeAlerts: true, dailySummary: false } };
  state.weather = null;
  state.onboardingStep = 1;
  document.getElementById("mainApp").style.display = "none";
  document.getElementById("welcomePage").style.display = "flex";
  document.getElementById("onboarding").style.display = "none";
  document.querySelectorAll(".persona-card").forEach(c => c.classList.remove("selected"));
  document.getElementById("locationInput").value = "";
  document.getElementById("btnGetStarted").disabled = true;
  document.body.className = "";
  setupLanguageSelector();
  applyTranslations();
}

function updateProfilePersonas() {
  const container = document.getElementById("profilePersonas");
  container.innerHTML = "";
  state.user.personas.forEach(p => {
    const tag = document.createElement("span");
    tag.className = "profile-persona-tag";
    tag.textContent = `${PERSONAS[p].icon} ${t("persona_" + p)}`;
    container.appendChild(tag);
  });
  if (state.user.personas.length > 0) {
    document.getElementById("profileAvatar").textContent = PERSONAS[state.user.personas[0]].icon;
  }
}

// ============================================
// VOICE SYSTEM
// ============================================
const VOICE_LANG_MAP = { en: "en-IN", hi: "hi-IN", ta: "ta-IN", te: "te-IN", bn: "bn-IN", mr: "mr-IN", gu: "gu-IN", kn: "kn-IN", ml: "ml-IN", pa: "pa-IN", es: "es-ES", fr: "fr-FR", ar: "ar-SA", zh: "zh-CN" };

const VOICE_KEYWORDS = {
  en: { weather: ["weather", "temperature", "how hot", "how cold", "climate"], temp: ["temperature", "how hot", "how cold", "temp"], rain: ["rain", "rainy", "precipitation", "umbrella"], humidity: ["humidity", "humid", "moisture"], wind: ["wind", "windy", "breeze"], uv: ["uv", "sun", "sunburn", "uv index"], forecast: ["forecast", "tomorrow", "future", "week"], city: ["city", "change city", "weather in", "switch to", "location"], home: ["home", "main", "dashboard"], settings: ["settings", "setting", "preferences", "config"], alerts: ["alert", "alerts", "warning", "warnings"], refresh: ["refresh", "update", "reload", "refresh weather"], language: ["language", "switch language", "change language"], stop: ["stop", "stop speaking", "quiet", "shut up", "silence"] },
  hi: { weather: ["मौसम", "तापमान", "मौसम कैसा", "हवामान"], temp: ["तापमान", "गर्मी", "ठंड"], rain: ["बारिश", "वर्षा", "छाता"], humidity: ["नमी", "आर्द्रता"], wind: ["हवा", "वायु"], uv: ["यूवी", "सूर्य", "धूप"], forecast: ["पूर्वानुमान", "कल", "भविष्य"], city: ["शहर", "शहर बदल", "मौसम में", "बदलो"], home: ["होम", "मुख्य"], settings: ["सेटिंग्स", "सेटिंग"], alerts: ["अलर्ट", "चेतावनी"], refresh: ["रिफ्रेश", "अपडेट", "ताजा"], language: ["भाषा", "भाषा बदल"], stop: ["रुको", "बंद करो", "चुप"] }
};

function detectSpokenLanguage(text) {
  if (!text) return state.user.language || "en";
  const lower = text.toLowerCase();
  const devanagariChars = (text.match(/[\u0900-\u097F]/g) || []).length;
  if (devanagariChars > 0) {
    const marathiWords = ["कसे", "आहे", "काय", "हवामान", "पाऊस", "ढग", "धुके", "गडगडाट", "बर्फवादी", "ढगाळ", "वाऱ्याचा", "ऐकत", "जाणवते", "पावसाची", "वाऱ्याच", "कसलेही", "केलेले", "होतं", "आहेत", "होते"];
    const isMarathi = marathiWords.some(w => lower.includes(w));
    return isMarathi ? "mr" : "hi";
  }
  if ((text.match(/[\u0B80-\u0BFF]/g) || []).length > 0) return "ta";
  if ((text.match(/[\u0C00-\u0C7F]/g) || []).length > 0) return "te";
  if ((text.match(/[\u0980-\u09FF]/g) || []).length > 0) return "bn";
  if ((text.match(/[\u0A80-\u0AFF]/g) || []).length > 0) return "gu";
  if ((text.match(/[\u0C80-\u0CFF]/g) || []).length > 0) return "kn";
  if ((text.match(/[\u0D00-\u0D7F]/g) || []).length > 0) return "ml";
  if ((text.match(/[\u0A00-\u0A7F]/g) || []).length > 0) return "pa";
  if ((text.match(/[\u0600-\u06FF]/g) || []).length > 0) return "ar";
  if ((text.match(/[\u4E00-\u9FFF]/g) || []).length > 0) return "zh";
  if (/\b(tiempo|hola|gracias|clima|lluvia|calor|fr\u00edo)\b/i.test(lower)) return "es";
  if (/\b(m\u00e9t\u00e9o|bonjour|merci|temps|pluie|chaud|froid)\b/i.test(lower)) return "fr";
  return "en";
}

function tLang(key, lang) {
  const langCode = lang || state.user.language || "en";
  const translations = TRANSLATIONS[langCode] || TRANSLATIONS.en;
  return translations[key] || TRANSLATIONS.en[key] || key;
}

let voiceRecognition = null;
let voiceListening = false;

function initVoiceRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.warn("Speech Recognition not supported");
    return false;
  }
  voiceRecognition = new SpeechRecognition();
  voiceRecognition.continuous = false;
  voiceRecognition.interimResults = true;
  voiceRecognition.maxAlternatives = 1;
  const uiLangCode = state.user.language || "en";
  if (uiLangCode === "en") voiceRecognition.lang = "en-IN";
  else voiceRecognition.lang = VOICE_LANG_MAP[uiLangCode] || "en-IN";
  voiceRecognition.onstart = () => {
    voiceListening = true;
    updateVoiceButtonState(true);
    showVoiceOverlay();
  };
  voiceRecognition.onend = () => {
    voiceListening = false;
    updateVoiceButtonState(false);
    hideVoiceOverlay();
  };
  voiceRecognition.onerror = (event) => {
    voiceListening = false;
    updateVoiceButtonState(false);
    hideVoiceOverlay();
    if (event.error === "no-speech") showVoiceFeedback(t("voice_no_match"));
    else if (event.error === "not-allowed" || event.error === "service-not-allowed") showVoiceFeedback(t("voice_not_supported"));
    else console.error("Voice recognition error:", event.error);
  };
  voiceRecognition.onresult = (event) => {
    let interimTranscript = "";
    let finalTranscript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) finalTranscript += transcript;
      else interimTranscript += transcript;
    }
    if (interimTranscript) updateVoiceOverlayText(interimTranscript);
    if (finalTranscript) {
      updateVoiceOverlayText(finalTranscript);
      processVoiceCommand(finalTranscript.trim().toLowerCase());
    }
  };
  return true;
}

function startVoiceRecognition() {
  if (!voiceRecognition) {
    if (!initVoiceRecognition()) {
      showVoiceFeedback(t("voice_not_supported"));
      return;
    }
  }
  stopSpeaking();
  const langCode = state.user.language || "en";
  if (langCode === "en") voiceRecognition.lang = "en-IN";
  else voiceRecognition.lang = VOICE_LANG_MAP[langCode] || "en-IN";
  try {
    voiceRecognition.start();
  } catch (e) {
    try {
      voiceRecognition.stop();
      setTimeout(() => voiceRecognition.start(), 200);
    } catch (e2) {
      console.error("Voice start error:", e2);
    }
  }
}

function stopVoiceRecognition() {
  if (voiceRecognition && voiceListening) voiceRecognition.stop();
  stopSpeaking();
}

function processVoiceCommand(command) {
  console.log("Voice command:", command);
  const spokenLang = detectSpokenLanguage(command);
  const keywords = VOICE_KEYWORDS[spokenLang] || VOICE_KEYWORDS.en;
  const hasKeyword = (category) => {
    const kws = keywords[category] || VOICE_KEYWORDS.en[category] || [];
    const enKws = VOICE_KEYWORDS.en[category] || [];
    return kws.some(kw => command.includes(kw)) || enKws.some(kw => command.includes(kw.toLowerCase()));
  };
  const tv = (key) => tLang(key, spokenLang);
  if (hasKeyword("stop")) { stopSpeaking(); showVoiceFeedback(tv("voice_cmd_stop")); return; }
  if (hasKeyword("refresh")) { showVoiceFeedback(tv("voice_cmd_refresh")); fetchWeatherData(); speakText(tv("voice_cmd_refresh"), spokenLang); return; }
  if (hasKeyword("home")) { switchPage("home"); showVoiceFeedback(tv("voice_cmd_home")); speakText(tv("voice_cmd_home"), spokenLang); return; }
  if (hasKeyword("settings")) { switchPage("settings"); showVoiceFeedback(tv("voice_cmd_settings")); speakText(tv("voice_cmd_settings"), spokenLang); return; }
  if (hasKeyword("alerts")) { switchPage("alerts"); showVoiceFeedback(tv("voice_cmd_alerts")); speakText(tv("voice_cmd_alerts"), spokenLang); return; }
  if (hasKeyword("language")) {
    const langMap = { hindi: "hi", हिंदी: "hi", हिन्दी: "hi", english: "en", अंग्रेजी: "en", tamil: "ta", तमिल: "ta", தமிழ்: "ta", telugu: "te", तेलुगु: "te", తెలుగు: "te", bengali: "bn", बंगाली: "bn", বাংলা: "bn", marathi: "mr", मराठी: "mr", gujarati: "gu", ગુજરાતી: "gu", kannada: "kn", ಕನ್ನಡ: "kn", malayalam: "ml", മലയാളം: "ml", punjabi: "pa", ਪੰਜਾਬੀ: "pa", spanish: "es", español: "es", french: "fr", français: "fr", arabic: "ar", العربية: "ar", chinese: "zh", 中文: "zh" };
    let targetLang = null;
    for (const [name, code] of Object.entries(langMap)) {
      if (command.includes(name)) { targetLang = code; break; }
    }
    if (targetLang && LANGUAGES[targetLang]) {
      state.user.language = targetLang;
      saveUserState();
      applyTranslations();
      setupLanguageSelector();
      setupSettingsLanguageSelector();
      if (state.weather) {
        renderWeather();
        renderSmartCards();
        renderDecisionCenter();
        renderHourlyForecast();
        renderDailyForecast();
      }
      const langName = LANGUAGES[targetLang].nativeName;
      showVoiceFeedback(tv("voice_cmd_language") + " " + langName);
      speakText(tv("voice_cmd_language") + " " + langName, targetLang);
      return;
    }
  }
  if (hasKeyword("city")) {
    const cityPatterns = [/(?:weather in|city to|city|switch to|change city to|change to)\s+(.+)/i, /(?:शहर|मौसम में)\s+(.+)/i];
    let cityName = null;
    for (const pattern of cityPatterns) {
      const match = command.match(pattern);
      if (match && match[1]) {
        cityName = match[1].trim();
        cityName = cityName.replace(/\b(weather|temperature|today|now|please)\b/gi, "").trim();
        break;
      }
    }
    if (cityName && cityName.length > 1) {
      changeCityByVoice(cityName, spokenLang);
      return;
    }
  }
  if (hasKeyword("forecast")) { showVoiceFeedback(tv("voice_cmd_forecast")); speakForecast(spokenLang); return; }
  if (hasKeyword("weather") || hasKeyword("temp")) { speakWeatherUpdate(spokenLang); return; }
  if (hasKeyword("rain")) { speakRainUpdate(spokenLang); return; }
  if (hasKeyword("humidity")) { speakSpecificMetric("humidity", spokenLang); return; }
  if (hasKeyword("wind")) { speakSpecificMetric("wind", spokenLang); return; }
  if (hasKeyword("uv")) { speakSpecificMetric("uv", spokenLang); return; }
  if (state.weather) speakWeatherUpdate(spokenLang);
  else { showVoiceFeedback(tv("voice_cmd_unknown")); speakText(tv("voice_cmd_unknown"), spokenLang); }
}

async function changeCityByVoice(cityName, spokenLang) {
  const lang = spokenLang || state.user.language || "en";
  const tl = (key) => tLang(key, lang);
  showVoiceFeedback(tl("voice_cmd_city") + " " + cityName);
  try {
    const geocodeLang = (state.user.language || "en").substring(0, 2);
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=${geocodeLang}&format=json`);
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      const loc = data.results[0];
      state.user.location = { name: `${loc.name}${loc.admin1 ? ", " + loc.admin1 : ""}`, lat: loc.latitude, lon: loc.longitude };
      saveUserState();
      showMainApp();
      document.getElementById("currentLocationName").textContent = state.user.location.name;
      document.getElementById("heroLocation").textContent = state.user.location.name;
      document.getElementById("settingsLocationValue").textContent = state.user.location.name;
      await fetchWeatherData();
      speakText(tl("voice_cmd_city") + " " + loc.name + ". " + tl("voice_speak_weather"), lang);
      setTimeout(() => speakWeatherUpdate(), 2500);
    } else {
      showVoiceFeedback(tl("no_cities") + ": " + cityName);
      speakText(tl("no_cities") + " " + cityName, lang);
    }
  } catch (err) {
    console.error("Voice city search error:", err);
    showVoiceFeedback(tl("search_failed"));
    speakText(tl("search_failed"), lang);
  }
}

function speakText(text, langOverride) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const langCode = langOverride || state.user.language || "en";
  utterance.lang = VOICE_LANG_MAP[langCode] || "en-US";
  utterance.rate = 0.95;
  utterance.pitch = 1;
  const voices = window.speechSynthesis.getVoices();
  const targetLang = VOICE_LANG_MAP[langCode] || "en-US";
  const matchedVoice = voices.find(v => v.lang === targetLang) || voices.find(v => v.lang.startsWith(langCode + "-")) || voices.find(v => v.lang.startsWith(langCode)) || voices.find(v => v.lang === "en-IN" && langCode === "hi") || null;
  if (matchedVoice) utterance.voice = matchedVoice;
  window.speechSynthesis.speak(utterance);
}

function stopSpeaking() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function speakWeatherUpdate(spokenLang) {
  if (!state.weather || !state.weather.current) { speakText(t("failed_load")); return; }
  const w = state.weather.current;
  const code = w.weather_code;
  const info = getWeatherInfo(code, spokenLang);
  const temp = Math.round(w.temperature_2m);
  const feels = Math.round(w.apparent_temperature);
  const humidity = w.relative_humidity_2m;
  const wind = Math.round(w.wind_speed_10m);
  const currentHour = getHourlyIndex(state.weather);
  const uvIndex = state.weather.hourly?.uv_index?.[currentHour] ?? 0;
  const rainProb = state.weather.hourly?.precipitation_probability?.[currentHour] ?? 0;
  const locName = state.user.location ? state.user.location.name : "";
  const lang = spokenLang || state.user.language || "en";
  const tl = (key) => tLang(key, lang);
  let message = `${tl("voice_speak_location")} ${locName}. `;
  message += `${tl("voice_speak_temp")} ${temp} ${tl("voice_speak_degrees")}. `;
  message += `${tl("voice_speak_feels")} ${feels} ${tl("voice_speak_degrees")}. `;
  message += `${tl("voice_speak_condition")} ${info.label}. `;
  message += `${tl("voice_speak_humidity")} ${humidity} ${tl("voice_speak_percent")}. `;
  message += `${tl("voice_speak_wind")} ${wind} ${tl("voice_speak_kmh")}. `;
  message += `${tl("voice_speak_uv")} ${Math.round(uvIndex)}. `;
  message += `${tl("voice_speak_rain")} ${rainProb} ${tl("voice_speak_percent")}.`;
  showVoiceFeedback(tl("voice_cmd_weather"));
  speakText(message, lang);
}

function speakForecast(spokenLang) {
  if (!state.weather || !state.weather.daily) { speakText(t("failed_load")); return; }
  const lang = spokenLang || state.user.language || "en";
  const tl = (key) => tLang(key, lang);
  const daily = state.weather.daily;
  let message = tl("voice_cmd_forecast") + ". ";
  const dayCount = Math.min(3, daily.time.length);
  const dayNames = [tl("today"), tl("sun"), tl("mon"), tl("tue"), tl("wed"), tl("thu"), tl("fri"), tl("sat")];
  for (let i = 0; i < dayCount; i++) {
    const date = new Date(daily.time[i]);
    const dayIdx = date.getDay();
    const dayLabel = i === 0 ? tl("today") : dayNames[dayIdx];
    const maxTemp = Math.round(daily.temperature_2m_max[i]);
    const minTemp = Math.round(daily.temperature_2m_min[i]);
    const code = daily.weather_code[i];
    const info = getWeatherInfo(code, lang);
    const rainP = daily.precipitation_probability_max ? (daily.precipitation_probability_max[i] || 0) : 0;
    message += `${dayLabel}: ${tl("voice_speak_high")} ${maxTemp}, ${tl("voice_speak_low")} ${minTemp} ${tl("voice_speak_degrees")}, ${info.label}, ${tl("voice_speak_rain")} ${rainP} ${tl("voice_speak_percent")}. `;
  }
  showVoiceFeedback(tl("voice_cmd_forecast"));
  speakText(message, lang);
}

function speakRainUpdate(spokenLang) {
  if (!state.weather || !state.weather.current) { speakText(t("failed_load")); return; }
  const lang = spokenLang || state.user.language || "en";
  const tl = (key) => tLang(key, lang);
  const currentHour = getHourlyIndex(state.weather);
  const rainProb = state.weather.hourly?.precipitation_probability?.[currentHour] ?? 0;
  const precip = state.weather.current.precipitation ?? 0;
  const daily = state.weather.daily;
  const tomorrowRain = daily?.precipitation_probability_max?.[1] ?? 0;
  let message = `${tl("voice_speak_rain")} ${rainProb} ${tl("voice_speak_percent")}. `;
  if (precip > 0) message += `${precip} mm. `;
  if (tomorrowRain > 50) message += tl("alert_tomorrow_rain");
  showVoiceFeedback(tl("voice_speak_rain"));
  speakText(message, lang);
}

function speakSpecificMetric(metric, spokenLang) {
  if (!state.weather || !state.weather.current) { speakText(t("failed_load")); return; }
  const lang = spokenLang || state.user.language || "en";
  const tl = (key) => tLang(key, lang);
  const w = state.weather.current;
  const currentHour = getHourlyIndex(w);
  let message = "";
  switch (metric) {
    case "humidity": message = `${tl("voice_speak_humidity")} ${w.relative_humidity_2m} ${tl("voice_speak_percent")}.`; break;
    case "wind": message = `${tl("voice_speak_wind")} ${Math.round(w.wind_speed_10m)} ${tl("voice_speak_kmh")}.`; break;
    case "uv": const uvIndex = state.weather.hourly?.uv_index?.[currentHour] ?? 0; message = `${tl("voice_speak_uv")} ${Math.round(uvIndex)}.`; break;
    default: return;
  }
  showVoiceFeedback(message);
  speakText(message, lang);
}

function updateVoiceButtonState(listening) {
  const btn = document.getElementById("btnVoice");
  if (!btn) return;
  if (listening) btn.classList.add("listening");
  else btn.classList.remove("listening");
}

function showVoiceOverlay() {
  let overlay = document.getElementById("voiceOverlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "voiceOverlay";
    overlay.className = "voice-overlay";
    overlay.innerHTML = `
      <div class="voice-overlay-content">
        <div class="voice-pulse-ring"></div>
        <div class="voice-pulse-ring"></div>
        <div class="voice-mic-icon">🎙️</div>
        <div class="voice-status" id="voiceStatus">${t("voice_listening")}</div>
        <div class="voice-text" id="voiceText">${t("voice_tap_to_speak")}</div>
        <div class="voice-feedback" id="voiceFeedback"></div>
        <button class="voice-cancel-btn" id="voiceCancelBtn">✕</button>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector("#voiceCancelBtn").addEventListener("click", () => {
      stopVoiceRecognition();
    });
  }
  overlay.querySelector("#voiceStatus").textContent = t("voice_listening");
  overlay.querySelector("#voiceText").textContent = t("voice_tap_to_speak");
  overlay.querySelector("#voiceFeedback").textContent = "";
  overlay.classList.remove("hide");
  overlay.style.display = "flex";
}

function hideVoiceOverlay() {
  const overlay = document.getElementById("voiceOverlay");
  if (overlay) {
    overlay.classList.add("hide");
    setTimeout(() => {
      overlay.style.display = "none";
      overlay.classList.remove("hide");
    }, 300);
  }
}

function updateVoiceOverlayText(text) {
  const voiceText = document.getElementById("voiceText");
  if (voiceText) voiceText.textContent = text;
}

function showVoiceFeedback(text) {
  const feedback = document.getElementById("voiceFeedback");
  if (feedback) {
    feedback.textContent = text;
    feedback.classList.add("show");
  }
  const voiceText = document.getElementById("voiceText");
  if (voiceText) voiceText.textContent = text;
}

function setupVoiceButton() {
  const btn = document.getElementById("btnVoice");
  if (!btn) return;
  btn.addEventListener("click", () => {
    if (voiceListening) stopVoiceRecognition();
    else startVoiceRecognition();
  });
  if (window.speechSynthesis) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }
}

function applyVoiceTranslations() {
  const overlay = document.getElementById("voiceOverlay");
  if (overlay) {
    const status = overlay.querySelector("#voiceStatus");
    const text = overlay.querySelector("#voiceText");
    if (status) status.textContent = t("voice_listening");
    if (text) text.textContent = t("voice_tap_to_speak");
  }
}

// ============================================
// PREMIUM AI WEATHER DASHBOARD
// ============================================
function renderAIDashboard() {
  const w = state.weather;
  const aiPage = document.getElementById("aiPage");
  if (!w) {
    if (aiPage) aiPage.innerHTML = '<div style="text-align:center;padding:60px 20px;color:rgba(255,255,255,0.5);">🌡️ Loading AI analysis...</div>';
    return;
  }
  renderAIConfidence(w);
  renderAIInsights(w);
  renderAITempChart(w);
  renderAIRainChart(w);
  renderAIRiskAnalysis(w);
  renderAIRecommendations(w);
  renderAIPatternAnalysis(w);
  renderAIAnomalyDetection(w);
  applyAIDashboardTranslations();
}

function renderAIConfidence(w) {
  let confidence = 85;
  if (w.hourly && w.hourly.time && w.hourly.time.length >= 24) confidence += 5;
  if (w.daily && w.daily.time && w.daily.time.length >= 7) confidence += 3;
  if (w.current && w.current.apparent_temperature !== undefined) confidence += 4;
  confidence = Math.min(confidence, 98);
  const valueEl = document.getElementById("aiConfidenceValue");
  if (valueEl) valueEl.textContent = confidence + "%";
  const arc = document.getElementById("aiConfidenceArc");
  if (arc) {
    const circumference = 327;
    const offset = circumference - (circumference * confidence) / 100;
    setTimeout(() => {
      arc.style.strokeDashoffset = offset;
    }, 300);
  }
  const accEl = document.getElementById("aiAccuracyLabel");
  if (accEl) accEl.textContent = "Data completeness: --% 🥅";
}

function renderAIInsights(w) {
  const grid = document.getElementById("aiInsightsGrid");
  if (!grid) return;
  const currentHour = getHourlyIndex(w);
  const temps = w.hourly?.temperature_2m || [];
  const tempNow = w.current.temperature_2m;
  const tempMax = w.daily?.temperature_2m_max?.[0] ?? tempNow;
  const tempMin = w.daily?.temperature_2m_min?.[0] ?? tempNow;
  const humidity = w.current.relative_humidity_2m;
  const windMax = w.daily?.wind_speed_10m_max?.[0] ?? w.current.wind_speed_10m;
  const rainProbMax = w.daily?.precipitation_probability_max?.[0] ?? 0;
  const uvMax = w.daily?.uv_index_max?.[0] ?? 0;
  const futureTemps = temps.slice(currentHour, currentHour + 6);
  const avgFuture = futureTemps.reduce((a, b) => a + b, 0) / (futureTemps.length || 1);
  const tempTrendDir = avgFuture > tempNow + 1 ? "up" : avgFuture < tempNow - 1 ? "down" : "stable";
  const tempTrendIcon = tempTrendDir === "up" ? "↗" : tempTrendDir === "down" ? "↘" : "→";
  const heatIndex = tempNow + (humidity > 60 ? (humidity - 60) * 0.15 : 0);
  const comfortScore = Math.round(100 - Math.abs(tempNow - 24) * 3 - (humidity > 70 ? 10 : 0) - (windMax > 30 ? 10 : 0));
  const comfortLabel = comfortScore >= 75 ? t("ai_comfort_high") : comfortScore >= 50 ? t("ai_comfort_moderate") : t("ai_comfort_low");
  const code = w.current.weather_code;
  let stormProb = 0;
  if (code >= 95) stormProb = 85;
  else if (code >= 80) stormProb = 60;
  else if (code >= 61 && code <= 67) stormProb = 40;
  else if (code >= 51 && code <= 57) stormProb = 20;
  else stormProb = 5;
  const visibility = w.hourly?.visibility?.[currentHour] ?? 10000;
  const visibilityKm = (visibility / 1000).toFixed(1);
  const visQuality = visibility > 10000 ? t("ai_vis_excellent") : visibility > 5000 ? t("ai_vis_good") : visibility > 2000 ? t("ai_vis_moderate") : t("ai_vis_poor");
  const insights = [
    { icon: "🌡️", label: t("ai_peak_temp"), value: `${Math.round(tempMax)}°/${Math.round(tempMin)}°`, desc: t("ai_peak_temp_desc"), trend: tempTrendDir, trendText: `${tempTrendIcon} ${Math.abs(Math.round(avgFuture - tempNow))}°`, color: "#ff9800" },
    { icon: "🔥", label: t("ai_heat_index"), value: `${Math.round(heatIndex)}°`, desc: t("ai_heat_index_desc"), trend: heatIndex > 35 ? "up" : "stable", trendText: heatIndex > 35 ? t("ai_caution") : t("ai_normal"), color: "#ff5e6c" },
    { icon: "😊", label: t("ai_comfort"), value: `${comfortScore}`, desc: comfortLabel, trend: comfortScore >= 70 ? "up" : comfortScore >= 50 ? "stable" : "down", trendText: comfortLabel, color: "#66bb6a" },
    { icon: "⛈️", label: t("ai_storm_prob"), value: `${stormProb}%`, desc: stormProb > 50 ? t("ai_storm_high") : stormProb > 25 ? t("ai_storm_moderate") : t("ai_storm_low"), trend: stormProb > 50 ? "up" : "stable", trendText: stormProb > 50 ? t("ai_alert") : t("ai_safe"), color: "#7c4dff" }
  ];
  grid.innerHTML = insights.map(ins => `
    <div class="ai-insight-card" style="--accent-color: ${ins.color};">
      <div class="ai-insight-icon">${ins.icon}</div>
      <div class="ai-insight-label">${ins.label}</div>
      <div class="ai-insight-value">${ins.value}</div>
      <div class="ai-insight-desc">${ins.desc}</div>
      <span class="ai-insight-trend ${ins.trend}">${ins.trendText}</span>
    </div>
  `).join("");
}

function renderAITempChart(w) {
  const svg = document.getElementById("aiTempChart");
  if (!svg || !w.hourly) return;
  const start = getHourlyIndex(w);
  const temps = (w.hourly.temperature_2m || []).slice(start, start + 24);
  const currentHour = 0;
  if (temps.length < 2) return;
  const minT = Math.min(...temps) - 2;
  const maxT = Math.max(...temps) + 2;
  const range = maxT - minT || 1;
  const width = 340;
  const height = 130;
  const padding = 15;
  const chartW = width - padding * 2;
  const chartH = height - padding * 2;
  const points = temps.map((temp, i) => {
    const x = padding + (i / (temps.length - 1)) * chartW;
    const y = padding + chartH - ((temp - minT) / range) * chartH;
    return { x, y, temp, hour: i };
  });
  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cpx = (prev.x + curr.x) / 2;
    pathD += ` Q ${cpx} ${prev.y} ${cpx} ${(prev.y + curr.y) / 2} T ${curr.x} ${curr.y}`;
  }
  const areaD = pathD + ` L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;
  const currentPoint = points[currentHour] || points[0];
  svg.innerHTML = `
    <defs>
      <linearGradient id="tempAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style="stop-color:#ff9800;stop-opacity:0.4"/>
        <stop offset="100%" style="stop-color:#ff9800;stop-opacity:0"/>
      </linearGradient>
    </defs>
    <path class="ai-chart-area" d="${areaD}" fill="url(#tempAreaGrad)"/>
    <path class="ai-chart-path" d="${pathD}" stroke="#ff9800"/>
    <circle class="ai-chart-dot" cx="${currentPoint.x}" cy="${currentPoint.y}" r="5" fill="#fff" stroke="#ff9800" stroke-width="2.5"/>
    <text x="${currentPoint.x}" y="${currentPoint.y - 12}" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">${Math.round(currentPoint.temp)}°</text>
  `;
  const labelsEl = document.getElementById("aiTempLabels");
  if (labelsEl) {
    const labelHours = [0, 6, 12, 18, 23];
    labelsEl.innerHTML = labelHours.map(h => {
      const hourLabel = h === 0 ? "Now" : `${h}h`;
      return `<span>${hourLabel}</span>`;
    }).join("");
  }
  const trendEl = document.getElementById("aiTempTrend");
  if (trendEl) {
    const future = temps.slice(currentHour, currentHour + 6);
    const avgFuture = future.reduce((a, b) => a + b, 0) / (future.length || 1);
    const diff = avgFuture - temps[currentHour];
    trendEl.textContent = diff > 1 ? `↗ +${Math.round(diff)}°` : diff < -1 ? `↘ ${Math.round(diff)}°` : "→ Stable";
  }
}

function renderAIRainChart(w) {
  const svg = document.getElementById("aiRainChart");
  if (!svg || !w.hourly) return;
  const start = getHourlyIndex(w);
  const rainProbs = (w.hourly.precipitation_probability || []).slice(start, start + 24);
  while (rainProbs.length < 24) rainProbs.push(0);
  const currentHour = 0;
  const width = 340;
  const height = 130;
  const padding = 15;
  const chartW = width - padding * 2;
  const chartH = height - padding * 2;
  const barW = (chartW / 24) * 0.7;
  const gap = (chartW / 24) * 0.3;
  let bars = "";
  rainProbs.forEach((prob, i) => {
    const barH = (prob / 100) * chartH;
    const x = padding + i * (barW + gap);
    const y = padding + chartH - barH;
    const isCurrent = i === currentHour;
    const color = prob > 70 ? "#ff5e6c" : prob > 40 ? "#7c4dff" : "#4dd0e1";
    bars += `<rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="2" fill="${color}" opacity="${isCurrent ? 1 : 0.6}"/>`;
  });
  svg.innerHTML = `${bars}`;
  const labelsEl = document.getElementById("aiRainLabels");
  if (labelsEl) {
    const labelHours = [0, 6, 12, 18, 23];
    labelsEl.innerHTML = labelHours.map(h => {
      const hourLabel = h === 0 ? "Now" : `${h}h`;
      return `<span>${hourLabel}</span>`;
    }).join("");
  }
  const trendEl = document.getElementById("aiRainTrend");
  if (trendEl) {
    const maxRain = Math.max(...rainProbs);
    trendEl.textContent = maxRain > 60 ? `Peak ${maxRain}%` : `Max ${maxRain}%`;
  }
}

function renderAIRiskAnalysis(w) {
  const grid = document.getElementById("aiRiskGrid");
  if (!grid) return;
  const code = w.current.weather_code;
  const actuallyRaining = isActuallyRaining(w);
  const uvMax = w.daily?.uv_index_max?.[0] ?? 0;
  const windMax = w.daily?.wind_speed_10m_max?.[0] ?? w.current.wind_speed_10m;
  const rainProbMax = w.daily?.precipitation_probability_max?.[0] ?? 0;
  const humidity = w.current.relative_humidity_2m;
  const temp = w.current.temperature_2m;
  const risks = [
    { name: t("ai_risk_flood"), level: actuallyRaining ? (code >= 61 ? "high" : "moderate") : "low", score: actuallyRaining ? (code >= 61 ? 75 : 50) : 10, desc: actuallyRaining ? (code >= 61 ? t("ai_risk_flood_high_desc") : t("ai_risk_flood_low_desc")) : t("ai_risk_flood_low_desc"), color: actuallyRaining ? (code >= 61 ? "#ff5e6c" : "#ff9800") : "#66bb6a" },
    { name: t("ai_risk_uv"), level: uvMax > 7 ? "high" : uvMax > 5 ? "moderate" : "low", score: Math.min(uvMax * 10, 100), desc: uvMax > 7 ? t("ai_risk_uv_high_desc") : t("ai_risk_uv_low_desc"), color: uvMax > 7 ? "#ff5e6c" : uvMax > 5 ? "#ff9800" : "#66bb6a" },
    { name: t("ai_risk_wind"), level: windMax > 50 ? "high" : windMax > 30 ? "moderate" : "low", score: Math.min(windMax * 1.5, 100), desc: windMax > 50 ? t("ai_risk_wind_high_desc") : t("ai_risk_wind_low_desc"), color: windMax > 50 ? "#ff5e6c" : windMax > 30 ? "#ff9800" : "#66bb6a" },
    { name: t("ai_risk_heat"), level: temp > 40 ? "critical" : temp > 35 ? "high" : temp > 30 ? "moderate" : "low", score: temp > 40 ? 90 : temp > 35 ? 70 : temp > 30 ? 45 : 15, desc: temp > 35 ? t("ai_risk_heat_high_desc") : t("ai_risk_heat_low_desc"), color: temp > 40 ? "#ff2d55" : temp > 35 ? "#ff5e6c" : temp > 30 ? "#ff9800" : "#66bb6a" }
  ];
  grid.innerHTML = risks.map(r => `
    <div class="ai-risk-card">
      <div class="ai-risk-header">
        <span class="ai-risk-name">${r.name}</span>
        <span class="ai-risk-level ${r.level}">${t("ai_risk_" + r.level)}</span>
      </div>
      <div class="ai-risk-bar">
        <div class="ai-risk-bar-fill" style="width: ${r.score}%; background: ${r.color};"></div>
      </div>
      <div class="ai-risk-desc">${r.desc}</div>
    </div>
  `).join("");
}

function renderAIRecommendations(w) {
  const contentEl = document.getElementById("aiRecContent");
  const actionsEl = document.getElementById("aiRecActions");
  if (!contentEl) return;
  const code = w.current.weather_code;
  const temp = w.current.temperature_2m;
  const humidity = w.current.relative_humidity_2m;
  const rainProb = w.daily?.precipitation_probability_max?.[0] ?? 0;
  const uvMax = w.daily?.uv_index_max?.[0] ?? 0;
  const windMax = w.daily?.wind_speed_10m_max?.[0] ?? 0;
  const personas = state.user.personas || [];
  const recs = [];
  const actuallyRaining = isActuallyRaining(w);
  if (actuallyRaining) recs.push({ icon: "☂️", color: "#4dd0e1", title: t("ai_rec_umbrella_title"), desc: t("ai_rec_umbrella_desc") });
  if (uvMax > 7) recs.push({ icon: "🧴", color: "#ff9800", title: t("ai_rec_sunscreen_title"), desc: t("ai_rec_sunscreen_desc") });
  if (temp > 35) recs.push({ icon: "💧", color: "#ff5e6c", title: t("ai_rec_hydration_title"), desc: t("ai_rec_hydration_desc") });
  if (windMax > 40) recs.push({ icon: "🌬️", color: "#7c4dff", title: t("ai_rec_wind_title"), desc: t("ai_rec_wind_desc") });
  if (personas.includes("farmer") && actuallyRaining) recs.push({ icon: "🌱", color: "#66bb6a", title: t("ai_rec_farmer_title"), desc: t("ai_rec_farmer_desc") });
  if (personas.includes("driver") && (code >= 61 || windMax > 40)) recs.push({ icon: "🚗", color: "#ff5e6c", title: t("ai_rec_driver_title"), desc: t("ai_rec_driver_desc") });
  if (personas.includes("student") && humidity < 60 && temp < 30) recs.push({ icon: "📚", color: "#4dd0e1", title: t("ai_rec_student_title"), desc: t("ai_rec_student_desc") });
  if (recs.length === 0) recs.push({ icon: "✅", color: "#66bb6a", title: t("ai_rec_allclear_title"), desc: t("ai_rec_allclear_desc") });
  const displayRecs = recs.slice(0, 4);
  contentEl.innerHTML = displayRecs.map(r => `
    <div class="ai-rec-item" style="--rec-color: ${r.color};">
      <div class="ai-rec-item-icon">${r.icon}</div>
      <div class="ai-rec-item-text">
        <div class="ai-rec-item-title">${r.title}</div>
        <div class="ai-rec-item-desc">${r.desc}</div>
      </div>
    </div>
  `).join("");
  if (actionsEl) actionsEl.innerHTML = `
    <button class="ai-rec-action-btn" onclick="speakWeatherUpdate()">🔊 ${t("ai_action_listen")}</button>
    <button class="ai-rec-action-btn" onclick="switchPage('home')">🏠 ${t("ai_action_home")}</button>
  `;
}

function renderAIPatternAnalysis(w) {
  const card = document.getElementById("aiPatternCard");
  if (!card) return;
  const temps = w.hourly?.temperature_2m || [];
  const currentHour = getHourlyIndex(w);
  const dayTemps = temps.slice(currentHour, currentHour + 24);
  const dayMax = Math.max(...dayTemps);
  const dayMin = Math.min(...dayTemps);
  const diurnalRange = Math.round(dayMax - dayMin);
  const dailyMaxes = w.daily?.temperature_2m_max || [];
  const weeklyAvg = dailyMaxes.reduce((a, b) => a + b, 0) / (dailyMaxes.length || 1);
  const trendDir = dailyMaxes.length > 1 && dailyMaxes[dailyMaxes.length - 1] > dailyMaxes[0] ? "↗" : "↘";
  const humidity = w.current.relative_humidity_2m;
  const humidityPattern = humidity > 80 ? t("ai_pattern_humid_high") : humidity > 60 ? t("ai_pattern_humid_moderate") : t("ai_pattern_humid_low");
  const pressures = w.hourly?.pressure_msl?.slice(0, 12) || [];
  let pressureStable = true;
  if (pressures.length > 1) {
    const pMax = Math.max(...pressures);
    const pMin = Math.min(...pressures);
    pressureStable = (pMax - pMin) < 3;
  }
  const patterns = [
    { icon: "📈", name: t("ai_pattern_diurnal"), desc: t("ai_pattern_diurnal_desc"), value: `${diurnalRange}°` },
    { icon: "🌡️", name: t("ai_pattern_weekly"), desc: `${t("ai_pattern_weekly_desc")} ${Math.round(weeklyAvg)}°`, value: trendDir },
    { icon: "💧", name: t("ai_pattern_humidity"), desc: humidityPattern, value: `${humidity}%` },
    { icon: "📊", name: t("ai_pattern_pressure"), desc: pressureStable ? t("ai_pattern_pressure_stable") : t("ai_pattern_pressure_changing"), value: pressureStable ? "✓" : "⚠" }
  ];
  card.innerHTML = patterns.map(p => `
    <div class="ai-pattern-item">
      <div class="ai-pattern-icon">${p.icon}</div>
      <div class="ai-pattern-info">
        <div class="ai-pattern-name">${p.name}</div>
        <div class="ai-pattern-desc">${p.desc}</div>
      </div>
      <div class="ai-pattern-value">${p.value}</div>
    </div>
  `).join("");
}

function renderAIAnomalyDetection(w) {
  const list = document.getElementById("aiAnomalyList");
  if (!list) return;
  const temp = w.current.temperature_2m;
  const humidity = w.current.relative_humidity_2m;
  const wind = w.current.wind_speed_10m;
  const code = w.current.weather_code;
  const uvMax = w.daily?.uv_index_max?.[0] ?? 0;
  const anomalies = [];
  if (temp > 40) anomalies.push({ icon: "🔥", title: t("ai_anomaly_temp_high"), desc: t("ai_anomaly_temp_high_desc"), status: "warning" });
  else if (temp < 5) anomalies.push({ icon: "🥶", title: t("ai_anomaly_temp_low"), desc: t("ai_anomaly_temp_low_desc"), status: "warning" });
  else anomalies.push({ icon: "✅", title: t("ai_anomaly_temp_normal"), desc: t("ai_anomaly_temp_normal_desc"), status: "normal" });
  if (humidity > 90) anomalies.push({ icon: "💧", title: t("ai_anomaly_humidity_high"), desc: t("ai_anomaly_humidity_high_desc"), status: "warning" });
  else anomalies.push({ icon: "✅", title: t("ai_anomaly_humidity_normal"), desc: t("ai_anomaly_humidity_normal_desc"), status: "normal" });
  if (wind > 50) anomalies.push({ icon: "🌬️", title: t("ai_anomaly_wind_high"), desc: t("ai_anomaly_wind_high_desc"), status: "warning" });
  else anomalies.push({ icon: "✅", title: t("ai_anomaly_wind_normal"), desc: t("ai_anomaly_wind_normal_desc"), status: "normal" });
  if (uvMax > 8) anomalies.push({ icon: "☀️", title: t("ai_anomaly_uv_high"), desc: t("ai_anomaly_uv_high_desc"), status: "warning" });
  else anomalies.push({ icon: "✅", title: t("ai_anomaly_uv_normal"), desc: t("ai_anomaly_uv_normal_desc"), status: "normal" });
  list.innerHTML = anomalies.map(a => `
    <div class="ai-anomaly-item ${a.status}">
      <div class="ai-anomaly-icon">${a.icon}</div>
      <div class="ai-anomaly-text">
        <div class="ai-anomaly-title">${a.title}</div>
        <div class="ai-anomaly-desc">${a.desc}</div>
      </div>
      <div class="ai-anomaly-status ${a.status}">${a.status === "warning" ? t("ai_anomaly_warn") : t("ai_anomaly_ok")}</div>
    </div>
  `).join("");
}

function applyAIDashboardTranslations() {
  setText("aiDashTitle", t("ai_dash_title"));
  setText("aiDashSubtitle", t("ai_dash_subtitle"));
  setText("aiLiveLabel", t("ai_live"));
  setText("aiConfidenceLabel", t("ai_confidence"));
  setText("aiModelLabel", "Rule-Based Decision Engine ⚙");
  setText("aiUpdatedLabel", t("ai_updated_now"));
  setText("aiInsightsTitle", "⚡ " + t("ai_insights_title"));
  setText("aiTempChartTitle", "📈 " + t("ai_temp_chart_title"));
  setText("aiRainChartTitle", "🌧️ " + t("ai_rain_chart_title"));
  setText("aiRiskTitle", "⚠️ " + t("ai_risk_title"));
  setText("aiRecTitle", t("ai_rec_title"));
  setText("aiPatternTitle", "🔬 " + t("ai_pattern_title"));
  setText("aiAnomalyTitle", "🚨 " + t("ai_anomaly_title"));
  document.querySelectorAll(".nav-item").forEach(item => {
    if (item.dataset.page === "ai") {
      const labelEl = item.querySelector(".nav-label");
      if (labelEl) labelEl.textContent = t("nav_ai");
    }
  });
}

// ============================================
// SIH26076 WINNING ENHANCEMENT LAYER (Event)
// ============================================
(function initSIH26076Enhancement() {
  'use strict';
  const SIH = {
    mounted: false,
    labels: { en: { badge: "SIH26076 • PERSONALIZED WEATHER", title: "Your Weather, Your Decisions", sub: "MAUSAM turns live weather into the information that matters most to you.", forYou: "Recommended for you", why: "Why this matters", live: "LIVE PERSONALIZATION", based: "Based on your persona, location & live weather", urgent: "Priority alert", data: "Data confidence", high: "High", medium: "Medium", low: "Limited", refresh: "Refresh insight", action: "Recommended action", switch: "Switch persona", all: "All personas", safe: "No priority weather action required right now." },
      hi: { badge: "SIH26076 • पर्सनलाइज़्ड मौसम", title: "आपका मौसम, आपके फैसले", sub: "MAUSAM लाइव मौसम को आपकी जरूरत के अनुसार सबसे जरूरी जानकारी में बदलता है।", forYou: "आपके लिए सुझाव", why: "यह क्यों जरूरी है", live: "लाइव पर्सनलाइज़ेशन", based: "आपकी प्रोफाइल, लोकेशन और लाइव मौसम पर आधारित", urgent: "जरूरी अलर्ट", data: "डेटा विश्वसनीयता", high: "उच्च", medium: "मध्यम", low: "सीमित", refresh: "सुझाव रीफ्रेश करें", action: "सुझाया गया कदम", switch: "पर्सोना बदलें", all: "सभी पर्सोना", safe: "अभी किसी खास मौसम कार्रवाई की जरूरत नहीं है।" }
    },
    personaMeta: {
      health: { icon: "🩺", color: "#66bb6a", name: "Health", focus: "UV, heat, humidity & outdoor exposure" },
      fitness: { icon: "🏃", color: "#ff9800", name: "Fitness", focus: "Workout window, heat & rain risk" },
      beach: { icon: "🏖️", color: "#42a5f5", name: "Beach", focus: "UV, water/waves and rain conditions" },
      traveler: { icon: "✈️", color: "#ab47bc", name: "Traveler", focus: "Rain, temperature and trip readiness" },
      family: { icon: "👨‍👩‍👧", color: "#ec407a", name: "Family", focus: "Commute, rain and child safety" },
      farmer: { icon: "🌾", color: "#8d6e63", name: "Farmer", focus: "Rainfall, moisture and field operations" },
      event: { icon: "🎉", color: "#ff4081", name: "Event", focus: "Wedding, birthday, party conditions" },
      student: { icon: "📚", color: "#26c6da", name: "Student", focus: "Comfort, focus and study conditions" },
      driver: { icon: "🚗", color: "#78909c", name: "Driver", focus: "Visibility, rain, wind and road risk" },
      general: { icon: "🌤️", color: "#ffd54f", name: "General", focus: "Temperature, rain and daily planning" }
    },
    getLang() { return (window.state && state.user && state.user.language === "hi") ? "hi" : "en"; },
    L(key) { return (this.labels[this.getLang()] || this.labels.en)[key] || this.labels.en[key] || key; },
    esc(v) { return String(v ?? "").replace(/[&<>'"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c])); },
    current(w) { const hourIndex = getHourlyIndex(w); const rain = getSafeArrayValue(w.hourly?.precipitation_probability, hourIndex, Number(w.daily?.precipitation_probability_max?.[0] ?? 0)); const visibility = getSafeArrayValue(w.hourly?.visibility, hourIndex, 10000); return { temp: Number(w.current?.temperature_2m ?? 0), humidity: Number(w.current?.relative_humidity_2m ?? 0), wind: Number(w.current?.wind_speed_10m ?? 0), code: Number(w.current?.weather_code ?? 0), rain: Number(rain), visibility: Number(visibility), uv: Number(w.daily?.uv_index_max?.[0] ?? 0), precip: Number(w.current?.precipitation ?? 0), hourIndex }; },
    buildActions(w) { const c = this.current(w), ps = state.user.personas || []; const actions = []; const add = (persona, severity, title, text, reason) => actions.push({ persona, severity, title, text, reason, meta: this.personaMeta[persona] || this.personaMeta.general }); const rain = c.rain, wet = c.code >= 51, storm = c.code >= 95, fog = c.code === 45 || c.code === 48;
      if (storm) add("general", "urgent", "Severe weather nearby", "Avoid exposed/open areas and monitor official alerts.", "Thunderstorm conditions are detected in the live forecast.");
      else if (rain >= 70 || c.code === 82) add("general", "urgent", "Heavy rain window", "Carry rain protection and avoid unnecessary travel during the peak rain period.", `Rain probability is ${Math.round(rain)}%.`);
      if (ps.includes("driver") && (fog || c.visibility < 5000 || wet || c.wind > 35)) add("driver", c.visibility < 2000 || storm ? "urgent" : "high", fog ? "Low visibility" : "Road caution", fog ? "Use fog lights, reduce speed and increase following distance." : "Slow down on wet roads and keep extra distance.", `Visibility is ${(c.visibility / 1000).toFixed(1)} km; wind is ${Math.round(c.wind)} km/h; rain chance ${Math.round(rain)}%.`);
      if (ps.includes("farmer")) { if (rain >= 60 || wet) add("farmer", rain >= 80 ? "high" : "medium", "Field operation advisory", "Delay spraying during rain and review irrigation before applying water.", `Rain probability is ${Math.round(rain)}% and current precipitation is ${c.precip.toFixed(1)} mm.`); else if (rain < 30 && c.humidity < 45) add("farmer", "medium", "Irrigation check", "Low rain and lower humidity suggest checking soil moisture before irrigation.", `Rain probability is ${Math.round(rain)}% and humidity is ${Math.round(c.humidity)}%.`); }
      if (ps.includes("health") && (c.uv >= 7 || c.temp >= 35 || c.humidity >= 85)) add("health", c.uv >= 9 || c.temp >= 40 ? "high" : "medium", "Outdoor health caution", c.uv >= 7 ? "Prefer shade/protection during peak UV hours." : "Take heat breaks, hydrate and avoid prolonged outdoor exposure.", `UV ${Math.round(c.uv)}, temperature ${Math.round(c.temp)}°C, humidity ${Math.round(c.humidity)}%.`);
      if (ps.includes("fitness") && (c.temp > 32 || rain >= 50 || c.uv >= 8)) add("fitness", "medium", "Choose a better workout window", "Prefer an early/late outdoor session or move indoors if conditions worsen.", `Temperature ${Math.round(c.temp)}°C, rain ${Math.round(rain)}%, UV ${Math.round(c.uv)}.`);
      if (ps.includes("event") && (rain >= 50 || storm || c.temp > 35 || c.temp < 10)) add("event", "medium", "Event planning advisory", "Check weather before scheduling your event, and prepare contingency plans.", `Rain chance ${Math.round(rain)}%, temp ${Math.round(c.temp)}°C, wind ${Math.round(c.wind)} km/h.`);
      if (ps.includes("student") && (c.temp >= 32 || c.humidity >= 80)) add("student", "medium", "Study comfort alert", "Use a cool, ventilated space and take regular breaks for better concentration.", `Temperature ${Math.round(c.temp)}°C and humidity ${Math.round(c.humidity)}%.`);
      if (ps.includes("family") && (rain >= 50 || wet || c.temp < 12)) add("family", "medium", "Family commute check", "Plan school/commute timing around rain and carry appropriate protection.", `Rain chance ${Math.round(rain)}% and temperature ${Math.round(c.temp)}°C.`);
      if (ps.includes("traveler") && rain >= 50) add("traveler", "medium", "Trip readiness", "Keep rain protection ready and recheck the forecast before departure.", `Rain probability is ${Math.round(rain)}%.`);
      if (ps.includes("beach") && (c.uv >= 7 || rain >= 50 || c.wind > 30)) add("beach", "medium", "Beach conditions need care", "Check UV, rain and wind before planning extended beach time.", `UV ${Math.round(c.uv)}, rain ${Math.round(rain)}%, wind ${Math.round(c.wind)} km/h.`);
      if (!actions.length) { const p = ps[0] || "general", meta = this.personaMeta[p] || this.personaMeta.general; add(p, "low", "Conditions look manageable", "No high-priority weather action is triggered right now. Continue normal planning.", "Current weather signals are within the app's action thresholds."); }
      const rank = { urgent: 4, high: 3, medium: 2, low: 1 };
      return actions.sort((a, b) => rank[b.severity] - rank[a.severity]).slice(0, 5);
    },
    confidence(w) { let score = 60; if (w.current) score += 10; if (w.hourly?.time?.length >= 24) score += 12; if (w.daily?.time?.length >= 7) score += 10; if (w.current?.apparent_temperature !== undefined) score += 4; if (w.hourly?.visibility) score += 4; return Math.min(score, 100); },
    mount() { if (this.mounted || !window.state || !state.weather) return; const cards = document.getElementById("smartCards"); if (!cards) return; const host = document.getElementById("sihPersonalization"); if (host) this.mounted = true; else { const el = document.createElement("section"); el.id = "sihPersonalization"; el.className = "sih-cockpit"; cards.parentNode.insertBefore(el, cards); } this.render(); this.mounted = true; },
    render() { const host = document.getElementById("sihPersonalization"); if (!host || !state.weather) return; const actions = this.buildActions(state.weather), conf = this.confidence(state.weather); const loc = state.user.location?.name || "Your location"; const ps = state.user.personas || []; const aqi = state.weather.airQuality?.current?.us_aqi; const primary = actions[0]; const sevClass = primary?.severity === "urgent" ? "urgent" : primary?.severity === "high" ? "high" : primary?.severity === "medium" ? "medium" : "low"; const chips = ps.map(p => { const m = this.personaMeta[p] || this.personaMeta.general; return `<button type="button" class="sih-persona-chip" data-sih-persona="${this.esc(p)}" style="--persona-color:${m.color}">${m.icon} ${this.esc(m.name)}</button>`; }).join(""); const actionHtml = actions.map((a, i) => `<article class="sih-action-card ${a.severity}" style="--persona-color:${a.meta.color}"><div class="sih-action-top"><span class="sih-action-icon">${a.meta.icon}</span><span class="sih-severity ${a.severity}">${a.severity.toUpperCase()}</span></div><h3>${this.esc(a.title)}</h3><p>${this.esc(a.text)}</p><div class="sih-reason"><b>${this.L("why")}:</b> ${this.esc(a.reason)}</div></article>`).join(""); host.innerHTML = `<div class="sih-cockpit-head"><div><div class="sih-badge"><span class="sih-live-dot"></span>${this.L("badge")}</div><h2>${this.L("title")}</h2><p>${this.L("sub")}</p></div><div class="sih-confidence" aria-label="${this.L("data")} ${conf}%"><span>${this.L("data")}</span><strong>${conf}%</strong><small>${conf >= 85 ? this.L("high") : conf >= 70 ? this.L("medium") : this.L("low")}</small></div></div><div class="sih-context-row"><span>📍 ${this.esc(loc)}</span><span>🧠 ${this.L("live")}</span><span>🎯 ${this.L("based")}</span></div><div class="sih-priority ${sevClass}"><div class="sih-priority-icon">${primary?.meta.icon || "🌤️"}</div><div class="sih-priority-main"><span class="sih-kicker">${this.L("urgent")}</span><h3>${this.esc(primary?.title || this.L("safe"))}</h3><p>${this.esc(primary?.text || this.L("safe"))}</p></div><button type="button" class="sih-refresh" id="sihRefresh">↻ ${this.L("refresh")}</button></div><div class="sih-section-title"><div><span>✨</span><h3>${this.L("forYou")}</h3></div><div class="sih-personas">${chips}</div></div><div class="sih-action-grid">${actionHtml}</div>`; host.querySelector("#sihRefresh")?.addEventListener("click", () => { this.render(); if (typeof renderAIDashboard === "function") renderAIDashboard(); }); host.querySelectorAll("[data-sih-persona]").forEach(btn => btn.addEventListener("click", () => this.focusPersona(btn.dataset.sihPersona))); },
    focusPersona(p) { const idx = (state.user.personas || []).indexOf(p); if (idx < 0) return; const cards = document.querySelectorAll("#smartCards .smart-card"); const meta = this.personaMeta[p]; const match = [...cards].find(c => c.textContent.includes(meta.name)); if (match) { match.scrollIntoView({ behavior: "smooth", block: "center" }); match.classList.add("sih-focus-card"); setTimeout(() => match.classList.remove("sih-focus-card"), 1600); } },
    patch() { if (this._patched) return; this._patched = true; const originalFetch = window.fetchWeatherData; if (typeof originalFetch === "function") { window.fetchWeatherData = async function () { const result = await originalFetch.apply(this, arguments); try { const loc = state.user.location; if (loc?.lat != null && loc?.lon != null) { const q = new URLSearchParams({ latitude: loc.lat, longitude: loc.lon, current: "us_aqi,european_aqi,pm2_5,pm10,ozone", timezone: "auto" }); const r = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?${q}`); if (r.ok) { state.weather.airQuality = await r.json(); } } } catch (e) { console.warn("Air quality enhancement unavailable", e); } if (typeof renderSmartCards === "function") renderSmartCards(); if (typeof renderAIDashboard === "function") renderAIDashboard(); return result; }; }
      const original = window.renderSmartCards; if (typeof original === "function") { window.renderSmartCards = function () { original.apply(this, arguments); setTimeout(() => SIH.mount(), 0); }; }
      const originalWeather = window.renderWeather; if (typeof originalWeather === "function") { window.renderWeather = function () { originalWeather.apply(this, arguments); setTimeout(() => SIH.render(), 0); }; }
      const originalAI = window.renderAIDashboard; if (typeof originalAI === "function") { window.renderAIDashboard = function () { originalAI.apply(this, arguments); setTimeout(() => SIH.render(), 0); }; }
      setTimeout(() => SIH.mount(), 250);
    }
  };
  window.SIH26076 = SIH;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => SIH.patch());
  else SIH.patch();
})();
