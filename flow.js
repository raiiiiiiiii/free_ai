(() => {
  const DEST = "https://dl.new/pricing";
  const STORE_KEY = "anya_dlnew_unlock_v1";
  const AVATAR_FALLBACK = "https://pbs.twimg.com/profile_images/2132736984997339136/rOobtGpK_400x400.jpg";
  const POST_RE = /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x|twitter)\.com\/anya_yfa7\/status\/\d+(?:[/?#].*)?$/i;

  const $ = (id) => document.getElementById(id);

  const I18N = {
    en: {
      brandSub: "curated drops · @anya_yfa7",
      language: "Language",
      liveDrop: "LIVE DROP · VERIFIED BY @ANYA_YFA7",
      h1Lead: "Free AI Coding",
      h1Accent: "10M Tokens/Week.",
      lede: "Run Claude Code, OpenCode, or Cline on DeepSeek, Kimi, and GLM. Free 10M tokens/week, no card required.",
      check1: "Paste any @anya_yfa7 post link",
      check2: "Follow @anya_yfa7 on X",
      check3: "Open dl.new pricing page",
      stepOf: "STEP {n} OF 3",
      step1Eyebrow: "Step 1",
      step1Title: "Paste a @anya_yfa7 post link",
      step1Copy: "Any public post from @anya_yfa7 works. Copy the link on X, then paste it here.",
      paste: "Paste",
      continue: "Continue →",
      step2Eyebrow: "Step 2",
      step2Title: "Follow @anya_yfa7 on X",
      step2Copy: "Open Anya’s profile, tap Follow, then come back to unlock the dl.new pricing page.",
      bioTag: "AI Tools & Free Drops",
      followCta: "Follow @anya_yfa7 on X",
      followedCta: "I followed, unlock link →",
      step3Eyebrow: "Step 3",
      step3Title: "Your drop is unlocked",
      step3Copy: "This opens the official dl.new pricing page (Free 10M tokens/week, no card required).",
      verified: "Verified drop",
      openLink: "Open dl.new ↗",
      copyLink: "Copy link",
      back: "← Back",
      footer: "Curated with care by Anya · @anya_yfa7",
      linkOk: "Post link accepted.",
      linkBad: "Paste a @anya_yfa7 post link, like x.com/anya_yfa7/status/123.",
      linkEmpty: "Paste a @anya_yfa7 post link first.",
      pasteHelp: "Clipboard access is blocked. Paste with Ctrl/⌘ + V.",
      followHint: "Tap Follow, then confirm below.",
      followNeed: "Tap Follow @anya_yfa7 on X first.",
      copied: "dl.new link copied.",
      copyFail: "Could not copy. Long-press the button or copy the URL manually.",
    },
    es: {
      brandSub: "drops curados · @anya_yfa7",
      language: "Idioma",
      liveDrop: "DROP EN VIVO · VERIFICADO POR @ANYA_YFA7",
      h1Lead: "Programación IA gratis",
      h1Accent: "10M tokens/semana.",
      lede: "Usa Claude Code, OpenCode o Cline con DeepSeek, Kimi y GLM. 10M tokens/semana gratis, sin tarjeta.",
      check1: "Pega cualquier enlace de un post de @anya_yfa7",
      check2: "Sigue a @anya_yfa7 en X",
      check3: "Abre la página de precios de dl.new",
      stepOf: "PASO {n} DE 3",
      step1Eyebrow: "Paso 1",
      step1Title: "Pega un enlace de un post de @anya_yfa7",
      step1Copy: "Sirve cualquier post público de @anya_yfa7. Copia el enlace en X y pégalo aquí.",
      paste: "Pegar",
      continue: "Continuar →",
      step2Eyebrow: "Paso 2",
      step2Title: "Sigue a @anya_yfa7 en X",
      step2Copy: "Abre el perfil de Anya, pulsa Seguir y vuelve para desbloquear la página de precios de dl.new.",
      bioTag: "Herramientas de IA y drops gratis",
      followCta: "Seguir a @anya_yfa7 en X",
      followedCta: "Ya seguí, desbloquear enlace →",
      step3Eyebrow: "Paso 3",
      step3Title: "Tu drop está desbloqueado",
      step3Copy: "Esto abre la página oficial de precios de dl.new (10M tokens/semana gratis, sin tarjeta).",
      verified: "Drop verificado",
      openLink: "Abrir dl.new ↗",
      copyLink: "Copiar enlace",
      back: "← Atrás",
      footer: "Curado con cariño por Anya · @anya_yfa7",
      linkOk: "Enlace del post aceptado.",
      linkBad: "Pega un enlace de un post de @anya_yfa7, como x.com/anya_yfa7/status/123.",
      linkEmpty: "Primero pega un enlace de un post de @anya_yfa7.",
      pasteHelp: "El portapapeles está bloqueado. Pega con Ctrl/⌘ + V.",
      followHint: "Pulsa Seguir y luego confirma abajo.",
      followNeed: "Primero pulsa Seguir a @anya_yfa7 en X.",
      copied: "Enlace de dl.new copiado.",
      copyFail: "No se pudo copiar. Mantén pulsado o copia la URL a mano.",
    },
    fr: {
      brandSub: "drops sélectionnés · @anya_yfa7",
      language: "Langue",
      liveDrop: "DROP EN DIRECT · VÉRIFIÉ PAR @ANYA_YFA7",
      h1Lead: "Code IA gratuit",
      h1Accent: "10M tokens/semaine.",
      lede: "Lancez Claude Code, OpenCode ou Cline sur DeepSeek, Kimi et GLM. 10M tokens/semaine gratuits, sans carte.",
      check1: "Collez n’importe quel lien de post @anya_yfa7",
      check2: "Suivez @anya_yfa7 sur X",
      check3: "Ouvrez la page tarifs dl.new",
      stepOf: "ÉTAPE {n} SUR 3",
      step1Eyebrow: "Étape 1",
      step1Title: "Collez un lien de post @anya_yfa7",
      step1Copy: "N’importe quel post public de @anya_yfa7 fonctionne. Copiez le lien sur X, puis collez-le ici.",
      paste: "Coller",
      continue: "Continuer →",
      step2Eyebrow: "Étape 2",
      step2Title: "Suivez @anya_yfa7 sur X",
      step2Copy: "Ouvrez le profil d’Anya, appuyez sur Suivre, puis revenez pour débloquer la page tarifs dl.new.",
      bioTag: "Outils IA et drops gratuits",
      followCta: "Suivre @anya_yfa7 sur X",
      followedCta: "J’ai suivi, débloquer le lien →",
      step3Eyebrow: "Étape 3",
      step3Title: "Votre drop est débloqué",
      step3Copy: "Ceci ouvre la page officielle des tarifs dl.new (10M tokens/semaine gratuits, sans carte).",
      verified: "Drop vérifié",
      openLink: "Ouvrir dl.new ↗",
      copyLink: "Copier le lien",
      back: "← Retour",
      footer: "Sélectionné avec soin par Anya · @anya_yfa7",
      linkOk: "Lien du post accepté.",
      linkBad: "Collez un lien de post @anya_yfa7, comme x.com/anya_yfa7/status/123.",
      linkEmpty: "Collez d’abord un lien de post @anya_yfa7.",
      pasteHelp: "Le presse-papiers est bloqué. Collez avec Ctrl/⌘ + V.",
      followHint: "Appuyez sur Suivre, puis confirmez ci-dessous.",
      followNeed: "Appuyez d’abord sur Suivre @anya_yfa7 sur X.",
      copied: "Lien dl.new copié.",
      copyFail: "Impossible de copier. Appuyez longuement ou copiez l’URL à la main.",
    },
    ur: {
      brandSub: "curated drops · @anya_yfa7",
      language: "Zaban",
      liveDrop: "LIVE DROP · @ANYA_YFA7 NE VERIFY KIYA",
      h1Lead: "Free AI Coding",
      h1Accent: "10M Tokens/Week.",
      lede: "Claude Code, OpenCode, ya Cline ko DeepSeek, Kimi, aur GLM par chalayein. Free 10M tokens/week, card ki zaroorat nahi.",
      check1: "@anya_yfa7 ki koi bhi post ka link paste karein",
      check2: "X par @anya_yfa7 ko follow karein",
      check3: "dl.new pricing page kholen",
      stepOf: "STEP {n} OF 3",
      step1Eyebrow: "Step 1",
      step1Title: "@anya_yfa7 post ka link paste karein",
      step1Copy: "@anya_yfa7 ki koi bhi public post chal jayegi. X se link copy karke yahan paste karein.",
      paste: "Paste",
      continue: "Continue →",
      step2Eyebrow: "Step 2",
      step2Title: "X par @anya_yfa7 ko follow karein",
      step2Copy: "Anya ki profile kholen, Follow dabayein, phir dl.new pricing page unlock karne ke liye wapas aayein.",
      bioTag: "AI Tools & Free Drops",
      followCta: "X par @anya_yfa7 ko follow karein",
      followedCta: "Follow kar liya, link unlock karein →",
      step3Eyebrow: "Step 3",
      step3Title: "Aapka drop unlock ho gaya",
      step3Copy: "Yeh official dl.new pricing page kholta hai (Free 10M tokens/week, card ki zaroorat nahi).",
      verified: "Verified drop",
      openLink: "dl.new kholen ↗",
      copyLink: "Link copy karein",
      back: "← Wapas",
      footer: "Anya ne pyaar se curate kiya · @anya_yfa7",
      linkOk: "Post link accept ho gaya.",
      linkBad: "@anya_yfa7 post ka link paste karein, jaise x.com/anya_yfa7/status/123.",
      linkEmpty: "Pehle @anya_yfa7 post ka link paste karein.",
      pasteHelp: "Clipboard block hai. Ctrl/⌘ + V se paste karein.",
      followHint: "Follow dabayein, phir neeche confirm karein.",
      followNeed: "Pehle X par @anya_yfa7 ko follow karein.",
      copied: "dl.new link copy ho gaya.",
      copyFail: "Copy nahi ho saka. URL manually copy karein.",
    },
  };

  const state = {
    lang: "en",
    url: "",
    linkOk: false,
    followStarted: false,
    followed: false,
    unlocked: false,
    step: 1,
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;

  function storeGet() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    } catch (err) {
      return null;
    }
  }

  function storeSet() {
    try {
      localStorage.setItem(
        STORE_KEY,
        JSON.stringify({
          lang: state.lang,
          url: state.url,
          followStarted: state.followStarted,
          followed: state.followed,
          unlocked: state.unlocked,
          step: state.step,
        })
      );
    } catch (err) {
      /* private mode */
    }
  }

  function setFeedback(id, text, kind) {
    const el = $(id);
    el.textContent = text || "";
    el.className = "feedback" + (kind ? " " + kind : "");
  }

  function isValidPost(value) {
    return POST_RE.test(String(value || "").trim());
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === "ur" ? "ur-Latn" : state.lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key) node.textContent = t(key);
    });
    $("lang").value = state.lang;
    $("stepKicker").textContent = t("stepOf").replace("{n}", String(state.step));
    $("postUrl").setAttribute("aria-label", t("step1Title"));
  }

  function renderChecklist() {
    const flags = [state.linkOk, state.followed, state.unlocked];
    ["check1", "check2", "check3"].forEach((id, index) => {
      const item = $(id);
      item.classList.toggle("is-done", flags[index]);
      item.classList.toggle("is-current", state.step === index + 1 && !flags[index]);
    });
  }

  function renderSteps() {
    [1, 2, 3].forEach((n) => {
      $("step" + n).hidden = state.step !== n;
    });
    $("progressFill").style.width = state.step === 1 ? "33.33%" : state.step === 2 ? "66.66%" : "100%";
    $("followedBtn").classList.toggle("is-hidden", !(state.followStarted || state.followed));
    $("card").classList.toggle("is-unlocked", state.unlocked);
    applyI18n();
    renderChecklist();
  }

  function validateLink(showEmpty) {
    state.url = $("postUrl").value.trim();
    if (!state.url) {
      state.linkOk = false;
      setFeedback("linkFeedback", showEmpty ? t("linkEmpty") : "", showEmpty ? "bad" : "");
      storeSet();
      renderChecklist();
      return false;
    }
    state.linkOk = isValidPost(state.url);
    setFeedback("linkFeedback", state.linkOk ? t("linkOk") : t("linkBad"), state.linkOk ? "ok" : "bad");
    storeSet();
    renderChecklist();
    return state.linkOk;
  }

  function goTo(step) {
    state.step = step;
    storeSet();
    renderSteps();
  }

  function unlock() {
    state.followed = true;
    state.unlocked = true;
    setFeedback("followFeedback", "", "");
    goTo(3);
  }

  document.querySelectorAll(".js-avatar").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.src !== AVATAR_FALLBACK) img.src = AVATAR_FALLBACK;
    });
  });

  $("lang").addEventListener("change", () => {
    state.lang = $("lang").value in I18N ? $("lang").value : "en";
    storeSet();
    applyI18n();
    if ($("postUrl").value.trim()) validateLink(false);
  });

  $("postUrl").addEventListener("input", () => validateLink(false));

  $("pasteBtn").addEventListener("click", async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) $("postUrl").value = text.trim();
      validateLink(true);
    } catch (err) {
      $("postUrl").focus();
      setFeedback("linkFeedback", t("pasteHelp"), "");
    }
  });

  $("continueBtn").addEventListener("click", () => {
    if (!validateLink(true)) return;
    goTo(2);
  });

  $("followBtn").addEventListener("click", () => {
    state.followStarted = true;
    storeSet();
    $("followedBtn").classList.remove("is-hidden");
    setFeedback("followFeedback", t("followHint"), "");
  });

  $("followedBtn").addEventListener("click", () => {
    if (!state.followStarted && !state.followed) {
      setFeedback("followFeedback", t("followNeed"), "bad");
      return;
    }
    unlock();
  });

  $("backFrom2").addEventListener("click", () => goTo(1));
  $("backFrom3").addEventListener("click", () => goTo(2));

  $("copyBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(DEST);
      setFeedback("copyFeedback", t("copied"), "ok");
    } catch (err) {
      setFeedback("copyFeedback", t("copyFail"), "bad");
    }
  });

  const saved = storeGet();
  if (saved && typeof saved === "object") {
    state.lang = saved.lang in I18N ? saved.lang : "en";
    state.url = typeof saved.url === "string" ? saved.url : "";
    state.followStarted = Boolean(saved.followStarted);
    state.followed = Boolean(saved.followed);
    state.unlocked = Boolean(saved.unlocked);
    $("postUrl").value = state.url;
    state.linkOk = isValidPost(state.url);
    if (state.unlocked && state.linkOk && state.followed) {
      state.step = 3;
    } else if (state.linkOk) {
      state.step = saved.step === 2 || saved.step === 3 ? 2 : 1;
    } else {
      state.step = 1;
      state.unlocked = false;
    }
    if (state.url) validateLink(false);
  }

  renderSteps();
})();
