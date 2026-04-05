const storyPanel = document.getElementById("storyPanel");
const reasonsPanel = document.getElementById("reasonsPanel");
const sceneTag = document.getElementById("sceneTag");
const sceneNote = document.getElementById("sceneNote");
const sceneKicker = document.getElementById("sceneKicker");
const sceneTitle = document.getElementById("sceneTitle");
const sceneText = document.getElementById("sceneText");
const scenePreview = document.getElementById("scenePreview");
const sceneCopy = document.getElementById("sceneCopy");
const sceneControls = document.getElementById("sceneControls");

const chapterTabs = document.getElementById("chapterTabs");
const chapterMeta = document.getElementById("chapterMeta");
const reasonsGrid = document.getElementById("reasonsGrid");
const progressPill = document.getElementById("progressPill");
const spotlightCard = document.getElementById("spotlightCard");
const surpriseButton = document.getElementById("surpriseButton");
const showAllButton = document.getElementById("showAllButton");
const loadMoreButton = document.getElementById("loadMoreButton");

const reasons = [
  { id: 1, text: "Seu sorriso", chapter: "começo" },
  { id: 2, text: "Sua risada", chapter: "começo" },
  { id: 3, text: "O jeito que você deixa tudo mais bonito", chapter: "começo" },
  { id: 4, text: "Sua personalidade", chapter: "seu jeitinho" },
  { id: 5, text: "Seu cabelo", chapter: "seu jeitinho" },
  { id: 6, text: "Seu humor", chapter: "seu jeitinho" },
  { id: 7, text: "Sua voz", chapter: "seu jeitinho" },
  { id: 8, text: "Seu estilo", chapter: "seu jeitinho" },
  { id: 9, text: "Seu nome", chapter: "seu jeitinho" },
  { id: 10, text: "O jeito que você me trata", chapter: "seu jeitinho" },
  { id: 11, text: "Sua bondade", chapter: "seu jeitinho" },
  { id: 12, text: "O jeito que você se importa", chapter: "seu jeitinho" },
  { id: 13, text: "Como você me faz rir com facilidade", chapter: "nossa conexão" },
  { id: 14, text: "Nossas ligações tarde da noite", chapter: "nossa conexão" },
  { id: 15, text: "Nossas ligações no geral", chapter: "nossa conexão" },
  { id: 16, text: "O jeito que você ri comigo", chapter: "nossa conexão" },
  { id: 17, text: "O jeito que você fala comigo", chapter: "nossa conexão" },
  { id: 18, text: "Como você me motiva", chapter: "nossa conexão" },
  { id: 19, text: "Sua honestidade", chapter: "nossa conexão" },
  { id: 20, text: "Sua lealdade", chapter: "nossa conexão" },
  { id: 21, text: "O quanto você é forte, por dentro e por fora", chapter: "nossa conexão" },
  { id: 22, text: "O quão rápido a gente se conectou", chapter: "nossa conexão" },
  { id: 23, text: "A paz que eu encontrei conversando com você", chapter: "nossa conexão" },
  { id: 24, text: "Ter encontrado minha melhor amiga em você", chapter: "nossa conexão" },
  { id: 25, text: "Ver meu futuro nos seus olhos", chapter: "o que eu vejo em você" },
  { id: 26, text: "Como você é divertida", chapter: "o que eu vejo em você" },
  { id: 27, text: "O jeito que você valoriza tudo", chapter: "o que eu vejo em você" },
  { id: 28, text: "Sua gratidão", chapter: "o que eu vejo em você" },
  { id: 29, text: "Como você nunca duvida de mim", chapter: "o que eu vejo em você" },
  { id: 30, text: "O jeito que você me apoia", chapter: "o que eu vejo em você" },
  { id: 31, text: "O quanto você se orgulha de mim", chapter: "o que eu vejo em você" },
  { id: 32, text: "Estar sempre do meu lado", chapter: "o que eu vejo em você" },
  { id: 33, text: "Me amar sem condição", chapter: "o que eu vejo em você" },
  { id: 34, text: "Me fazer sentir que eu sou suficiente", chapter: "o que eu vejo em você" },
  { id: 35, text: "Me fazer sentir que eu valho a pena", chapter: "o que eu vejo em você" },
  { id: 36, text: "Me inspirar", chapter: "o que eu vejo em você" },
  { id: 37, text: "Me ajudar a me tornar melhor", chapter: "você me transforma" },
  { id: 38, text: "Mudar a forma como eu vejo o mundo", chapter: "você me transforma" },
  { id: 39, text: "Ficar mesmo quando as coisas apertam", chapter: "você me transforma" },
  { id: 40, text: "Me ensinar coisas", chapter: "você me transforma" },
  { id: 41, text: "Nunca se decepcionar comigo", chapter: "você me transforma" },
  { id: 42, text: "Conversar com calma", chapter: "você me transforma" },
  { id: 43, text: "Nunca desistir", chapter: "você me transforma" },
  { id: 44, text: "Me fazer sentir tão amado", chapter: "você me transforma" },
  { id: 45, text: "Me fazer sentir cuidado", chapter: "você me transforma" },
  { id: 46, text: "Estar sempre ali por mim", chapter: "você me transforma" },
  { id: 47, text: "O jeito que você trata as pessoas", chapter: "você me transforma" },
  { id: 48, text: "O jeito que você trata os animais", chapter: "você me transforma" },
  { id: 49, text: "Seu amor por crianças", chapter: "seu coração" },
  { id: 50, text: "Sempre pensar em mim", chapter: "seu coração" },
  { id: 51, text: "Sempre tentar dar o seu melhor", chapter: "seu coração" },
  { id: 52, text: "Ser uma má influência, mas do jeito divertido", chapter: "seu coração" },
  { id: 53, text: "O conforto até no silêncio entre a gente", chapter: "seu coração" },
  { id: 54, text: "Nunca ser agressiva sem motivo", chapter: "seu coração" },
  { id: 55, text: "Estar sempre motivada", chapter: "seu coração" },
  { id: 56, text: "Ter uma razão para tudo", chapter: "seu coração" },
  { id: 57, text: "Tentar fazer as pessoas felizes", chapter: "seu coração" },
  { id: 58, text: "O jeito como você enxerga as coisas", chapter: "seu coração" },
  { id: 59, text: "Me fazer tão feliz", chapter: "seu coração" },
  { id: 60, text: "Me dar um motivo", chapter: "seu coração" },
  { id: 61, text: "Seus lábios", chapter: "seu brilho" },
  { id: 62, text: "Sua presença", chapter: "seu brilho" },
  { id: 63, text: "Cumprir suas promessas", chapter: "seu brilho" },
  { id: 64, text: "Ser confiável", chapter: "seu brilho" },
  { id: 65, text: "Me ajudar", chapter: "seu brilho" },
  { id: 66, text: "Ser doce", chapter: "seu brilho" },
  { id: 67, text: "Ser gentil", chapter: "seu brilho" },
  { id: 68, text: "Ser calma até quando tudo fica estressante", chapter: "seu brilho" },
  { id: 69, text: "Falar com você simplesmente parece certo", chapter: "seu brilho" },
  { id: 70, text: "Ser minha alma gêmea", chapter: "seu brilho" },
  { id: 71, text: "Me dar memórias especiais", chapter: "seu brilho" },
  { id: 72, text: "Fazer eu amar cada momento com você", chapter: "seu brilho" },
  { id: 73, text: "A nossa comunicação", chapter: "nós dois" },
  { id: 74, text: "Ser comprometida", chapter: "nós dois" },
  { id: 75, text: "Ser disciplinada", chapter: "nós dois" },
  { id: 76, text: "Me amar por mais do que só meu corpo", chapter: "nós dois" },
  { id: 77, text: "Acreditar em mim", chapter: "nós dois" },
  { id: 78, text: "Acreditar em você mesma", chapter: "nós dois" },
  { id: 79, text: "Ser positiva na maior parte do tempo", chapter: "nós dois" },
  { id: 80, text: "Ser perfeita do seu próprio jeito", chapter: "nós dois" },
  { id: 81, text: "Nunca enjoar de mim", chapter: "nós dois" },
  { id: 82, text: "Nunca se irritar comigo à toa", chapter: "nós dois" },
  { id: 83, text: "Os nomes que você me chama", chapter: "nós dois" },
  { id: 84, text: "Me fazer sentir especial", chapter: "nós dois" },
  { id: 85, text: "Valorizar as coisas pequenas", chapter: "detalhes seus" },
  { id: 86, text: "Suas risadinhas", chapter: "detalhes seus" },
  { id: 87, text: "Sempre me entender", chapter: "detalhes seus" },
  { id: 88, text: "O brilho dos seus olhos", chapter: "detalhes seus" },
  { id: 89, text: "Ficar feliz até com as coisas mais pequenas", chapter: "detalhes seus" },
  { id: 90, text: "Não ligar se eu tenho dinheiro ou não", chapter: "detalhes seus" },
  { id: 91, text: "Nunca dormir brigada", chapter: "detalhes seus" },
  { id: 92, text: "Me ligar quando eu peço", chapter: "detalhes seus" },
  { id: 93, text: "Seus abraços", chapter: "detalhes seus" },
  { id: 94, text: "Me ligar quando percebe que eu tô mal", chapter: "detalhes seus" },
  { id: 95, text: "Me ajudar quando eu tô mal", chapter: "detalhes seus" },
  { id: 96, text: "Não desistir dos seus objetivos", chapter: "meu lugar seguro" },
  { id: 97, text: "Me dar esperança", chapter: "meu lugar seguro" },
  { id: 98, text: "Deixar a vida mais leve", chapter: "meu lugar seguro" },
  { id: 99, text: "Fazer a vida valer a pena", chapter: "meu lugar seguro" },
  { id: 100, text: "Ser o meu lugar seguro", chapter: "meu lugar seguro" },
];

const extraReasons = reasons.filter((reason) => reason.id >= 3);
const chapterOrder = [
  "todos",
  "começo",
  "seu jeitinho",
  "nossa conexão",
  "o que eu vejo em você",
  "você me transforma",
  "seu coração",
  "seu brilho",
  "nós dois",
  "detalhes seus",
  "meu lugar seguro",
];

const chapterDescriptions = {
  todos: "Um mapa inteiro de coisas lindas sobre ela.",
  começo: "O que faltava para os três virarem cem.",
  "seu jeitinho": "As primeiras coisas que encantam antes mesmo de explicar.",
  "nossa conexão": "Tudo aquilo que só existe quando vocês estão no mesmo ritmo.",
  "o que eu vejo em você": "O que ela desperta em você e na forma como você enxerga a relação.",
  "você me transforma": "Como o amor dela muda você para melhor.",
  "seu coração": "O lado dela que cuida, tenta, insiste e aquece.",
  "seu brilho": "Presença, doçura e as pequenas certezas que fazem diferença.",
  "nós dois": "Coisas que pertencem muito mais ao vínculo entre vocês.",
  "detalhes seus": "Aqueles detalhes que parecem pequenos, mas ficam na cabeça.",
  "meu lugar seguro": "As razões que fazem você sentir paz, esperança e futuro.",
};

const scenes = [
  {
    note: "pra você",
    title: "oiiiii amor",
    text: "",
    controls: [{ variant: "pill", label: "avançar", action: "next" }],
  },
  {
    note: "me escuta um pouquinho",
    title: "",
    text: "eu queria muito te pedir desculpas por ter sido tão incompreensível.",
    controls: [{ variant: "pill", label: "avançar", action: "next" }],
  },
  {
    note: "de verdade",
    title: "",
    text: "Sei o quão difíceis são as coisas que você passa aí, só fiquei meio frustrado também.",
    controls: [{ variant: "pill", label: "avançar", action: "next" }],
  },
  {
    note: "pequeno spoiler",
    title: "",
    text: "Como pedido de desculpas, escrevi 3 motivos do porquê eu te amo. Vê a seguir.",
    controls: [{ variant: "arrow", label: "→", action: "next" }],
  },
  {
    note: "motivo 1",
    kicker: "Primeiro motivo",
    title: "Seu sorriso",
    text: "",
    controls: [{ variant: "arrow", label: "→", action: "next" }],
  },
  {
    note: "motivo 2",
    kicker: "Segundo motivo",
    title: "Sua risada",
    text: "",
    controls: [
      { variant: "arrowGhost", label: "←", action: "prev" },
      { variant: "arrow", label: "→", action: "next" },
    ],
  },
  {
    note: "pera aí",
    title: "Espera...",
    text: "tem algo errado.",
    controls: [{ variant: "question", label: "?", action: "next" }],
  },
  {
    note: "agora sim",
    title: "Apenas três?",
    text: "Se eu parasse em dois ou três, eu estaria sendo injusto com tudo que você é.",
    preview: [1, 2],
    controls: [{ variant: "pill", label: "abre os outros 98", action: "hub" }],
  },
];

function getBatchSize() {
  return window.innerWidth <= 520 ? 6 : 9;
}

const state = {
  currentScene: 0,
  activeChapter: "todos",
  visibleCount: getBatchSize(),
  seenIds: new Set(),
  lastRandomId: null,
  isTransitioning: false,
};

function sanitizeWord(word) {
  return word.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function splitIntoAnimatedWords(text, tagName = "span") {
  if (!text) {
    return "";
  }

  return text
    .split("\n")
    .map((line) => {
      const words = line
        .split(" ")
        .filter(Boolean)
        .map(
          (word, index) =>
            `<${tagName} class="word" style="--index:${index}">${sanitizeWord(word)}</${tagName}>`
        )
        .join("");

      return `<span class="split-line">${words}</span>`;
    })
    .join("");
}

function createControl(control) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "control";
  button.textContent = control.label;
  button.dataset.action = control.action;

  if (control.variant === "pill") {
    button.classList.add("control-pill");
  }

  if (control.variant === "arrow") {
    button.classList.add("control-arrow");
    button.setAttribute("aria-label", "avançar");
  }

  if (control.variant === "arrowGhost") {
    button.classList.add("control-arrow", "is-ghost");
    button.setAttribute("aria-label", "voltar");
  }

  if (control.variant === "question") {
    button.classList.add("control-question");
    button.setAttribute("aria-label", "descobrir");
  }

  button.addEventListener("click", () => handleSceneAction(control.action));
  return button;
}

function renderPreview(previewIds = []) {
  scenePreview.innerHTML = "";

  if (!previewIds.length) {
    return;
  }

  previewIds
    .map((id) => reasons.find((reason) => reason.id === id))
    .filter(Boolean)
    .forEach((reason) => {
      const card = document.createElement("article");
      card.className = "preview-card";
      card.innerHTML = `
        <span class="preview-number">motivo ${String(reason.id).padStart(2, "0")}</span>
        <p class="preview-text">${reason.text}</p>
      `;
      scenePreview.appendChild(card);
    });
}

function renderScene() {
  const scene = scenes[state.currentScene];
  sceneTag.textContent = String(state.currentScene + 1).padStart(2, "0");
  sceneNote.textContent = scene.note || "feito com carinho";
  sceneKicker.innerHTML = splitIntoAnimatedWords(scene.kicker || "");
  sceneTitle.innerHTML = splitIntoAnimatedWords(scene.title || "", "span");
  sceneText.innerHTML = splitIntoAnimatedWords(scene.text || "", "span");
  renderPreview(scene.preview);

  sceneControls.innerHTML = "";
  scene.controls.forEach((control) => {
    sceneControls.appendChild(createControl(control));
  });

  sceneCopy.classList.remove("is-leaving");
  sceneControls.classList.remove("is-leaving");
}

function transitionToScene(nextIndex) {
  if (state.isTransitioning || nextIndex < 0 || nextIndex >= scenes.length) {
    return;
  }

  state.isTransitioning = true;
  sceneCopy.classList.add("is-leaving");
  sceneControls.classList.add("is-leaving");

  window.setTimeout(() => {
    state.currentScene = nextIndex;
    renderScene();
    state.isTransitioning = false;
  }, 380);
}

function handleSceneAction(action) {
  if (action === "next") {
    transitionToScene(state.currentScene + 1);
    return;
  }

  if (action === "prev") {
    transitionToScene(state.currentScene - 1);
    return;
  }

  if (action === "hub") {
    openReasonsHub();
  }
}

function getFilteredReasons() {
  if (state.activeChapter === "todos") {
    return extraReasons;
  }

  return extraReasons.filter((reason) => reason.chapter === state.activeChapter);
}

function updateProgress() {
  progressPill.textContent = `${state.seenIds.size} de 98 vistos`;
}

function revealSeen(ids) {
  ids.forEach((id) => state.seenIds.add(id));
  updateProgress();
}

function renderSpotlight(reason) {
  if (!reason) {
    spotlightCard.classList.add("is-empty");
    spotlightCard.innerHTML = `
      <span class="spotlight-label">motivo surpresa</span>
      <p class="spotlight-text">Clica em "me surpreende" para revelar um de cada vez.</p>
    `;
    return;
  }

  spotlightCard.classList.remove("is-empty");
  spotlightCard.innerHTML = `
    <span class="spotlight-label">motivo ${String(reason.id).padStart(2, "0")}</span>
    <p class="spotlight-text">${reason.text}</p>
  `;
}

function createReasonCard(reason, highlight = false) {
  const card = document.createElement("article");
  card.className = "reason-card";

  if (!state.seenIds.has(reason.id)) {
    card.classList.add("is-new");
  }

  if (highlight) {
    card.classList.add("is-highlight");
  }

  card.innerHTML = `
    <span class="reason-number">motivo ${String(reason.id).padStart(2, "0")}</span>
    <p class="reason-text">${reason.text}</p>
    <span class="chapter-name">${reason.chapter}</span>
  `;

  return card;
}

function renderChapterTabs() {
  chapterTabs.innerHTML = "";

  chapterOrder.forEach((chapter) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chapter-tab";
    button.textContent = chapter;

    if (chapter === state.activeChapter) {
      button.classList.add("is-active");
    }

    button.addEventListener("click", () => {
      state.activeChapter = chapter;
      state.visibleCount = getBatchSize();
      renderReasonsGrid();
      renderChapterTabs();
    });

    chapterTabs.appendChild(button);
  });
}

function renderReasonsGrid() {
  const filtered = getFilteredReasons();
  const visibleReasons = filtered.slice(0, state.visibleCount);
  reasonsGrid.innerHTML = "";

  visibleReasons.forEach((reason) => {
    reasonsGrid.appendChild(createReasonCard(reason, reason.id === state.lastRandomId));
  });

  revealSeen(visibleReasons.map((reason) => reason.id));

  chapterMeta.textContent =
    `${visibleReasons.length} de ${filtered.length} neste capítulo. ${chapterDescriptions[state.activeChapter]}`;

  loadMoreButton.disabled = visibleReasons.length >= filtered.length;
}

function surpriseMe() {
  const pool = extraReasons.filter((reason) => !state.seenIds.has(reason.id));
  const candidates = pool.length ? pool : extraReasons;
  const randomReason = candidates[Math.floor(Math.random() * candidates.length)];

  if (!randomReason) {
    return;
  }

  state.lastRandomId = randomReason.id;
  revealSeen([randomReason.id]);
  renderSpotlight(randomReason);
  renderReasonsGrid();
}

function openReasonsHub() {
  storyPanel.classList.add("is-hidden");
  reasonsPanel.classList.remove("is-hidden");
  renderChapterTabs();
  renderReasonsGrid();
  updateProgress();
}

surpriseButton.addEventListener("click", surpriseMe);

showAllButton.addEventListener("click", () => {
  state.visibleCount = getFilteredReasons().length;
  renderReasonsGrid();
});

loadMoreButton.addEventListener("click", () => {
  state.visibleCount += getBatchSize();
  renderReasonsGrid();
});

renderScene();
