
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./supabase-config.js";

const $ = (id) => document.getElementById(id);

const supabaseConfigured =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("SEU-PROJETO") &&
  SUPABASE_ANON_KEY.length > 30 &&
  !SUPABASE_ANON_KEY.includes("SUA-CHAVE");

const supabase = supabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;

// ========================================
// CATÁLOGO PPO ESTÚDIOS
// ========================================

const TITLES = [
  {
    slug: "pedro-prime-origens",
    name: "PEDRO PRIME: ORIGENS",
    type: "SÉRIE",
    tagline: "O INÍCIO DE UM LEGADO",
    description: "A história que dá início ao universo de Pedro Prime."
  },
  {
    slug: "ditador-jp-a-verdade",
    name: "DITADOR JP: A VERDADE",
    type: "FILME",
    tagline: "A VERDADE SERÁ REVELADA",
    description: "Uma produção do universo cinematográfico PPO Estúdios."
  },
  {
    slug: "a-origem-de-jan-exe",
    name: "A ORIGEM DE JAN.EXE",
    type: "FILME",
    tagline: "TODA ORIGEM TEM UM SEGREDO",
    description: "Descubra uma nova história do universo PPO."
  },
  {
    slug: "marcos-a-era-de-aetherion",
    name: "MARCOS: A ERA DE AETHERION",
    type: "FILME",
    tagline: "UMA NOVA ERA COMEÇA",
    description: "Uma aventura extraordinária em um universo de possibilidades."
  },
  {
    slug: "sir-barnabe-o-pato-dourado",
    name: "SIR BARNABÉ: O PATO DOURADO",
    type: "SÉRIE",
    tagline: "O BLEFE MAIS VALIOSO",
    description: "Sir Barnabé chega com humor, negócios e grandes jogadas."
  },
  {
    slug: "os-novos-herois",
    name: "OS NOVOS HERÓIS DA PPO ESTÚDIOS",
    type: "FILME",
    tagline: "O FUTURO TEM NOVOS HERÓIS",
    description: "Uma nova geração está pronta para assumir seu lugar."
  },
  {
    slug: "the-superheroes-a-origem-de-tudo",
    name: "THE SUPERHEROES: A ORIGEM DE TUDO",
    type: "FILME",
    tagline: "ANTES DE TODOS",
    description: "Conheça o começo de uma história muito maior."
  },
  {
    slug: "ruckus-o-guardiao-das-mares",
    name: "RUCKUS: O GUARDIÃO DAS MARÉS",
    type: "SÉRIE",
    tagline: "O DESTINO ESTÁ NAS MARÉS",
    description: "Uma aventura pelas profundezas e pelos mistérios do oceano."
  },
  {
    slug: "marcos-a-era-de-aetherion-2",
    name: "MARCOS: A ERA DE AETHERION 2",
    type: "FILME",
    tagline: "A SAGA CONTINUA",
    description: "O próximo capítulo de Aetherion."
  },
  {
    slug: "helix-galactic-guardians",
    name: "THE HELIX GALACTIC GUARDIANS: OS PRIMEIROS GUARDIÕES",
    type: "FILME",
    tagline: "A PROTEÇÃO DA GALÁXIA COMEÇA",
    description: "A origem dos primeiros guardiões galácticos."
  }
];

// ========================================
// ESTADO DA APLICAÇÃO
// ========================================

let currentUser = null;
let profiles = [];
let activeProfile = null;
let editingProfileId = null;
let toastTimer = null;

// ========================================
// AVISOS E TELAS
// ========================================

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

function showScreen(id) {
  [
    "auth-screen",
    "profiles-screen",
    "profile-editor-screen",
    "streaming-app"
  ].forEach((screenId) => {
    const screen = $(screenId);
    if (screen) {
      screen.classList.toggle("is-hidden", screenId !== id);
    }
  });
}

function setBusy(form, busy) {
  const button = form.querySelector('button[type="submit"]');
  if (!button) return;

  button.disabled = busy;

  if (!button.dataset.originalText) {
    button.dataset.originalText = button.textContent;
  }

  button.textContent = busy
    ? "AGUARDE..."
    : button.dataset.originalText;
}

function requireSupabase() {
  if (!supabase) {
    showToast(
      "Configure a URL e a chave pública do Supabase em supabase-config.js."
    );
    return false;
  }

  return true;
}

function setAuthMode(signup) {
  $("login-form").classList.toggle("is-hidden", signup);
  $("signup-form").classList.toggle("is-hidden", !signup);

  $("auth-title").textContent = signup
    ? "Crie sua conta"
    : "Entre na PPO";

  $("auth-copy").textContent = signup
    ? "Crie seu acesso para entrar no universo PPO."
    : "Acesse seu espaço no universo cinematográfico PPO.";

  $("auth-switch").textContent = signup
    ? "Já tem conta? Entrar"
    : "Ainda não tem conta? Criar conta";

  $("forgot-password").classList.toggle("is-hidden", signup);
}

// CORREÇÃO: alternância correta entre login e cadastro.
$("auth-switch").addEventListener("click", () => {
  const signupIsHidden =
    $("signup-form").classList.contains("is-hidden");

  setAuthMode(signupIsHidden);
});

// ========================================
// SEGURANÇA DE TEXTO
// ========================================

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// ========================================
// CATÁLOGO E CARTAZES
// ========================================

function renderPosters(targetId, items) {
  const target = $(targetId);
  if (!target) return;

  if (!items.length) {
    target.innerHTML =
      '<div class="empty-state">Nenhum título encontrado.</div>';
    return;
  }

  target.innerHTML = items.map((item) => `
    <article
      class="poster-card"
      tabindex="0"
      role="button"
      data-slug="${item.slug}"
      aria-label="Ver ${escapeHTML(item.name)}"
    >
      <img
        class="poster-image"
        src="assets/posters/${item.slug}.svg"
        alt="Cartaz de ${escapeHTML(item.name)}"
        loading="lazy"
      >
      <p class="poster-name">${escapeHTML(item.name)}</p>
      <p class="poster-meta">${item.type} · PPO ESTÚDIOS</p>
    </article>
  `).join("");
}

function renderCatalog(filter = "") {
  const query = filter.trim().toLocaleLowerCase("pt-BR");

  const filtered = TITLES.filter((title) =>
    `${title.name} ${title.type}`
      .toLocaleLowerCase("pt-BR")
      .includes(query)
  );

  renderPosters("all-titles", filtered);

  renderPosters(
    "series-titles",
    filtered.filter((title) => title.type === "SÉRIE")
  );

  renderPosters(
    "movie-titles",
    filtered.filter((title) => title.type === "FILME")
  );
}

function openTitle(slug) {
  const item = TITLES.find((title) => title.slug === slug);
  if (!item) return;

  $("dialog-title").textContent = item.name;
  $("dialog-description").textContent = item.description;
  $("dialog-type").textContent =
    `${item.type} • ${item.tagline}`;

  $("title-dialog").showModal();
}

document.addEventListener("click", (event) => {
  const card = event.target.closest(".poster-card");

  if (card) {
    openTitle(card.dataset.slug);
  }
});

document.addEventListener("keydown", (event) => {
  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target.matches(".poster-card")
  ) {
    event.preventDefault();
    openTitle(event.target.dataset.slug);
  }
});

// ========================================
// LOGIN
// ========================================

$("login-form").addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!requireSupabase()) return;

  const form = event.currentTarget;

  const email = $("login-email").value.trim();
  const password = $("login-password").value;

  setBusy(form, true);

  try {
    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password
      });

    if (error) {
      showToast(error.message);
      return;
    }

    currentUser = data.user;
    await loadProfiles();

  } catch (error) {
    showToast("Erro ao entrar: " + error.message);

  } finally {
    setBusy(form, false);
  }
});

// ========================================
// CRIAR CONTA
// ========================================

$("signup-form").addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!requireSupabase()) return;

  const form = event.currentTarget;

  const email = $("signup-email").value.trim();
  const password = $("signup-password").value;
  const confirmation = $("signup-confirm").value;

  if (password.length < 8) {
    showToast("A senha precisa ter pelo menos 8 caracteres.");
    return;
  }

  if (password !== confirmation) {
    showToast("As senhas não coincidem.");
    return;
  }

  setBusy(form, true);

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo:
          window.location.origin + window.location.pathname
      }
    });

    if (error) {
      showToast("Não foi possível criar a conta: " + error.message);
      return;
    }

    if (data.session && data.user) {
      currentUser = data.user;
      showToast("Conta criada com sucesso!");
      await loadProfiles();
    } else {
      $("login-email").value = email;

      $("login-password").value = "";
      $("signup-password").value = "";
      $("signup-confirm").value = "";

      setAuthMode(false);

      showToast(
        "Conta criada! Confira seu e-mail para confirmar o cadastro."
      );
    }

  } catch (error) {
    showToast("Erro ao criar conta: " + error.message);

  } finally {
    setBusy(form, false);
  }
});

// ========================================
// RECUPERAÇÃO DE SENHA
// ========================================

$("forgot-password").addEventListener("click", async () => {
  if (!requireSupabase()) return;

  const email = $("login-email").value.trim();

  if (!email) {
    showToast("Digite seu e-mail primeiro.");
    return;
  }

  try {
    const { error } =
      await supabase.auth.resetPasswordForEmail(email, {
        redirectTo:
          window.location.origin + window.location.pathname
      });

    if (error) {
      showToast(error.message);
    } else {
      showToast(
        "Se o e-mail estiver cadastrado, você receberá as instruções."
      );
    }

  } catch (error) {
    showToast("Erro na recuperação: " + error.message);
  }
});

// ========================================
// PERFIS
// ========================================

async function loadProfiles() {
  if (!currentUser || !supabase) return;

  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, name, language, birth_date, created_at")
      .eq("user_id", currentUser.id)
      .order("created_at", { ascending: true });

    if (error) {
      showToast(
        "Não foi possível carregar os perfis: " + error.message
      );
      return;
    }

    profiles = data || [];

    renderProfiles();
    showScreen("profiles-screen");

  } catch (error) {
    showToast("Erro ao carregar perfis: " + error.message);
  }
}

function languageLabel(code) {
  return ({
    "pt-BR": "Português",
    en: "English",
    es: "Español"
  })[code] || code;
}

function renderProfiles() {
  const list = $("profiles-list");

  list.innerHTML = profiles.map((profile) => `
    <button
      class="profile-card"
      type="button"
      data-profile-id="${profile.id}"
    >
      <span class="avatar">
        ${escapeHTML(
          profile.name.trim().charAt(0).toLocaleUpperCase("pt-BR")
        )}
      </span>
      <strong>${escapeHTML(profile.name)}</strong>
      <small>${escapeHTML(languageLabel(profile.language))}</small>
    </button>
  `).join("") + `
    <button class="profile-card" type="button" id="new-profile-card">
      <span class="avatar add">＋</span>
      <strong>Adicionar perfil</strong>
      <small>Criar novo perfil</small>
    </button>
  `;

  list.querySelectorAll("[data-profile-id]").forEach((button) => {
    button.addEventListener("click", () => {
      selectProfile(button.dataset.profileId);
    });
  });

  $("new-profile-card").addEventListener("click", () => {
    openProfileEditor();
  });
}

function selectProfile(id) {
  activeProfile = profiles.find((profile) => profile.id === id);

  if (!activeProfile) return;

  $("profile-label").textContent = activeProfile.name;

  $("profile-initial").textContent =
    activeProfile.name.trim()
      .charAt(0)
      .toLocaleUpperCase("pt-BR");

  renderCatalog();
  showScreen("streaming-app");
}

function openProfileEditor(profile = null) {
  editingProfileId = profile?.id || null;

  $("profile-editor-title").textContent =
    profile ? "Editar perfil" : "Criar perfil";

  $("profile-name").value = profile?.name || "";
  $("profile-language").value = profile?.language || "pt-BR";
  $("profile-birthday").value = profile?.birth_date || "";

  $("delete-profile").classList.toggle("is-hidden", !profile);

  showScreen("profile-editor-screen");
}

$("add-profile").addEventListener("click", () => {
  openProfileEditor();
});

$("profile-button").addEventListener("click", () => {
  if (!activeProfile) return;

  openProfileEditor(activeProfile);
});

$("cancel-profile").addEventListener("click", () => {
  if (activeProfile) {
    showScreen("streaming-app");
  } else {
    showScreen("profiles-screen");
  }
});

// ========================================
// SALVAR PERFIL
// ========================================

$("profile-form").addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!requireSupabase() || !currentUser) return;

  const payload = {
    user_id: currentUser.id,
    name: $("profile-name").value.trim(),
    language: $("profile-language").value,
    birth_date: $("profile-birthday").value
  };

  if (!payload.name || !payload.birth_date) {
    showToast("Preencha todos os campos.");
    return;
  }

  const form = event.currentTarget;
  setBusy(form, true);

  try {
    const request = editingProfileId
      ? supabase
          .from("profiles")
          .update(payload)
          .eq("id", editingProfileId)
          .eq("user_id", currentUser.id)
      : supabase
          .from("profiles")
          .insert(payload);

    const { error } = await request;

    if (error) {
      showToast("Não foi possível salvar: " + error.message);
      return;
    }

    showToast("Perfil salvo com sucesso!");

    activeProfile = null;
    await loadProfiles();

  } catch (error) {
    showToast("Erro ao salvar perfil: " + error.message);

  } finally {
    setBusy(form, false);
  }
});

// ========================================
// EXCLUIR PERFIL
// ========================================

$("delete-profile").addEventListener("click", async () => {
  if (!editingProfileId || !supabase || !currentUser) return;

  if (!confirm("Tem certeza de que deseja excluir este perfil?")) {
    return;
  }

  try {
    const { error } = await supabase
      .from("profiles")
      .delete()
      .eq("id", editingProfileId)
      .eq("user_id", currentUser.id);

    if (error) {
      showToast("Não foi possível excluir: " + error.message);
      return;
    }

    activeProfile = null;
    editingProfileId = null;

    showToast("Perfil excluído.");

    await loadProfiles();

  } catch (error) {
    showToast("Erro ao excluir perfil: " + error.message);
  }
});

// ========================================
// SAIR DA CONTA
// ========================================

$("sign-out").addEventListener("click", async () => {
  if (!supabase) return;

  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      showToast(error.message);
      return;
    }

    currentUser = null;
    profiles = [];
    activeProfile = null;

    showScreen("auth-screen");
    setAuthMode(false);

    showToast("Você saiu da sua conta.");

  } catch (error) {
    showToast("Erro ao sair: " + error.message);
  }
});

// ========================================
// PESQUISA
// ========================================

$("search-button").addEventListener("click", () => {
  const panel = $("search-panel");

  panel.classList.toggle("is-hidden");

  if (!panel.classList.contains("is-hidden")) {
    $("catalog-search").focus();
  }
});

$("catalog-search").addEventListener("input", (event) => {
  renderCatalog(event.target.value);
});

$("clear-search").addEventListener("click", () => {
  $("catalog-search").value = "";
  renderCatalog();
  $("catalog-search").focus();
});

// ========================================
// ANO DO RODAPÉ
// ========================================

$("year").textContent = new Date().getFullYear();

// ========================================
// INICIALIZAÇÃO
// ========================================

async function boot() {
  renderCatalog();

  if (!supabase) {
    showScreen("auth-screen");
    setAuthMode(false);

    showToast(
      "Configure o Supabase para ativar contas e perfis."
    );

    return;
  }

  try {
    const {
      data: { session },
      error
    } = await supabase.auth.getSession();

    if (error) {
      showScreen("auth-screen");
      showToast(error.message);
      return;
    }

    if (session?.user) {
      currentUser = session.user;
      await loadProfiles();
    } else {
      showScreen("auth-screen");
      setAuthMode(false);
    }

    supabase.auth.onAuthStateChange((_event, sessionNow) => {
      currentUser = sessionNow?.user || null;

      if (!currentUser) {
        profiles = [];
        activeProfile = null;
        showScreen("auth-screen");
        setAuthMode(false);
      }
    });

  } catch (error) {
    showScreen("auth-screen");
    showToast("Erro ao iniciar a PPO: " + error.message);
  }
}

// ========================================
// ANIMAÇÃO DE ABERTURA
// ========================================

const splash = $("splash");

window.addEventListener("load", () => {
  setTimeout(() => {
    if (!splash) return;

    splash.classList.add("splash-out");
    splash.style.opacity = "0";

    setTimeout(() => splash.remove(), 750);
  }, 1400);
});

boot();
const bgMusic = document.getElementById("bg-music");

if (bgMusic) {
  bgMusic.volume = 0.25;
  bgMusic.loop = false;

  document.addEventListener("click", function startMusic() {
    bgMusic.play().catch(error => {
      console.log("Não foi possível iniciar a música:", error);
    });

    document.removeEventListener("click", startMusic);
  }, { once: true });
}
bgMusic.volume = 0.25;
bgMusic.loop = false;bgMusic.play().catch(error => {
  console.log("Aguardando interação do usuário.");
});