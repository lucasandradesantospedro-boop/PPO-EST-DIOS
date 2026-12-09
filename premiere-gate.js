import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./supabase-config.js";

const GROUPS = [
  { title: "FORÇA PRIME", names: ["PEDRO PRIME", "DAELOS", "JOÃOZINHO", "TORTUGON"] },
  { title: "THE SUPER HEROES", names: ["PHANTOM", "VELOCITY", "MAYA ALLEN", "VECTOR"] },
  { title: "HELIX GALACTIC GUARDIANS", names: ["CAPITÃO HELIX", "HELIX MAN", "LUMEN", "TITAN", "VORTEX", "CAVALEIRO GALÁTICO"] },
  { title: "THE VANGUARD", names: ["SINISTRO SUPERIOR", "SIMON BROOKS", "HOMEM DE PRATA"] },
  { title: "PACTO DE FOGO", names: ["KAEL", "KRAG", "RUCKUS", "PIPER", "SPARKY", "BRASA"] },
  { title: "ESQUADRÃO ESTELAR", names: ["DAMIEN DIABOLICAL", "MISS SOLAR", "MISTER MARS", "THE VENUS VULTURE", "EVAN LEVEN", "THE SATURN SPRINTER", "THE UNSTOPPABLE ARMSTRONG"] },
  { title: "DE OUTROS UNIVERSOS", names: ["HELIX GIRL", "HELIX BOY", "CHRONOS", "VALKYRIA", "MARCOS", "PROJEDE X", "ABACATE VOADOR", "NIHYROS"] },
  { title: "REINO DE ABISSARIA", names: ["TARGON", "TORTYRA", "MIRELLA", "TORTUGON"] },
  { title: "CROWBAY CITY", names: ["SIR BARNABÉ", "VALTER", "CLARA"] },
  { title: "UNIVERSO DA ZECALVO STUDIOS", names: ["JAN PIETRO", "JAN.EXE", "JAN.S", "GLITCH", "MEGA ULTRON", "MERCENÁRIO", "LORDE DO TEMPO", "DITADOR JP", "PINGUIM DO MERCENÁRIO", "TRAIDOR", "DEMÔNIO", "BLACK GLOB", "THE DARK MAN", "THE NEAGLER"] }
];

const $ = (id) => document.getElementById(id);
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

const gate = document.createElement("section");
gate.id = "premiere-gate";
gate.innerHTML = `
  <div class="pg-atmosphere"></div><div class="pg-grid"></div><div class="pg-orb"></div>
  <svg class="pg-lightning" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
    <path class="pg-bolt" d="M-30 110 L170 180 L125 245 L310 300 L250 385 L430 420 L370 510 L560 560 L520 670 L700 720"/>
    <path class="pg-bolt secondary" d="M-20 130 L170 180 L260 130 L310 300 L410 260 L430 420 L530 390 L560 560"/>
    <path class="pg-bolt" d="M1470 80 L1260 155 L1320 235 L1130 290 L1190 370 L1000 430 L1060 520 L870 590 L920 700 L740 780"/>
    <path class="pg-bolt secondary" d="M1460 105 L1260 155 L1160 105 L1130 290 L1030 250 L1000 430 L900 390 L870 590"/>
    <path class="pg-bolt flash" d="M710 -30 L680 170 L750 260 L690 390 L770 500 L710 650 L760 930"/>
  </svg>
  <div class="pg-vignette"></div>
  <div class="pg-shell" id="pg-main">
    <div class="pg-brand"><strong>PPO</strong>ESTÚDIOS</div>
    <p class="pg-kicker" id="pg-kicker">UM EVENTO GLOBAL</p>
    <h1 class="pg-heading" id="pg-heading">A PRÓXIMA ERA<br><em>COMEÇA AQUI.</em></h1>
    <p class="pg-copy" id="pg-copy">Prepare-se. Um universo inteiro está prestes a se revelar.</p>
    <div class="pg-countdown" id="pg-countdown">
      <div class="pg-time"><strong id="pg-days">00</strong><span>DIAS</span></div>
      <div class="pg-time"><strong id="pg-hours">00</strong><span>HORAS</span></div>
      <div class="pg-time"><strong id="pg-minutes">00</strong><span>MINUTOS</span></div>
      <div class="pg-time"><strong id="pg-seconds">00</strong><span>SEGUNDOS</span></div>
    </div>
    <div class="pg-meta" id="pg-meta">CONTAGEM REGRESSIVA OFICIAL PPO ESTÚDIOS</div>
    <div class="pg-progress"><i id="pg-progress"></i></div>
    <p class="pg-loading" id="pg-loading">Sincronizando com o relógio oficial...</p>
  </div>
  <div class="pg-blackout" id="pg-blackout" aria-hidden="true"></div>
  <div class="pg-intro" id="pg-intro" aria-live="polite">
    <svg class="pg-intro-lightning" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-20 120 L220 220 L170 310 L410 380 L350 490 L580 550 L520 670 L760 760"/>
      <path d="M-20 140 L220 220 L330 160 L410 380 L520 330 L580 550"/>
      <path d="M1460 90 L1230 200 L1290 290 L1050 370 L1110 470 L880 560 L940 680 L700 780"/>
      <path d="M1460 120 L1230 200 L1120 150 L1050 370 L950 320 L880 560"/>
      <path d="M720 -20 L680 190 L760 290 L700 440 L780 550 L720 710 L760 920"/>
    </svg>
    <div class="pg-intro-shock" id="pg-intro-shock"></div>
    <div class="pg-intro-content" id="pg-intro-content">
      <div class="pg-intro-overline" id="pg-intro-overline">PPO ESTÚDIOS APRESENTA</div>
      <div class="pg-intro-group" id="pg-intro-group">UNIVERSOS EM EXPANSÃO</div>
      <div class="pg-intro-name" id="pg-intro-name"></div>
      <div class="pg-intro-line"></div>
      <div class="pg-intro-index" id="pg-intro-index"></div>
    </div>
  </div>`;
document.body.prepend(gate);

// Áudios opcionais: coloque seus MP3 em assets/music com estes nomes.
const countdownMusic = new Audio("assets/music/contagem.mp3");
countdownMusic.loop = true; countdownMusic.volume = 0.42;
const tickSound = new Audio("assets/music/tique.mp3"); tickSound.volume = 0.55;
const nameSound = new Audio("assets/music/nome.mp3"); nameSound.volume = 0.72;
let audioUnlocked = false;
let lastTickSecond = null;
function unlockAudio() {
  if (audioUnlocked) return;
  audioUnlocked = true;
  if (state.availableAt && serverNow() >= state.availableAt && serverNow() < state.premiereAt) countdownMusic.play().catch(() => {});
}
document.addEventListener("pointerdown", unlockAudio, { once: true });
document.addEventListener("keydown", unlockAudio, { once: true });

const adminButton = document.createElement("button");
adminButton.className = "pg-admin-open";
adminButton.id = "pg-admin-open";
adminButton.type = "button";
adminButton.title = "Painel de controle da estreia";
adminButton.setAttribute("aria-label", "Abrir painel de controle da estreia");
adminButton.textContent = "⚡";
document.body.append(adminButton);

const adminDialog = document.createElement("dialog");
adminDialog.id = "pg-admin-dialog";
adminDialog.innerHTML = `
  <button class="pg-admin-close" id="pg-admin-close" aria-label="Fechar">×</button>
  <h2 class="pg-admin-title">CONTROLE DA ESTREIA</h2>
  <p class="pg-admin-sub">Painel privado PPO Estúdios. Entre com sua conta de administrador para alterar o cronograma global.</p>
  <form class="pg-admin-form" id="pg-admin-login">
    <label>E-mail<input id="pg-admin-email" type="email" autocomplete="username" required></label>
    <label>Senha<input id="pg-admin-password" type="password" autocomplete="current-password" required></label>
    <button class="pg-admin-button" type="submit">ENTRAR NO PAINEL</button>
  </form>
  <div id="pg-admin-controls" hidden>
    <form class="pg-admin-form" id="pg-admin-schedule">
      <label>Disponibilizar o site em<input id="pg-available-at" type="datetime-local" required></label>
      <label>Início da estreia<input id="pg-premiere-at" type="datetime-local" required></label>
      <div class="pg-admin-actions">
        <button class="primary" type="submit">SALVAR HORÁRIOS</button>
        <button type="button" id="pg-enable">REATIVAR CONTROLE</button>
        <button type="button" id="pg-start-now">COMEÇAR AGORA</button>
        <button class="warn" type="button" id="pg-pause">PAUSAR ESTREIA</button>
      </div>
    </form>
    <button class="pg-admin-button" id="pg-admin-logout" type="button">SAIR DO PAINEL</button>
  </div>
  <p class="pg-admin-status" id="pg-admin-status" role="status"></p>
  <div class="pg-admin-help">O cronograma é global: qualquer alteração salva aqui será aplicada a todos os visitantes. O acesso de administrador precisa estar autorizado no banco de dados.</div>`;
document.body.append(adminDialog);

const state = { availableAt: null, premiereAt: null, enabled: true, pausedAt: null, serverNow: Date.now(), syncedAt: Date.now(), totalIntroMs: 0, events: [], lastEvent: -1, timer: null };
const pad = (n) => String(n).padStart(2, "0");
const serverNow = () => state.serverNow + (Date.now() - state.syncedAt);
const localInputValue = (iso) => {
  const d = new Date(iso);
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
};
const inputToIso = (value) => new Date(value).toISOString();

function buildIntroEvents() {
  let cursor = 0;
  let number = 0;
  const events = [];
  GROUPS.forEach((group, groupIndex) => {
    events.push({ type: "group", title: group.title, start: cursor, end: cursor + 1850, groupIndex });
    cursor += 1850;
    group.names.forEach((name) => {
      number += 1;
      events.push({ type: "name", title: group.title, name, number, total: GROUPS.reduce((sum, g) => sum + g.names.length, 0), start: cursor, end: cursor + 4000, groupIndex });
      cursor += 4000;
    });
    cursor += 520;
  });
  state.events = events;
  state.totalIntroMs = cursor;
}
buildIntroEvents();

function setLoading(message) { $("pg-loading").textContent = message; }
function toTimeParts(ms) {
  const seconds = Math.max(0, Math.floor(ms / 1000));
  return { days: Math.floor(seconds / 86400), hours: Math.floor((seconds % 86400) / 3600), minutes: Math.floor((seconds % 3600) / 60), seconds: seconds % 60 };
}
function updateCountdown(target) {
  const remaining = Math.max(0, target - serverNow());
  const t = toTimeParts(remaining);
  if (audioUnlocked && remaining > 0 && t.seconds !== lastTickSecond) {
    lastTickSecond = t.seconds;
    try { tickSound.currentTime = 0; tickSound.play().catch(() => {}); } catch (_) {}
  }
  $("pg-days").textContent = pad(t.days);
  $("pg-hours").textContent = pad(t.hours);
  $("pg-minutes").textContent = pad(t.minutes);
  $("pg-seconds").textContent = pad(t.seconds);
}
function showIntroEvent(event) {
  const content = $("pg-intro-content");
  content.classList.remove("show");
  void content.offsetWidth;
  $("pg-intro-overline").textContent = event.type === "group" ? "UM UNIVERSO. MUITAS HISTÓRIAS." : "PPO ESTÚDIOS APRESENTA";
  $("pg-intro-group").textContent = event.type === "group" ? event.title : event.title;
  $("pg-intro-name").textContent = event.type === "group" ? "" : event.name;
  $("pg-intro-index").textContent = event.type === "group" ? "UNIVERSOS PPO ESTÚDIOS" : `${pad(event.number)} / ${event.total}`;
  content.classList.add("show");
  if (event.type === "name" && audioUnlocked) {
    try { nameSound.currentTime = 0; nameSound.play().catch(() => {}); } catch (_) {}
  }
  const shock = $("pg-intro-shock");
  shock.classList.remove("flash");
  void shock.offsetWidth;
  shock.classList.add("flash");
}
function finishGate() {
  if (state.timer) clearInterval(state.timer);
  countdownMusic.pause(); nameSound.pause(); tickSound.pause();
  gate.remove();
  // O botão ⚡ permanece para que o administrador possa alterar um próximo horário.
}
function runIntro() {
  const elapsed = serverNow() - state.premiereAt;
  countdownMusic.pause(); countdownMusic.currentTime = 0;
  $("pg-main").style.display = "none";
  if (elapsed < 10000) {
    $("pg-blackout").classList.add("is-active");
    $("pg-intro").classList.remove("is-active");
    return;
  }
  $("pg-blackout").classList.remove("is-active");
  const introElapsed = elapsed - 10000;
  if (introElapsed >= state.totalIntroMs) { finishGate(); return; }
  $("pg-intro").classList.add("is-active");
  const eventIndex = state.events.findIndex((event) => introElapsed >= event.start && introElapsed < event.end);
  if (eventIndex < 0) return;
  if (eventIndex !== state.lastEvent) {
    state.lastEvent = eventIndex;
    showIntroEvent(state.events[eventIndex]);
  }
}
function renderPhase() {
  if (!state.availableAt || !state.premiereAt) return;
  const now = serverNow();
  if (!state.enabled) {
    $("pg-main").style.display = "";
    $("pg-intro").classList.remove("is-active");
    $("pg-kicker").textContent = "TRANSMISSÃO TEMPORARIAMENTE SUSPENSA";
    $("pg-heading").innerHTML = "A ESTREIA ESTÁ<br><em>EM PAUSA.</em>";
    $("pg-copy").textContent = "Aguarde novas informações da PPO Estúdios.";
    $("pg-countdown").style.display = "none";
    $("pg-meta").textContent = "CRONOGRAMA GLOBAL PAUSADO";
    setLoading("O administrador poderá reativar a transmissão.");
    return;
  }
  if (now < state.availableAt) {
    countdownMusic.pause();
    $("pg-blackout").classList.remove("is-active");
    $("pg-main").style.display = "";
    $("pg-intro").classList.remove("is-active");
    $("pg-kicker").textContent = "O PORTAL SERÁ ABERTO EM";
    $("pg-heading").innerHTML = "PREPARE-SE PARA<br><em>ENTRAR NA PPO.</em>";
    $("pg-copy").textContent = "O acesso ao site será liberado no horário anunciado. A estreia acontecerá às 17h.";
    $("pg-countdown").style.display = "flex";
    $("pg-meta").textContent = "ABERTURA DO ACESSO";
    updateCountdown(state.availableAt);
    setLoading("Aguardando a abertura oficial...");
    return;
  }
  if (now < state.premiereAt) {
    if (audioUnlocked) countdownMusic.play().catch(() => {});
    $("pg-blackout").classList.remove("is-active");
    $("pg-main").style.display = "";
    $("pg-intro").classList.remove("is-active");
    $("pg-kicker").textContent = "A ESTREIA GLOBAL COMEÇA EM";
    $("pg-heading").innerHTML = "A PRÓXIMA ERA<br><em>COMEÇA AQUI.</em>";
    $("pg-copy").textContent = "Todos os universos. Todos os heróis. Uma única estreia. Este contador é o mesmo para todos.";
    $("pg-countdown").style.display = "flex";
    $("pg-meta").textContent = "ESTREIA OFICIAL — 17:00 · HORÁRIO DE BRASÍLIA";
    updateCountdown(state.premiereAt);
    const duration = state.premiereAt - state.availableAt;
    const progress = duration > 0 ? Math.min(100, Math.max(0, ((now - state.availableAt) / duration) * 100)) : 0;
    $("pg-progress").style.width = `${progress}%`;
    setLoading("Sincronizado com o relógio oficial da PPO.");
    return;
  }
  runIntro();
}

async function loadSchedule() {
  setLoading("Conectando ao relógio oficial...");
  // Read the control row directly. This avoids PostgREST RPC schema-cache
  // failures for get_premiere_control() while keeping the global schedule in Supabase.
  const { data, error } = await supabase
    .from("premiere_control")
    .select("available_at,premiere_at,enabled,paused_at")
    .eq("id", 1)
    .maybeSingle();
  if (error || !data) {
    $("pg-kicker").textContent = "CONFIGURAÇÃO NECESSÁRIA";
    $("pg-heading").innerHTML = "A ESTREIA ESTÁ<br><em>QUASE PRONTA.</em>";
    $("pg-copy").textContent = "Não foi possível carregar o cronograma global. Confira a tabela premiere_control e as permissões de leitura no Supabase.";
    $("pg-countdown").style.display = "none";
    $("pg-meta").textContent = "AGUARDANDO CONEXÃO COM O BANCO";
    setLoading(error?.message || "A tabela premiere_control não possui o registro id = 1.");
    return false;
  }
  const row = { ...data, server_now: new Date().toISOString() };
  const nextAvailableAt = Date.parse(row.available_at);
  const nextPremiereAt = Date.parse(row.premiere_at);
  if (state.premiereAt !== nextPremiereAt || state.availableAt !== nextAvailableAt) state.lastEvent = -1;
  state.availableAt = nextAvailableAt;
  state.premiereAt = nextPremiereAt;
  state.enabled = row.enabled;
  state.pausedAt = row.paused_at ? Date.parse(row.paused_at) : null;
  state.serverNow = Date.parse(row.server_now);
  state.syncedAt = Date.now();
  renderPhase();
  if (!state.timer) state.timer = setInterval(renderPhase, 200);
  return true;
}

function setAdminStatus(message, isError = false) {
  $("pg-admin-status").textContent = message;
  $("pg-admin-status").style.color = isError ? "#ff9da9" : "#9dd4ff";
}
function openAdminDialog() {
  adminDialog.showModal();
  supabase.auth.getSession().then(({ data }) => {
    if (data.session) showAdminControls();
  });
}
function showAdminControls() {
  $("pg-admin-login").hidden = true;
  $("pg-admin-controls").hidden = false;
  if (state.availableAt) $("pg-available-at").value = localInputValue(new Date(state.availableAt).toISOString());
  if (state.premiereAt) $("pg-premiere-at").value = localInputValue(new Date(state.premiereAt).toISOString());
  setAdminStatus("Sessão autenticada. Ajuste os horários e salve para atualizar todos os visitantes.");
}

adminButton.addEventListener("click", openAdminDialog);
$("pg-admin-close").addEventListener("click", () => adminDialog.close());
$("pg-admin-login").addEventListener("submit", async (event) => {
  event.preventDefault();
  setAdminStatus("Verificando acesso...");
  const { error } = await supabase.auth.signInWithPassword({ email: $("pg-admin-email").value.trim(), password: $("pg-admin-password").value });
  if (error) { setAdminStatus(error.message, true); return; }
  showAdminControls();
});
$("pg-admin-schedule").addEventListener("submit", async (event) => {
  event.preventDefault();
  const available = new Date($("pg-available-at").value);
  const premiere = new Date($("pg-premiere-at").value);
  if (Number.isNaN(available.getTime()) || Number.isNaN(premiere.getTime()) || premiere <= available) {
    setAdminStatus("Confira os horários: a estreia precisa ser depois da liberação do site.", true); return;
  }
  setAdminStatus("Salvando cronograma global...");
  const { error } = await supabase.from("premiere_control").update({ available_at: available.toISOString(), premiere_at: premiere.toISOString(), enabled: true, paused_at: null }).eq("id", 1);
  if (error) { setAdminStatus(`${error.message} Confira se seu UUID foi autorizado no SQL.`, true); return; }
  await loadSchedule();
  showAdminControls();
  setAdminStatus("Horários atualizados! Todos os visitantes receberão o novo cronograma.");
});
async function updateEnabled(enabled) {
  setAdminStatus(enabled ? "Retomando cronograma..." : "Pausando transmissão...");
  let changes;
  if (!enabled) {
    changes = { enabled: false, paused_at: new Date(serverNow()).toISOString() };
  } else {
    const pausedDuration = state.pausedAt ? Math.max(0, serverNow() - state.pausedAt) : 0;
    changes = {
      enabled: true,
      paused_at: null,
      available_at: new Date(state.availableAt + pausedDuration).toISOString(),
      premiere_at: new Date(state.premiereAt + pausedDuration).toISOString()
    };
  }
  const { error } = await supabase.from("premiere_control").update(changes).eq("id", 1);
  if (error) { setAdminStatus(`${error.message} Confira se seu UUID foi autorizado no SQL.`, true); return; }
  await loadSchedule();
  setAdminStatus(enabled ? "Cronograma retomado. O tempo pausado foi compensado para todos." : "Estreia pausada globalmente.");
}
$("pg-enable").addEventListener("click", () => updateEnabled(true));
$("pg-pause").addEventListener("click", () => updateEnabled(false));
$("pg-start-now").addEventListener("click", async () => {
  setAdminStatus("Iniciando a estreia global...");
  const nowIso = new Date(serverNow()).toISOString();
  const { error } = await supabase.from("premiere_control").update({ available_at: nowIso, premiere_at: nowIso, enabled: true, paused_at: null }).eq("id", 1);
  if (error) { setAdminStatus(`${error.message} Confira se seu UUID foi autorizado no SQL.`, true); return; }
  await loadSchedule();
  setAdminStatus("Estreia iniciada globalmente.");
});
$("pg-admin-logout").addEventListener("click", async () => {
  await supabase.auth.signOut();
  $("pg-admin-controls").hidden = true;
  $("pg-admin-login").hidden = false;
  $("pg-admin-password").value = "";
  setAdminStatus("Você saiu do painel.");
});

loadSchedule();
setInterval(loadSchedule, 5000);
