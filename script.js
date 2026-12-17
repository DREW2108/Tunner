/* =====================================================
   TUNNER — MOBILE LIQUID GLASS INSTRUMENT TUNER
===================================================== */

const instruments = {
    guitar: {
        name: "Guitarra",
        icon: "guitar",
        meta: "6 cuerdas · EADGBE",
        strings: [
            { name: "E", note: "E2", frequency: 82.41, label: "6ª" },
            { name: "A", note: "A2", frequency: 110.00, label: "5ª" },
            { name: "D", note: "D3", frequency: 146.83, label: "4ª" },
            { name: "G", note: "G3", frequency: 196.00, label: "3ª" },
            { name: "B", note: "B3", frequency: 246.94, label: "2ª" },
            { name: "E", note: "E4", frequency: 329.63, label: "1ª" }
        ]
    },
    bass: {
        name: "Bajo",
        icon: "bass",
        meta: "4 cuerdas · EADG",
        strings: [
            { name: "E", note: "E1", frequency: 41.20, label: "4ª" },
            { name: "A", note: "A1", frequency: 55.00, label: "3ª" },
            { name: "D", note: "D2", frequency: 73.42, label: "2ª" },
            { name: "G", note: "G2", frequency: 98.00, label: "1ª" }
        ]
    },
    ukulele: {
        name: "Ukelele",
        icon: "ukulele",
        meta: "4 cuerdas · GCEA",
        strings: [
            { name: "G", note: "G4", frequency: 392.00, label: "4ª" },
            { name: "C", note: "C4", frequency: 261.63, label: "3ª" },
            { name: "E", note: "E4", frequency: 329.63, label: "2ª" },
            { name: "A", note: "A4", frequency: 440.00, label: "1ª" }
        ]
    },
    banjo: {
        name: "Banjo",
        icon: "banjo",
        meta: "5 cuerdas · Open G",
        strings: [
            { name: "G", note: "G4", frequency: 392.00, label: "5ª" },
            { name: "D", note: "D3", frequency: 146.83, label: "4ª" },
            { name: "G", note: "G3", frequency: 196.00, label: "3ª" },
            { name: "B", note: "B3", frequency: 246.94, label: "2ª" },
            { name: "D", note: "D4", frequency: 293.66, label: "1ª" }
        ]
    },
    violin: {
        name: "Violín",
        icon: "violin",
        meta: "4 cuerdas · GDAE",
        strings: [
            { name: "G", note: "G3", frequency: 196.00, label: "4ª" },
            { name: "D", note: "D4", frequency: 293.66, label: "3ª" },
            { name: "A", note: "A4", frequency: 440.00, label: "2ª" },
            { name: "E", note: "E5", frequency: 659.25, label: "1ª" }
        ]
    },
    viola: {
        name: "Viola",
        icon: "viola",
        meta: "4 cuerdas · CGDA",
        strings: [
            { name: "C", note: "C3", frequency: 130.81, label: "4ª" },
            { name: "G", note: "G3", frequency: 196.00, label: "3ª" },
            { name: "D", note: "D4", frequency: 293.66, label: "2ª" },
            { name: "A", note: "A4", frequency: 440.00, label: "1ª" }
        ]
    },
    cello: {
        name: "Violonchelo",
        icon: "cello",
        meta: "4 cuerdas · CGDA",
        strings: [
            { name: "C", note: "C2", frequency: 65.41, label: "4ª" },
            { name: "G", note: "G2", frequency: 98.00, label: "3ª" },
            { name: "D", note: "D3", frequency: 146.83, label: "2ª" },
            { name: "A", note: "A3", frequency: 220.00, label: "1ª" }
        ]
    },
    contrabass: {
        name: "Contrabajo",
        icon: "contrabass",
        meta: "4 cuerdas · EADG",
        strings: [
            { name: "E", note: "E1", frequency: 41.20, label: "4ª" },
            { name: "A", note: "A1", frequency: 55.00, label: "3ª" },
            { name: "D", note: "D2", frequency: 73.42, label: "2ª" },
            { name: "G", note: "G2", frequency: 98.00, label: "1ª" }
        ]
    }
};

const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

/* =====================================================
   APP STATE
===================================================== */

const state = {
    instrument: localStorage.getItem("tunner_instrument") || "guitar",
    selectedStringIndex: 0,
    theme: localStorage.getItem("tunner_theme") || "dark",
    accent: localStorage.getItem("tunner_accent") || "#38bdf8",
    a4: Number(localStorage.getItem("tunner_a4")) || 440,
    tolerance: Number(localStorage.getItem("tunner_tolerance")) || 5,
    isListening: false
};

let audioContext = null;
let analyser = null;
let microphoneStream = null;
let rafId = null;
let timeDomainBuffer = null;

/* =====================================================
   DOM REFERENCES
===================================================== */

const pages = document.querySelectorAll(".page");
const navItems = document.querySelectorAll(".bottom-nav-item");
const navIndicator = document.getElementById("navIndicator");

const headerDot = document.getElementById("headerDot");
const headerInstrumentName = document.getElementById("headerInstrumentName");
const quickThemeBtn = document.getElementById("quickThemeBtn");

const statusBadge = document.getElementById("statusBadge");
const centsDisplay = document.getElementById("centsDisplay");
const noteLetter = document.getElementById("noteLetter");
const noteOctave = document.getElementById("noteOctave");
const freqDisplay = document.getElementById("freqDisplay");
const meterNeedle = document.getElementById("meterNeedle");
const tuningAdvice = document.getElementById("tuningAdvice");
const stringsStrip = document.getElementById("stringsStrip");

const micBtn = document.getElementById("micBtn");
const micIcon = document.getElementById("micIcon");
const micLabel = document.getElementById("micLabel");

const instrumentGrid = document.getElementById("instrumentGrid");

const themeToggleGroup = document.getElementById("themeToggleGroup");
const colorSwatches = document.getElementById("colorSwatches");
const a4Display = document.getElementById("a4Display");
const a4ValueLabel = document.getElementById("a4ValueLabel");
const a4Minus = document.getElementById("a4Minus");
const a4Plus = document.getElementById("a4Plus");
const toleranceGroup = document.getElementById("toleranceGroup");

/* =====================================================
   NAVIGATION (BOTTOM LIQUID DOCK)
===================================================== */

function navigateTo(pageName) {
    pages.forEach((p) => p.classList.toggle("active", p.id === pageName));

    let activeIndex = 0;
    navItems.forEach((btn, idx) => {
        const isActive = btn.dataset.page === pageName;
        btn.classList.toggle("active", isActive);
        if (isActive) activeIndex = idx;
    });

    if (navIndicator) {
        navIndicator.style.transform = `translateX(${activeIndex * 100}%)`;
    }
}

navItems.forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(btn.dataset.page));
});

/* =====================================================
   THEME & ACCENT COLOR
===================================================== */

function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `${r}, ${g}, ${b}`;
}

function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("tunner_theme", theme);

    const metaTheme = document.getElementById("meta-theme-color");
    if (metaTheme) {
        metaTheme.setAttribute("content", theme === "dark" ? "#06080d" : "#eef2f9");
    }

    if (themeToggleGroup) {
        themeToggleGroup.querySelectorAll(".seg-btn").forEach((b) => {
            b.classList.toggle("active", b.dataset.themeVal === theme);
        });
    }
}

function applyAccent(hex) {
    state.accent = hex;
    document.documentElement.style.setProperty("--accent", hex);
    document.documentElement.style.setProperty("--accent-rgb", hexToRgb(hex));
    localStorage.setItem("tunner_accent", hex);

    if (colorSwatches) {
        colorSwatches.querySelectorAll(".swatch").forEach((s) => {
            s.classList.toggle("active", s.dataset.color.toLowerCase() === hex.toLowerCase());
        });
    }
}

quickThemeBtn.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
});

themeToggleGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    applyTheme(btn.dataset.themeVal);
});

colorSwatches.addEventListener("click", (e) => {
    const swatch = e.target.closest(".swatch");
    if (!swatch) return;
    applyAccent(swatch.dataset.color);
});

/* =====================================================
   A4 & TOLERANCE SETTINGS
===================================================== */

function updateA4UI() {
    a4Display.textContent = state.a4;
    a4ValueLabel.textContent = state.a4 === 440 ? "440 Hz (Estándar)" : `${state.a4} Hz`;
    localStorage.setItem("tunner_a4", String(state.a4));
}

a4Minus.addEventListener("click", () => {
    if (state.a4 > 430) {
        state.a4 -= 1;
        updateA4UI();
    }
});

a4Plus.addEventListener("click", () => {
    if (state.a4 < 450) {
        state.a4 += 1;
        updateA4UI();
    }
});

toleranceGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.tolerance = Number(btn.dataset.tol);
    localStorage.setItem("tunner_tolerance", String(state.tolerance));
    toleranceGroup.querySelectorAll(".seg-btn").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.tol) === state.tolerance);
    });
});

/* =====================================================
   INSTRUMENTS & STRINGS
===================================================== */

function renderInstrumentGrid() {
    instrumentGrid.innerHTML = "";
    Object.entries(instruments).forEach(([key, inst]) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = `inst-card ${key === state.instrument ? "active" : ""}`;
        card.innerHTML = `
            <span class="inst-icon">${tunnerIcon(inst.icon)}</span>
            <span class="inst-name">${inst.name}</span>
            <span class="inst-meta">${inst.meta}</span>
        `;
        card.addEventListener("click", () => {
            selectInstrument(key);
            navigateTo("tuner");
        });
        instrumentGrid.appendChild(card);
    });
}

function selectInstrument(key) {
    if (!instruments[key]) return;
    state.instrument = key;
    state.selectedStringIndex = 0;
    localStorage.setItem("tunner_instrument", key);
    headerInstrumentName.textContent = instruments[key].name;
    const headerInstIcon = document.getElementById("headerInstIcon");
    if (headerInstIcon) headerInstIcon.innerHTML = tunnerIcon(instruments[key].icon);
    renderInstrumentGrid();
    renderStrings();
}

function renderStrings() {
    const inst = instruments[state.instrument];
    stringsStrip.innerHTML = "";
    inst.strings.forEach((str, idx) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `string-chip ${idx === state.selectedStringIndex ? "active" : ""}`;
        chip.dataset.index = String(idx);
        chip.innerHTML = `
            <span class="string-chip-note">${str.note}</span>
            <span class="string-chip-sub">${str.label}</span>
        `;
        chip.addEventListener("click", () => {
            state.selectedStringIndex = idx;
            document.querySelectorAll(".string-chip").forEach((c, i) => {
                c.classList.toggle("active", i === idx);
            });
        });
        stringsStrip.appendChild(chip);
    });
}

/* =====================================================
   MICROPHONE & PITCH DETECTION
===================================================== */

async function startTuner() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        tuningAdvice.textContent = window.isSecureContext
            ? "Este navegador no permite acceder al micrófono. Actualiza Android System WebView o Chrome."
            : "El micrófono requiere conexión segura. Instala y abre la aplicación Android, no el archivo web.";
        return;
    }

    try {
        microphoneStream = await navigator.mediaDevices.getUserMedia({
            audio: {
                echoCancellation: false,
                noiseSuppression: false,
                autoGainControl: false
            }
        });

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioContext = new AudioCtx();
        await audioContext.resume();

        analyser = audioContext.createAnalyser();
        analyser.fftSize = 4096;
        timeDomainBuffer = new Float32Array(analyser.fftSize);

        const source = audioContext.createMediaStreamSource(microphoneStream);
        source.connect(analyser);

        state.isListening = true;
        micBtn.classList.add("listening");
        micIcon.innerHTML = tunnerIcon("stop");
        micLabel.textContent = "Detener Micrófono";
        headerDot.classList.add("listening");
        statusBadge.textContent = "Escuchando...";
        tuningAdvice.textContent = "Toca una cuerda cerca del micrófono";

        detectPitch();
    } catch (err) {
        console.error("No se pudo iniciar el micrófono:", err);

        if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
            tuningAdvice.textContent = "Android bloqueó el micrófono. En Ajustes > Apps > Tunner > Permisos, permite el micrófono y vuelve a intentar.";
        } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
            tuningAdvice.textContent = "No se encontró un micrófono disponible en este dispositivo.";
        } else if (err.name === "NotReadableError" || err.name === "TrackStartError") {
            tuningAdvice.textContent = "No se pudo abrir el micrófono. Cierra otras apps que lo estén usando e inténtalo de nuevo.";
        } else if (err.name === "SecurityError" || !window.isSecureContext) {
            tuningAdvice.textContent = "El micrófono requiere HTTPS. Abre la app Android instalada y actualizada.";
        } else {
            tuningAdvice.textContent = `No se pudo activar el micrófono (${err.name || "error"}). Revisa los permisos de Tunner en Ajustes de Android.`;
        }
    }
}

function stopTuner() {
    state.isListening = false;
    if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
    }
    if (microphoneStream) {
        microphoneStream.getTracks().forEach((t) => t.stop());
        microphoneStream = null;
    }
    if (audioContext) {
        audioContext.close();
        audioContext = null;
    }

    micBtn.classList.remove("listening");
    micIcon.innerHTML = tunnerIcon("mic");
    micLabel.textContent = "Activar Micrófono";
    headerDot.classList.remove("listening");
    resetTunerDisplay();
}

micBtn.addEventListener("click", () => {
    if (state.isListening) {
        stopTuner();
    } else {
        startTuner();
    }
});

function detectPitch() {
    if (!state.isListening || !analyser) return;

    analyser.getFloatTimeDomainData(timeDomainBuffer);
    const freq = autoCorrelate(timeDomainBuffer, audioContext.sampleRate);

    if (freq > 30 && freq < 1400) {
        updateTuner(freq);
    }

    rafId = requestAnimationFrame(detectPitch);
}

function autoCorrelate(buffer, sampleRate) {
    const SIZE = buffer.length;
    let rms = 0;
    for (let i = 0; i < SIZE; i++) {
        const val = buffer[i];
        rms += val * val;
    }
    rms = Math.sqrt(rms / SIZE);
    if (rms < 0.012) return -1;

    let r1 = 0;
    let r2 = SIZE - 1;
    const thres = 0.2;

    for (let i = 0; i < SIZE / 2; i++) {
        if (Math.abs(buffer[i]) < thres) { r1 = i; break; }
    }
    for (let i = 1; i < SIZE / 2; i++) {
        if (Math.abs(buffer[SIZE - i]) < thres) { r2 = SIZE - i; break; }
    }

    const sliced = buffer.slice(r1, r2);
    const len = sliced.length;
    if (len < 32) return -1;

    const c = new Float32Array(len);
    for (let i = 0; i < len; i++) {
        for (let j = 0; j < len - i; j++) {
            c[i] += sliced[j] * sliced[j + i];
        }
    }

    let d = 0;
    while (d < len - 1 && c[d] > c[d + 1]) d++;

    let maxval = -1;
    let maxpos = -1;
    for (let i = d; i < len; i++) {
        if (c[i] > maxval) {
            maxval = c[i];
            maxpos = i;
        }
    }

    if (maxpos <= 0 || maxpos >= len - 1) return -1;

    const x1 = c[maxpos - 1];
    const x2 = c[maxpos];
    const x3 = c[maxpos + 1];
    const a = (x1 + x3 - 2 * x2) / 2;
    const b = (x3 - x1) / 2;
    const T0 = a ? maxpos - b / (2 * a) : maxpos;

    return sampleRate / T0;
}

/* =====================================================
   TUNER UI UPDATE & GREEN SCREEN GLOW
===================================================== */

function frequencyToNote(frequency) {
    const noteNum = 12 * (Math.log(frequency / state.a4) / Math.log(2));
    const rounded = Math.round(noteNum) + 69;
    const noteName = NOTE_NAMES[((rounded % 12) + 12) % 12];
    const octave = Math.floor(rounded / 12) - 1;
    const targetFreq = state.a4 * Math.pow(2, (rounded - 69) / 12);
    const cents = Math.round(1200 * Math.log2(frequency / targetFreq));
    return { noteName, octave, cents, fullNote: `${noteName}${octave}` };
}

function updateTuner(frequency) {
    const { noteName, octave, cents, fullNote } = frequencyToNote(frequency);
    const clampedCents = Math.max(-50, Math.min(50, cents));
    const needlePercent = 50 + clampedCents;

    noteLetter.textContent = noteName;
    noteOctave.textContent = octave;
    freqDisplay.textContent = `${frequency.toFixed(1)} Hz`;
    centsDisplay.textContent = `${cents > 0 ? "+" : ""}${cents} cents`;
    meterNeedle.style.left = `${needlePercent}%`;

    const isInTune = Math.abs(cents) <= state.tolerance;
    document.body.classList.toggle("in-tune", isInTune);

    if (isInTune) {
        statusBadge.textContent = "¡Afinado!";
        tuningAdvice.textContent = `Nota ${fullNote} perfectamente afinada`;
    } else if (cents < 0) {
        statusBadge.textContent = "Bajo (♭)";
        tuningAdvice.textContent = "Tensa un poco la cuerda ↑";
    } else {
        statusBadge.textContent = "Alto (♯)";
        tuningAdvice.textContent = "Afloja un poco la cuerda ↓";
    }

    // Highlight matching string chip if it matches detected note
    const inst = instruments[state.instrument];
    document.querySelectorAll(".string-chip").forEach((chip, idx) => {
        const str = inst.strings[idx];
        const matches = str && str.note === fullNote;
        chip.classList.toggle("tuned", matches && isInTune);
    });
}

function resetTunerDisplay() {
    document.body.classList.remove("in-tune");
    noteLetter.textContent = "--";
    noteOctave.textContent = "";
    freqDisplay.textContent = "0.0 Hz";
    centsDisplay.textContent = "0 cents";
    meterNeedle.style.left = "50%";
    statusBadge.textContent = "Toca una cuerda";
    tuningAdvice.textContent = "Activa el micrófono para comenzar";
    document.querySelectorAll(".string-chip").forEach((c) => c.classList.remove("tuned"));
}

/* =====================================================
   INITIALIZE
===================================================== */

function mountIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
        el.innerHTML = tunnerIcon(el.dataset.icon);
    });
}

function registerOffline() {
    if (!("serviceWorker" in navigator)) return;
    if (location.protocol === "file:") return;
    navigator.serviceWorker.register("./sw.js").catch(() => {});
}

function init() {
    mountIcons();
    applyTheme(state.theme);
    applyAccent(state.accent);
    updateA4UI();
    registerOffline();

    toleranceGroup.querySelectorAll(".seg-btn").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.tol) === state.tolerance);
    });

    selectInstrument(state.instrument);
    navigateTo("tuner");
}

document.addEventListener("DOMContentLoaded", init);
