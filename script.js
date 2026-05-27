const audio = document.getElementById("audio");
const transcriptEl = document.getElementById("transcript");
const popupEl = document.getElementById("editorialPopup");
const playButtons = Array.from(document.querySelectorAll(".play-button"));
const progressInputs = [document.getElementById("progress"), document.getElementById("mobileProgress")];
const currentTimeEls = [document.getElementById("currentTime"), document.getElementById("mobileCurrentTime")];
const durationEls = [document.getElementById("duration"), document.getElementById("mobileDuration")];
const sectionLinks = Array.from(document.querySelectorAll("[data-section-link]"));

// Ruta del audio: cambia aquí el archivo si quieres usar otra narración.
// En HTML se usa ./CRONICA GRAFICA.mp3; el navegador maneja el espacio del nombre.
const TARGET_DURATION = 246.588821;

// TRANSCRIPT SINCRONIZADO
// Timecodes tomados de transcript.json. El texto visible se corrigió manualmente.
// Para ajustar sincronía fina, modifica startTime/endTime en segundos reales del audio.
// La interacción es por frase/oración completa: no hay palabras individuales clickeables.
const transcript = [
  { section: "Inicio", text: "Eran las 2:42 de la mañana y seguíamos hablando como si el sueño ya no existiera.", startTime: 0, endTime: 4.92 },
  { section: "Inicio", text: "No había fotos, no hacían falta.", startTime: 5.92, endTime: 8.68 },
  { section: "Inicio", text: "Bastaba con imaginarla leyendo cada mensaje.", startTime: 8.68, endTime: 11.76 },
  { section: "Inicio", text: "Descubrí que existe algo peligrosamente adictivo", startTime: 11.76, endTime: 13.92 },
  { section: "Inicio", text: "en volverla loca solo con palabras.", startTime: 13.92, endTime: 17.12 },
  { section: "Conversacion", text: "Todo empezó tranquilo, como empiezan siempre estas cosas.", startTime: 17.12, endTime: 21.32 },
  { section: "Conversacion", text: "Un “te extraño”, un “ojalá estuvieras aquí”.", startTime: 21.32, endTime: 25, quote: true },
  { section: "Conversacion", text: "Un “no sabes las ganas que tengo de verte”.", startTime: 25, endTime: 29, quote: true },
  { section: "Conversacion", text: "Y de repente ya no era una conversación normal.", startTime: 29, endTime: 32 },
  { section: "Conversacion", text: "Era tensión.", startTime: 32, endTime: 34 },
  { section: "Tension", text: "Era imaginar cómo se vería leyendo mis mensajes desde su cama.", startTime: 34, endTime: 39 },
  { section: "Tension", text: "Cómo mordería su labio.", startTime: 39, endTime: 41 },
  { section: "Tension", text: "Cómo se tocaría mientras me escribía.", startTime: 41, endTime: 44 },
  { section: "Tension", text: "La pantalla iluminaba toda mi habitación", startTime: 44, endTime: 46.56 },
  { section: "Tension", text: "mientras escribía cosas que probablemente jamás me atrevería a decir en voz alta.", startTime: 46.56, endTime: 51.68 },
  { section: "Tension", text: "Y aun así quería seguir. Hay algo que nadie te explica sobre este tipo de conversaciones,", startTime: 51.68, endTime: 57.2 },
  { section: "Tension", text: "y es que no se trata solamente de calentarse. Se trata de sentir que alguien te desea", startTime: 57.2, endTime: 62.44 },
  { section: "Tension", text: "de verdad, que alguien está pensando en tu cuerpo", startTime: 62.44, endTime: 65.84 },
  { section: "Tension", text: "a las tres de la mañana igual que tú piensas en el suyo. Y eso engancha muchísimo.", startTime: 65.84, endTime: 72 },
  { section: "Intensidad", text: "La conversación empezó a subir de tono sin que ninguno lo dijera directamente.", startTime: 74, endTime: 78.8 },
  { section: "Intensidad", text: "Primero fueron indirectas, luego recuerdos, detalles, recuerdos de su boca, sus piernas,", startTime: 78.8, endTime: 89.72 },
  { section: "Intensidad", text: "la manera en la que decía mi nombre. Cada mensaje parecía querer superar al anterior.", startTime: 89.72, endTime: 94.76 },
  { section: "Intensidad", text: "“No sabes cómo me vuelvo loco cuando pienso en tu cuerpo”.", startTime: 94.76, endTime: 98.48, quote: true },
  { section: "Intensidad", text: "Y yo quería seguir provocándola, quería sentir cómo perdía el control desde el otro lado", startTime: 98.48, endTime: 103.88 },
  { section: "Intensidad", text: "de la pantalla.", startTime: 103.88, endTime: 104.88 },
  { section: "Intensidad", text: "“No sabes las ganas que tengo de tocarte ahorita”.", startTime: 104.88, endTime: 107.56, quote: true },
  { section: "Intensidad", text: "Sonreí apenas leí eso.", startTime: 107.56, endTime: 109.24 },
  { section: "Intensidad", text: "El corazón me iba demasiado rápido para alguien acostado sin hacer absolutamente nada.", startTime: 109.24, endTime: 114.96 },
  { section: "Climax", text: "“Necesito tenerte aquí conmigo”.", startTime: 114.96, endTime: 117, quote: true },
  { section: "Climax", text: "“Entonces ven. No estoy jugando”.", startTime: 117, endTime: 119.32, quote: true },
  { section: "Climax", text: "Entonces entendí algo.", startTime: 119.32, endTime: 121.32 },
  { section: "Climax", text: "Las palabras empiezan a sentirse físicas después de cierta hora.", startTime: 121.32, endTime: 125.8 },
  { section: "Climax", text: "Quiero sentirte completamente conmigo.", startTime: 125.8, endTime: 128.52, quote: true },
  { section: "Climax", text: "Ya no solo las lees. Las imaginas. Las escuchas. Las sientes.", startTime: 128.52, endTime: 134.28 },
  { section: "Climax", text: "Quiero besarte. Quiero tocarte. Quiero sentirte. Quiero lamerte.", startTime: 134.28, endTime: 139.16, quote: true },
  { section: "Climax", text: "La conversación empezó a convertirse en otra cosa: más intensa, más desesperada, más honesta.", startTime: 139.16, endTime: 146 },
  { section: "Climax", text: "“Me pones tan caliente que me dan ganas de mandar todo a la m***** y buscarte”.", startTime: 146, endTime: 150, quote: true },
  { section: "Climax", text: "Ya no era solo coquetear. Era admitir todo lo que normalmente uno se guarda.", startTime: 150, endTime: 155 },
  { section: "Climax", text: "“Necesito estar dentro de ti. Me haces perder el control”.", startTime: 155, endTime: 159, quote: true },
  { section: "Cierre", text: "Nunca había sentido algo tan absurdo y tan adictivo al mismo tiempo.", startTime: 159, endTime: 163 },
  { section: "Cierre", text: "La sensación de que alguien estuviera recorriendo tu cuerpo completo", startTime: 163, endTime: 165.6 },
  { section: "Cierre", text: "únicamente usando palabras.", startTime: 165.6, endTime: 169 },
  { section: "Cierre", text: "“Me encanta tu cara, tu pecho, tus brazos”.", startTime: 169, endTime: 173, quote: true },
  { section: "Cierre", text: "Ahí fue donde dejé de pensar demasiado, porque la conversación ya tenía su propio ritmo.", startTime: 173, endTime: 179 },
  { section: "Cierre", text: "“Quiero sentirte completamente conmigo”.", startTime: 179, endTime: 181, quote: true },
  { section: "Cierre", text: "Cada mensaje hacía que el siguiente fuera peor, más atrevido, más directo,", startTime: 181, endTime: 184.2 },
  { section: "Cierre", text: "más imposible de ignorar.", startTime: 184.2, endTime: 187.8 },
  { section: "Cierre", text: "“Quiero sentir tu piel pegada a la mía”.", startTime: 187.8, endTime: 190.36, quote: true },
  { section: "Cierre", text: "La respiración empezó a sentirse pesada.", startTime: 190.36, endTime: 193.28 },
  { section: "Cierre", text: "Es ridículo cómo una pantalla podía hacerte sentir acompañado a kilómetros de distancia.", startTime: 193.28, endTime: 200.48 },
  { section: "Cierre", text: "Y mientras más hablábamos, más desaparecía la distancia. Ya no parecía un teléfono, parecía ella,", startTime: 200.48, endTime: 207.8 },
  { section: "Cierre", text: "parecía su respiración pegada a mi cuello,", startTime: 207.8, endTime: 211.4 },
  { section: "Cierre", text: "parecía sus manos,", startTime: 211.4, endTime: 213.4 },
  { section: "Cierre", text: "parecía su cuerpo buscándome incluso a kilómetros de distancia.", startTime: 213.4, endTime: 217.68 },
  { section: "Cierre", text: "Las horas dejaron de importar hace mucho,", startTime: 217.68, endTime: 220.28 },
  { section: "Cierre", text: "solo existían las notificaciones,", startTime: 220.28, endTime: 222.8 },
  { section: "Cierre", text: "la luz del celular,", startTime: 222.8, endTime: 224.44 },
  { section: "Cierre", text: "y esta necesidad absurda de seguir leyéndola,", startTime: 224.44, endTime: 227 },
  { section: "Cierre", text: "de seguir sintiendo cómo cada mensaje le hacía perder el control un poco más. Y quizá eso fue lo más peligroso de todo:", startTime: 227, endTime: 234.2 },
  { section: "Cierre", text: "no la intensidad, no las palabras, sino lo fácil que fue sentirla cerca sin siquiera tocarla.", startTime: 234.2, endTime: TARGET_DURATION }
];

// POPUPS INFORMATIVOS
// Tiempos en segundos reales del audio. Cada tarjeta usa título breve + dato documental.
const editorialNotes = [
  {
    startTime: 22,
    endTime: 36,
    title: "Prevalencia",
    text: "Un estudio con 2,828 jóvenes adultos encontró que 81% había practicado sexting.",
    source: "Archives of Sexual Behavior"
  },
  {
    startTime: 54,
    endTime: 70,
    title: "Intimidad",
    text: "Estudios sobre sexting lo relacionan con intimidad, confianza y comunicación dentro de vínculos consensuados.",
    source: "Journal of Sex Research"
  },
  {
    startTime: 92,
    endTime: 108,
    title: "Adolescentes",
    text: "Un metaanálisis en JAMA Pediatrics reportó que 14.8% de adolescentes ha enviado sexts y 27.4% los ha recibido.",
    source: "JAMA Pediatrics"
  },
  {
    startTime: 144,
    endTime: 160,
    title: "Consentimiento",
    text: "La privacidad y el consentimiento son factores clave para reducir riesgos en interacciones sexuales digitales.",
    source: "Literatura sobre ciudadanía digital"
  },
  {
    startTime: 198,
    endTime: 216,
    title: "Contexto",
    text: "El sexting consensuado no es necesariamente negativo; depende del contexto, la edad, el consentimiento y la privacidad.",
    source: "Revisiones académicas sobre sexting"
  }
];

let scaledTranscript = transcript.map((item) => ({ ...item }));
let activeIndex = -1;
let activePopupIndex = -1;
let userIsSeeking = false;
let autoscrollPausedUntil = 0;
let scrollAnimationId = 0;
let isAutoScrolling = false;

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${secs}`;
}

function getSafeDuration() {
  return Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : TARGET_DURATION;
}

function renderWords(text, container) {
  container.innerHTML = "";
  text.split(/(\s+)/).forEach((part) => {
    if (!part.trim()) {
      container.append(document.createTextNode(part));
      return;
    }

    const span = document.createElement("span");
    span.className = "word-token";
    span.textContent = part;
    container.append(span);
  });
}

function renderTranscript() {
  transcriptEl.innerHTML = "";

  scaledTranscript.forEach((item, fragmentIndex) => {
    const article = document.createElement("article");
    article.className = `fragment is-future${item.quote ? " quote" : ""}`;
    article.dataset.index = fragmentIndex;
    article.dataset.section = item.section;
    article.dataset.start = item.startTime;
    article.id = `${item.section.toLowerCase()}-${fragmentIndex}`;
    article.tabIndex = 0;
    article.setAttribute("role", "button");
    article.setAttribute("aria-label", `Ir a ${formatTime(item.startTime)}: ${item.text}`);

    const timestamp = document.createElement("button");
    timestamp.className = "timestamp";
    timestamp.type = "button";
    timestamp.textContent = formatTime(item.startTime);
    timestamp.setAttribute("aria-label", `Ir a ${formatTime(item.startTime)}`);
    timestamp.addEventListener("click", (event) => {
      event.stopPropagation();
      seekTo(item.startTime, true);
    });

    const paragraph = document.createElement("p");
    paragraph.className = "fragment-text";
    renderWords(item.text, paragraph);

    article.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      seekTo(Number(article.dataset.start), true);
    });
    article.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        seekTo(Number(article.dataset.start), true);
      }
    });

    article.append(timestamp, paragraph);
    transcriptEl.append(article);
  });
}

function seekTo(time, shouldPlay = false) {
  const duration = getSafeDuration();
  audio.currentTime = Math.max(0, Math.min(time, duration));
  autoscrollPausedUntil = 0;
  updateActiveState({ forceScroll: true });
  updateEditorialPopup();
  if (shouldPlay) audio.play().catch(() => {});
}

function togglePlayback() {
  if (audio.paused) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
}

function updateProgressUI() {
  const duration = getSafeDuration();
  const current = audio.currentTime || 0;
  const value = duration > 0 ? (current / duration) * 1000 : 0;
  const percent = duration > 0 ? (current / duration) * 100 : 0;

  currentTimeEls.forEach((el) => {
    el.textContent = formatTime(current);
  });
  durationEls.forEach((el) => {
    el.textContent = formatTime(duration);
  });
  progressInputs.forEach((input) => {
    if (!userIsSeeking) input.value = value;
    input.style.setProperty("--progress", `${percent}%`);
  });
}

function updateActiveState(options = {}) {
  const current = audio.currentTime || 0;
  const fragments = Array.from(document.querySelectorAll(".fragment"));
  const index = scaledTranscript.findIndex((item) => current >= item.startTime && current < item.endTime);
  const resolvedIndex = index === -1 && current >= scaledTranscript[scaledTranscript.length - 1].endTime
    ? scaledTranscript.length - 1
    : index;

  fragments.forEach((fragment, fragmentIndex) => {
    fragment.classList.toggle("is-active", fragmentIndex === resolvedIndex);
    fragment.classList.toggle("is-past", fragmentIndex < resolvedIndex);
    fragment.classList.toggle("is-future", fragmentIndex > resolvedIndex);
    updateWordHighlight(fragment, scaledTranscript[fragmentIndex], fragmentIndex === resolvedIndex);
  });

  if (resolvedIndex !== activeIndex && resolvedIndex >= 0) {
    activeIndex = resolvedIndex;
    updateSectionNav(scaledTranscript[resolvedIndex].section);
    autoScrollToActive(fragments[resolvedIndex], options.forceScroll);
  } else if (options.forceScroll && resolvedIndex >= 0) {
    autoScrollToActive(fragments[resolvedIndex], true);
  }
}

function updateWordHighlight(fragment, item, isActive) {
  const words = Array.from(fragment.querySelectorAll(".word-token"));
  words.forEach((word) => word.classList.remove("word-current"));
  if (!isActive || !item || !words.length) return;

  const duration = Math.max(0.01, item.endTime - item.startTime);
  const localProgress = Math.min(0.999, Math.max(0, ((audio.currentTime || 0) - item.startTime) / duration));
  const activeWordIndex = Math.floor(localProgress * words.length);
  words[activeWordIndex]?.classList.add("word-current");
}

function autoScrollToActive(fragment, force = false) {
  if (!fragment || (!force && audio.paused) || (!force && Date.now() < autoscrollPausedUntil)) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rect = fragment.getBoundingClientRect();
  const targetTop = Math.max(0, window.scrollY + rect.top - (window.innerHeight * 0.48) + (rect.height * 0.5));

  if (Math.abs(window.scrollY - targetTop) < 24) return;

  if (prefersReducedMotion) {
    window.scrollTo({ top: targetTop });
    return;
  }

  cinematicScrollTo(targetTop, 1500);
}

function cinematicScrollTo(targetTop, duration) {
  window.cancelAnimationFrame(scrollAnimationId);
  const startTop = window.scrollY;
  const distance = targetTop - startTop;
  const startTime = performance.now();
  isAutoScrolling = true;

  function easeInOutSine(value) {
    return -(Math.cos(Math.PI * value) - 1) / 2;
  }

  function frame(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    window.scrollTo(0, startTop + distance * easeInOutSine(progress));
    if (progress < 1) {
      scrollAnimationId = window.requestAnimationFrame(frame);
    } else {
      window.setTimeout(() => {
        isAutoScrolling = false;
      }, 80);
    }
  }

  scrollAnimationId = window.requestAnimationFrame(frame);
}

function updateSectionNav(section) {
  sectionLinks.forEach((link) => {
    link.classList.toggle("is-current", link.dataset.sectionLink === section);
  });
}

function updateEditorialPopup() {
  const current = audio.currentTime || 0;
  const noteIndex = editorialNotes.findIndex((note) => current >= note.startTime && current <= note.endTime);

  if (noteIndex === activePopupIndex) return;
  activePopupIndex = noteIndex;

  if (noteIndex === -1) {
    popupEl.classList.remove("is-visible");
    popupEl.setAttribute("aria-hidden", "true");
    return;
  }

  const note = editorialNotes[noteIndex];
  popupEl.innerHTML = `<span>${note.title}</span><p>${note.text}</p><small>${note.source}</small>`;
  popupEl.setAttribute("aria-hidden", "false");
  window.requestAnimationFrame(() => popupEl.classList.add("is-visible"));
}

function attachProgress(input) {
  function seekFromPointer(event) {
    const rect = input.getBoundingClientRect();
    const percent = rect.width > 0 ? (event.clientX - rect.left) / rect.width : Number(input.value) / 1000;
    const clamped = Math.max(0, Math.min(1, percent));
    input.value = String(Math.round(clamped * 1000));
    audio.currentTime = clamped * getSafeDuration();
    updateProgressUI();
    updateActiveState({ forceScroll: true });
    updateEditorialPopup();
  }

  input.addEventListener("pointerdown", (event) => {
    userIsSeeking = true;
    autoscrollPausedUntil = 0;
    seekFromPointer(event);
  });

  input.addEventListener("pointermove", (event) => {
    if (userIsSeeking) seekFromPointer(event);
  });

  input.addEventListener("input", () => {
    audio.currentTime = (Number(input.value) / 1000) * getSafeDuration();
    updateProgressUI();
    updateActiveState({ forceScroll: true });
    updateEditorialPopup();
  });

  input.addEventListener("pointerup", (event) => {
    seekFromPointer(event);
    userIsSeeking = false;
    updateActiveState({ forceScroll: true });
  });

  input.addEventListener("change", () => {
    audio.currentTime = (Number(input.value) / 1000) * getSafeDuration();
    updateProgressUI();
    updateActiveState({ forceScroll: true });
    updateEditorialPopup();
  });
}

window.addEventListener("scroll", () => {
  if (isAutoScrolling) return;
  autoscrollPausedUntil = Date.now() + 900;
}, { passive: true });

playButtons.forEach((button) => button.addEventListener("click", togglePlayback));
progressInputs.forEach(attachProgress);

sectionLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const section = link.dataset.sectionLink;
    const firstFragment = scaledTranscript.find((item) => item.section === section);
    if (firstFragment) {
      event.preventDefault();
      seekTo(firstFragment.startTime, true);
    }
  });
});

audio.addEventListener("loadedmetadata", () => {
  renderTranscript();
  updateProgressUI();
  updateActiveState();
});

audio.addEventListener("timeupdate", () => {
  updateProgressUI();
  updateActiveState();
  updateEditorialPopup();
});

audio.addEventListener("play", () => {
  document.body.classList.add("is-playing");
  playButtons.forEach((button) => button.setAttribute("aria-label", "Pausar audio"));
  window.setTimeout(() => {
    const active = document.querySelector(".fragment.is-active");
    if (active) autoScrollToActive(active);
  }, 240);
});

audio.addEventListener("pause", () => {
  document.body.classList.remove("is-playing");
  playButtons.forEach((button) => button.setAttribute("aria-label", "Reproducir audio"));
});

audio.addEventListener("ended", () => {
  document.body.classList.remove("is-playing");
  popupEl.classList.remove("is-visible");
});

renderTranscript();
updateProgressUI();
updateSectionNav("Inicio");
