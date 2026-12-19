const RUNES = [
  { name: "Fehu", glyph: "ᚠ", meaning: "Riqueza, abundancia, éxito material, energía en movimiento y nuevos comienzos.", meaningInv: "Retraso financiero, pérdida de bienes, avaricia o mala gestión de recursos." },
  { name: "Uruz", glyph: "ᚢ", meaning: "Fuerza física, vitalidad, salud robusta, coraje y energía primal.", meaningInv: "Debilidad, falta de dirección, salud disminuida o energía mal canalizada." },
  { name: "Thurisaz", glyph: "ᚦ", meaning: "Protección, defensa, fuerzas en bruto, ruptura de obstáculos y purificación.", meaningInv: "Vulnerabilidad, decisiones tomadas por impulso, peligro o bloqueos internos." },
  { name: "Ansuz", glyph: "ᚨ", meaning: "Sabiduría, comunicación, inspiración divina, verdad y guía ancestral.", meaningInv: "Malentendidos, engaños, falta de comunicación o consejos desacertados." },
  { name: "Raidho", glyph: "ᚱ", meaning: "Viaje, movimiento, evolución personal, el camino correcto y destino.", meaningInv: "Retrasos en viajes, estancamiento, interrupciones o rumbo equivocado." },
  { name: "Kenaz", glyph: "ᚲ", meaning: "Luz interior, antorcha, creatividad, claridad mental y transformación.", meaningInv: "Pérdida de inspiración, oscuridad, creatividad bloqueada o ilusión." },
  { name: "Gebo", glyph: "ᚷ", meaning: "Regalo, alianza, generosidad, reciprocidad y uniones kármicas o afectivas.", meaningInv: "Desequilibrio en relaciones, egoísmo, ruptura de acuerdos o deudas kármicas." },
  { name: "Wunjo", glyph: "ᚹ", meaning: "Alegría, felicidad, armonía, bienestar y satisfacción por el deber cumplido.", meaningInv: "Tristeza, desarmonía, alienación o expectativas no cumplidas." },
  { name: "Hagalaz", glyph: "ᚺ", meaning: "Granizo, disrupción necesaria, fuerzas fuera de nuestro control y transformación radical.", meaningInv: "Crisis prolongada, catástrofe evitable por terquedad o sufrimiento estéril." },
  { name: "Nauthiz", glyph: "ᚾ", meaning: "Necesidad, restricción, paciencia, resistencia ante la escasez y gran aprendizaje.", meaningInv: "Opresión extrema, frustración severa, limitaciones agobiantes o urgencia mal gestionada." },
  { name: "Isa", glyph: "ᛁ", meaning: "Hielo, pausa, estancamiento temporal, introspección y autocontrol.", meaningInv: "Frialdad, egoísmo paralizante, engaño oculto bajo la superficie o inercia tóxica." },
  { name: "Jera", glyph: "ᛃ", meaning: "Cosecha, ciclo natural, recompensa al esfuerzo paciente y el tiempo correcto.", meaningInv: "Malos resultados por impaciencia, ciclos repetitivos negativos o esfuerzo no recompensado." },
  { name: "Eihwaz", glyph: "ᛇ", meaning: "Tejo, resistencia, resiliencia, transformación profunda y conexión espiritual.", meaningInv: "Miedo al cambio, debilidad interior, confusión existencial o resistencia inútil." },
  { name: "Perthro", glyph: "ᛈ", meaning: "Misterio, lo oculto, el destino, azar, revelación y potencial por descubrir.", meaningInv: "Secretos revelados a la fuerza, desilusión, adicciones o estancamiento por azar." },
  { name: "Algiz", glyph: "ᛉ", meaning: "Protección divina, escudo, refugio seguro y conexión con los planos superiores.", meaningInv: "Vulnerabilidad ante influencias externas, engaño protector o falta de instinto." },
  { name: "Sowilo", glyph: "ᛊ", meaning: "Sol, energía vital, éxito rotundo, claridad, salud y triunfo sobre la oscuridad.", meaningInv: "Falso éxito, desgaste de energía, orgullo excesivo o ceguera ante la realidad." },
  { name: "Tiwaz", glyph: "ᛏ", meaning: "Justicia, honor, liderazgo, sacrificio noble y victoria merecida.", meaningInv: "Injusticia, falta de motivación, conflictos de autoridad o sacrificio inútil." },
  { name: "Berkano", glyph: "ᛒ", meaning: "Abedul, fertilidad, nacimiento, crecimiento, sanación y nuevos proyectos.", meaningInv: "Retraso en proyectos, problemas familiares, estéril crecimiento o bloqueos de salud." },
  { name: "Ehwaz", glyph: "ᛖ", meaning: "Caballo, cooperación, confianza mutua, trabajo en equipo y progreso fluido.", meaningInv: "Desconfianza, fricción en equipos, viajes cancelados o progreso bloqueado." },
  { name: "Mannaz", glyph: "ᛗ", meaning: "Humanidad, el ser, la comunidad, la mente consciente y la cooperación social.", meaningInv: "Aislamiento, egoísmo social, malentendidos colectivos o prejuicios." },
  { name: "Laguz", glyph: "ᛚ", meaning: "Agua, intuición, el inconsciente, emociones profundas y flujo natural.", meaningInv: "Miedos irracionales, desborde emocional, confusión mental o decisiones intuitivas erradas." },
  { name: "Ingwaz", glyph: "ᛜ", meaning: "Fertilidad masculina, gestación, descanso antes del crecimiento y nuevos comienzos.", meaningInv: "Impotencia creativa, proyectos inconclusos, falsa culminación o retrasos." },
  { name: "Dagaz", glyph: "ᛞ", meaning: "Día, amanecer, despertar espiritual, claridad total y gran avance.", meaningInv: "Miedo a la luz o al cambio de perspectiva, amanecer postergado." },
  { name: "Othala", glyph: "ᛟ", meaning: "Herencia, hogar, raíces familiares, tradiciones y legado ancestral.", meaningInv: "Conflictos familiares, pérdida de bienes heredados, rechazo a las raíces o aislamiento." }
];

const runeBag = document.querySelector("#rune-bag");
const resetButton = document.querySelector("#reset-button");
const board = document.querySelector("#rune-board");
const status = document.querySelector("#status");
const remaining = document.querySelector("#remaining");
const limitSelect = document.querySelector("#rune-limit-select");
const interpretButton = document.querySelector("#interpret-button");
const interpretationContainer = document.querySelector("#interpretation-container");

let availableRunes = [...RUNES];
let drawnRunesList = [];

function getMaxLimit() {
  return parseInt(limitSelect.value, 10);
}

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function updateRemaining() {
  remaining.textContent = `${availableRunes.length} disponibles`;
  const maxLimit = getMaxLimit();
  if (availableRunes.length === 0 || drawnRunesList.length >= maxLimit) {
    runeBag.style.opacity = "0.5";
    runeBag.style.cursor = "not-allowed";
  } else {
    runeBag.style.opacity = "1";
    runeBag.style.cursor = "grab";
  }
}

// Si cambia el selector de cantidad, reiniciamos la bolsa
limitSelect.addEventListener("change", () => {
  resetBag();
});

// Configurar Arrastre desde la bolsa (Escritorio)
runeBag.setAttribute("draggable", "true");

runeBag.addEventListener("dragstart", (e) => {
  const maxLimit = getMaxLimit();
  if (availableRunes.length === 0 || drawnRunesList.length >= maxLimit) {
    e.preventDefault();
    return;
  }
  runeBag.classList.add("dragging-bag");
});

runeBag.addEventListener("dragend", () => {
  runeBag.classList.remove("dragging-bag");
});

// Eventos sobre el tablero (Zona de soltado)
board.addEventListener("dragover", (e) => {
  e.preventDefault();
  board.classList.add("drag-over");
});

board.addEventListener("dragleave", () => {
  board.classList.remove("drag-over");
});

board.addEventListener("drop", (e) => {
  e.preventDefault();
  board.classList.remove("drag-over");
  intentarExtraerRuna();
});

// Clic / Toque en bolsa (Celulares)
runeBag.addEventListener("click", () => {
  intentarExtraerRuna();
});

function intentarExtraerRuna() {
  const maxLimit = getMaxLimit();
  if (drawnRunesList.length >= maxLimit) {
    status.textContent = `Has completado tu tirada de ${maxLimit} runas. Reinicia o cambia el tipo de tirada.`;
    return;
  }

  if (availableRunes.length === 0) {
    status.textContent = "No quedan más runas en la bolsa. Reinicia el conjunto.";
    return;
  }

  drawSingleRune();
}

function drawSingleRune() {
  const maxLimit = getMaxLimit();
  if (drawnRunesList.length >= maxLimit) return;

  const shuffled = shuffle(availableRunes);
  const rune = shuffled[0];

  availableRunes = availableRunes.filter(r => r.name !== rune.name);

  const isInverted = Math.random() < 0.5;

  const runeData = {
    ...rune,
    inverted: isInverted
  };

  drawnRunesList.push(runeData);
  renderBoard();

  if (drawnRunesList.length === maxLimit) {
    status.textContent = `¡Tirada de ${maxLimit} runas completada! Haz clic en "Revelar Interpretación".`;
  } else {
    status.textContent = `Has extraído la runa ${drawnRunesList.length} de ${maxLimit}. (${availableRunes.length} restantes)`;
  }
  
  updateRemaining();
}

function renderBoard() {
  interpretationContainer.innerHTML = ""; // Limpiar interpretación si se modifica la tirada

  if (drawnRunesList.length === 0) {
    board.innerHTML = `
      <div class="empty-state">
        <span class="empty-symbol">ᚱ</span>
        <p>Tus runas aparecerán aquí.</p>
        <small>Arrastra o toca la bolsa para extraer las runas.</small>
      </div>
    `;
    return;
  }

  board.innerHTML = "";

  drawnRunesList.forEach((rune, index) => {
    const slot = document.createElement("div");
    slot.className = "rune-slot";

    const card = document.createElement("button");
    card.type = "button";
    card.className = `rune-card ${rune.inverted ? "is-inverted" : ""}`;
    card.setAttribute("aria-label", `Voltear runa ${index + 1}: ${rune.name}`);
    card.setAttribute("aria-pressed", "false");

    const inner = document.createElement("span");
    inner.className = "card-inner";

    const back = document.createElement("span");
    back.className = "card-face card-back";
    back.setAttribute("aria-hidden", "true");
    back.textContent = "ᚱ";

    const front = document.createElement("span");
    front.className = "card-face card-front";

    const glyph = document.createElement("span");
    glyph.className = "rune-glyph";
    glyph.textContent = rune.glyph;

    const name = document.createElement("span");
    name.className = "card-name";
    name.textContent = rune.inverted ? `${rune.name} (Inv.)` : rune.name;

    front.append(glyph, name);
    inner.append(back, front);
    card.append(inner);

    const position = document.createElement("div");
    position.className = "position";
    position.textContent = `Posición ${index + 1}`;

    const hint = document.createElement("div");
    hint.className = "flip-hint";
    hint.textContent = "Clic para voltear";

    const tooltip = document.createElement("div");
    tooltip.className = "rune-tooltip";
    
    const tooltipTitle = document.createElement("span");
    tooltipTitle.className = "rune-tooltip-title";
    tooltipTitle.textContent = rune.inverted ? `${rune.name.toUpperCase()} (INVERTIDA)` : rune.name.toUpperCase();
    
    const tooltipDesc = document.createElement("p");
    tooltipDesc.className = "rune-tooltip-desc";
    tooltipDesc.textContent = rune.inverted ? rune.meaningInv : rune.meaning;
    
    tooltip.append(tooltipTitle, tooltipDesc);

    let hoverTimer = null;

    slot.addEventListener("mouseenter", () => {
      hoverTimer = setTimeout(() => {
        tooltip.classList.add("is-visible");
      }, 2000);
    });

    slot.addEventListener("mouseleave", () => {
      clearTimeout(hoverTimer);
      tooltip.classList.remove("is-visible");
    });

    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
      hint.textContent = flipped ? "Clic para ocultar" : "Clic para voltear";
    });

    slot.append(card, position, hint, tooltip);
    board.append(slot);
  });
}

// Estado de la lectura animada / narración del vidente
let readingState = {
  isPlaying: false,
  isPaused: false,
  currentIndex: -1,
  timerId: null,
  usingSpeech: false,
  speechSessionId: 0
};

function stopOracleReading(resetHighlight = true) {
  readingState.speechSessionId += 1;
  readingState.isPlaying = false;
  readingState.isPaused = false;
  readingState.usingSpeech = false;

  if (readingState.timerId !== null) {
    clearTimeout(readingState.timerId);
    readingState.timerId = null;
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  const seerStage = interpretationContainer.querySelector(".oracle-seer-stage");
  const playBtn = interpretationContainer.querySelector("#oracle-play-btn");
  const statusEl = interpretationContainer.querySelector("#oracle-reading-status");

  if (seerStage) {
    seerStage.classList.remove("is-speaking");
  }
  if (playBtn) {
    playBtn.setAttribute("aria-pressed", "false");
    playBtn.textContent = "▶ Escuchar lectura";
  }
  if (resetHighlight) {
    readingState.currentIndex = -1;
    interpretationContainer.querySelectorAll(".oracle-rune-card").forEach((card) => {
      card.classList.remove("is-active");
      card.removeAttribute("aria-current");
    });
    if (statusEl) {
      statusEl.textContent = "Pulsa «Escuchar lectura» para oír al vidente recorrer tu tirada.";
    }
  }
}

function setActiveReadingCard(index) {
  const cards = interpretationContainer.querySelectorAll(".oracle-rune-card");
  cards.forEach((card, idx) => {
    const isActive = idx === index;
    card.classList.toggle("is-active", isActive);
    if (isActive) {
      card.setAttribute("aria-current", "step");
      card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
      card.removeAttribute("aria-current");
    }
  });
}

function getCeremonialIntro(count) {
  if (count === 1) {
    return "«Acércate al fuego… una sola runa basta para iluminar la pregunta que arde en tu pecho.»";
  }
  if (count === 3) {
    return "«Las tres Nornas murmuran entre las brasas. Escucha el eco del pasado, el presente y lo que aguarda.»";
  }
  if (count === 5) {
    return "«Los cuatro vientos y el centro del destino se cruzan sobre la piedra. Atiende a cada señal.»";
  }
  return "«Los nueve mundos del Yggdrasil se abren ante ti. Respira hondo mientras revelo cada sendero.»";
}

function buildVikingSeerSVG() {
  return `
    <div class="viking-avatar" aria-hidden="true">
      <svg viewBox="0 0 180 200" class="viking-svg" focusable="false">
        <defs>
          <radialGradient id="seerGlow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stop-color="#e5cf9f" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#111310" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="cloakGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#3a332a" />
            <stop offset="100%" stop-color="#1a1612" />
          </linearGradient>
          <linearGradient id="beardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#d7d2c7" />
            <stop offset="100%" stop-color="#8b8579" />
          </linearGradient>
        </defs>

        <!-- Halo cálido de vela -->
        <circle cx="90" cy="86" r="76" fill="url(#seerGlow)" class="seer-aura" />

        <!-- Torso y capa -->
        <g class="seer-body">
          <path d="M22 198 C24 148, 52 132, 90 132 C128 132, 156 148, 158 198 Z" fill="url(#cloakGrad)" stroke="#c5a66b" stroke-opacity="0.45" stroke-width="2" />
          <!-- Piel de hombro -->
          <path d="M36 145 Q60 162 90 154 Q120 162 144 145 L138 168 Q90 182 42 168 Z" fill="#2c241e" stroke="#6f5a38" stroke-width="1.5" />
          <!-- Broche rúnico -->
          <circle cx="90" cy="154" r="7" fill="#c5a66b" />
          <circle cx="90" cy="154" r="3" fill="#2c241e" />

          <!-- Cabeza -->
          <g class="seer-head">
            <!-- Capucha trasera -->
            <path d="M44 82 C44 36, 136 36, 136 82 L142 126 C122 138, 58 138, 38 126 Z" fill="#24201b" stroke="#5b4d34" stroke-width="1.5" />
            <!-- Rostro -->
            <ellipse cx="90" cy="92" rx="34" ry="40" fill="#c99f7d" />
            <!-- Sombras de edad -->
            <path d="M68 74 Q90 68 112 74" fill="none" stroke="#9b7254" stroke-width="2" stroke-linecap="round" />
            <!-- Cejas espesas -->
            <path d="M66 80 Q76 75 84 80" fill="none" stroke="#d5cfc2" stroke-width="4" stroke-linecap="round" />
            <path d="M96 80 Q104 75 114 80" fill="none" stroke="#d5cfc2" stroke-width="4" stroke-linecap="round" />
            <!-- Ojos con parpadeo -->
            <g class="seer-eyes">
              <ellipse cx="76" cy="89" rx="4" ry="3.5" fill="#171411" />
              <circle cx="77" cy="88" r="1.2" fill="#e5cf9f" />
              <ellipse cx="104" cy="89" rx="4" ry="3.5" fill="#171411" />
              <circle cx="105" cy="88" r="1.2" fill="#e5cf9f" />
            </g>
            <!-- Nariz -->
            <path d="M90 86 L86 101 Q90 105 94 101 Z" fill="#b48968" />
            <!-- Barba y trenza -->
            <path d="M56 96 C54 128, 66 158, 90 174 C114 158, 126 128, 124 96 C116 108, 106 112, 90 112 C74 112, 64 108, 56 96 Z" fill="url(#beardGrad)" />
            <path d="M84 152 L90 176 L96 152" fill="none" stroke="#c5a66b" stroke-width="2.5" stroke-linecap="round" />
            <circle cx="90" cy="166" r="4" fill="#c5a66b" />
            <!-- Bigote -->
            <path d="M68 109 Q80 102 90 108 Q100 102 112 109 Q102 116 90 111 Q78 116 68 109 Z" fill="#e0dbd0" />
            <!-- Boca animada -->
            <g class="seer-mouth-wrap">
              <ellipse cx="90" cy="117" rx="9" ry="3.5" fill="#4f231e" class="seer-mouth" />
              <path d="M83 116 Q90 114.5 97 116" stroke="#ece6da" stroke-width="1.6" fill="none" stroke-linecap="round" class="seer-teeth" />
            </g>
            <!-- Aro / corona rúnica -->
            <path d="M56 66 Q90 54 124 66" fill="none" stroke="#c5a66b" stroke-width="4" stroke-linecap="round" />
            <text x="90" y="62" text-anchor="middle" fill="#171411" font-size="7" font-weight="bold">ᚠ</text>
          </g>
        </g>
      </svg>
    </div>
  `;
}

function advanceFallbackSequence(sessionId, startIndex) {
  if (!readingState.isPlaying || readingState.speechSessionId !== sessionId) return;

  if (startIndex >= drawnRunesList.length) {
    stopOracleReading(false);
    const statusEl = interpretationContainer.querySelector("#oracle-reading-status");
    if (statusEl) {
      statusEl.textContent = "El vidente ha concluido la lectura de tu tirada.";
    }
    return;
  }

  readingState.currentIndex = startIndex;
  setActiveReadingCard(startIndex);

  const rune = drawnRunesList[startIndex];
  const label = rune.inverted ? `${rune.name} (Invertida)` : rune.name;
  const statusEl = interpretationContainer.querySelector("#oracle-reading-status");
  if (statusEl) {
    statusEl.textContent = `Leyendo Posición ${startIndex + 1}: ${label}`;
  }

  readingState.timerId = setTimeout(() => {
    advanceFallbackSequence(sessionId, startIndex + 1);
  }, 4200);
}

function selectSeerVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const deepHints = [
    "jorge", "diego", "enrique", "miguel", "carlos", "pablo",
    "antonio", "andres", "andrés", "juan", "alvaro", "álvaro",
    "raul", "raúl", "mateo", "tomas", "tomás", "male", "hombre",
    "masculin", "elder", "old", "grave", "deep", "baritone", "low"
  ];
  const higherHints = [
    "monica", "mónica", "paulina", "helena", "lucia", "lucía",
    "sofia", "sofía", "laura", "elena", "paloma", "female", "mujer"
  ];

  let bestVoice = null;
  let bestScore = -Infinity;

  for (const voice of voices) {
    const lang = (voice.lang || "").toLowerCase();
    const name = (voice.name || "").toLowerCase();

    let score = 0;
    if (lang === "es-es") score += 40;
    else if (lang.startsWith("es-")) score += 25;
    else if (lang.startsWith("es")) score += 15;
    else score -= 50;

    for (const hint of deepHints) {
      if (name.includes(hint)) score += 12;
    }
    for (const hint of higherHints) {
      if (name.includes(hint)) score -= 10;
    }
    if (voice.localService) score += 2;

    if (score > bestScore) {
      bestScore = score;
      bestVoice = voice;
    }
  }

  return bestScore > 0 ? bestVoice : null;
}

function getSpokenSeerIntro(position, runeName, isInverted) {
  const orientationClause = isInverted ? " invertida," : "";
  const templates = [
    `En la posición ${position}, la runa ${runeName}${orientationClause} nos dice que te depara: `,
    `Mira la posición ${position}. La runa ${runeName}${orientationClause} susurra entre las brasas que te depara: `,
    `Al llegar a la posición ${position}, la antigua ${runeName}${orientationClause} te habla así: `
  ];
  return templates[(position - 1) % templates.length];
}

function speakRuneAtIndex(sessionId, index) {
  if (!readingState.isPlaying || readingState.speechSessionId !== sessionId) return;

  if (index >= drawnRunesList.length) {
    stopOracleReading(false);
    const statusEl = interpretationContainer.querySelector("#oracle-reading-status");
    if (statusEl) {
      statusEl.textContent = "El vidente ha concluido la lectura de tu tirada.";
    }
    return;
  }

  readingState.currentIndex = index;
  setActiveReadingCard(index);

  const rune = drawnRunesList[index];
  const meaningText = rune.inverted ? rune.meaningInv : rune.meaning;
  const label = rune.inverted ? `${rune.name} (Invertida)` : rune.name;

  const statusEl = interpretationContainer.querySelector("#oracle-reading-status");
  if (statusEl) {
    statusEl.textContent = `Narrando Posición ${index + 1}: ${label}`;
  }

  const intro = getSpokenSeerIntro(index + 1, rune.name, rune.inverted);
  const utterance = new SpeechSynthesisUtterance(`${intro}${meaningText}`);
  const preferredVoice = selectSeerVoice();
  if (preferredVoice) {
    utterance.voice = preferredVoice;
    utterance.lang = preferredVoice.lang || "es-ES";
  } else {
    utterance.lang = "es-ES";
  }
  utterance.rate = 0.84;
  utterance.pitch = 0.74;

  utterance.onend = () => {
    if (!readingState.isPlaying || readingState.speechSessionId !== sessionId) return;
    readingState.timerId = setTimeout(() => {
      speakRuneAtIndex(sessionId, index + 1);
    }, 350);
  };

  utterance.onerror = () => {
    if (!readingState.isPlaying || readingState.speechSessionId !== sessionId) return;
    readingState.usingSpeech = false;
    advanceFallbackSequence(sessionId, index + 1);
  };

  window.speechSynthesis.speak(utterance);
}

function toggleOracleReading() {
  const seerStage = interpretationContainer.querySelector(".oracle-seer-stage");
  const playBtn = interpretationContainer.querySelector("#oracle-play-btn");
  const statusEl = interpretationContainer.querySelector("#oracle-reading-status");
  const voiceToggle = interpretationContainer.querySelector("#oracle-voice-toggle");

  if (!seerStage || !playBtn) return;

  if (readingState.isPlaying) {
    stopOracleReading(false);
    if (statusEl) {
      statusEl.textContent = "Lectura en pausa. Pulsa «Continuar lectura» para reanudar.";
    }
    playBtn.textContent = "▶ Continuar lectura";
    return;
  }

  const nextIndex =
    readingState.currentIndex >= 0 && readingState.currentIndex < drawnRunesList.length - 1
      ? readingState.currentIndex
      : 0;

  readingState.speechSessionId += 1;
  const sessionId = readingState.speechSessionId;
  readingState.isPlaying = true;
  seerStage.classList.add("is-speaking");
  playBtn.setAttribute("aria-pressed", "true");
  playBtn.textContent = "⏸ Pausar lectura";

  const wantsVoice = Boolean(voiceToggle && voiceToggle.checked);
  const canUseSpeech = wantsVoice && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  if (canUseSpeech) {
    readingState.usingSpeech = true;
    window.speechSynthesis.cancel();
    speakRuneAtIndex(sessionId, nextIndex);
  } else {
    readingState.usingSpeech = false;
    advanceFallbackSequence(sessionId, nextIndex);
  }
}

// Generación dinámica de la interpretación para cualquier cantidad de runas (1, 3, 5, 9)
interpretButton.addEventListener("click", () => {
  const maxLimit = getMaxLimit();
  if (drawnRunesList.length < maxLimit) {
    status.textContent = `Primero debes completar las ${maxLimit} runas de tu tirada.`;
    return;
  }

  stopOracleReading(true);

  const cardsHtml = drawnRunesList
    .map((rune, index) => {
      const text = rune.inverted ? rune.meaningInv : rune.meaning;
      const name = rune.inverted ? `${rune.name} (Invertida)` : rune.name;
      const orientationBadge = rune.inverted ? "Invertida" : "Derecha";
      const orientationClass = rune.inverted ? "is-inverted" : "is-upright";

      return `
        <article class="oracle-rune-card" data-position="${index}">
          <div class="oracle-card-header">
            <span class="oracle-pos-badge">Posición ${index + 1}</span>
            <span class="oracle-orientation ${orientationClass}">${orientationBadge}</span>
          </div>
          <div class="oracle-card-glyph-wrap">
            <span class="oracle-card-glyph ${rune.inverted ? "is-inverted" : ""}" aria-hidden="true">${rune.glyph}</span>
          </div>
          <p class="oracle-card-line">
            <strong>Posición ${index + 1} (${name}):</strong> <em>${text}</em>
          </p>
        </article>
      `;
    })
    .join("");

  const speechSupported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const spreadClass = `oracle-spread-${maxLimit}`;

  interpretationContainer.innerHTML = `
    <div class="interpretation-box oracle-reading">
      <div class="oracle-header">
        <h3>📜 Lectura Global del Oráculo (${maxLimit} ${maxLimit === 1 ? "Runa" : "Runas"})</h3>
        <p class="oracle-subtitle"><em>Al entrelazar las energías de tu tirada, el oráculo revela lo siguiente:</em></p>
      </div>

      <div class="oracle-seer-stage">
        ${buildVikingSeerSVG()}
        <div class="oracle-seer-panel">
          <p class="oracle-ceremonial-intro">${getCeremonialIntro(maxLimit)}</p>
          <div class="oracle-controls">
            <button type="button" id="oracle-play-btn" class="button button-primary" aria-pressed="false">
              ▶ Escuchar lectura
            </button>
            ${
              speechSupported
                ? `<label class="oracle-voice-label">
                     <input type="checkbox" id="oracle-voice-toggle" checked />
                     <span>Voz (es-ES)</span>
                   </label>`
                : `<span class="oracle-fallback-note">Modo visual (sin audio del navegador)</span>`
            }
          </div>
          <p id="oracle-reading-status" class="oracle-reading-status" aria-live="polite">
            Pulsa «Escuchar lectura» para oír al vidente recorrer tu tirada.
          </p>
        </div>
      </div>

      <div class="oracle-cards-grid ${spreadClass}">
        ${cardsHtml}
      </div>
    </div>
  `;

  const playBtn = interpretationContainer.querySelector("#oracle-play-btn");
  if (playBtn) {
    playBtn.addEventListener("click", toggleOracleReading);
  }

  interpretationContainer.querySelectorAll(".oracle-rune-card").forEach((card, index) => {
    card.addEventListener("click", () => {
      setActiveReadingCard(index);
      readingState.currentIndex = index;
    });
  });

  status.textContent = "¡Interpretación generada con éxito!";
});

function resetBag() {
  stopOracleReading(true);
  availableRunes = [...RUNES];
  drawnRunesList = [];
  interpretationContainer.innerHTML = "";
  renderBoard();
  status.textContent = `Bolsa reiniciada. Listo para tu tirada de ${getMaxLimit()} runas.`;
  updateRemaining();
}

resetButton.addEventListener("click", resetBag);

updateRemaining();