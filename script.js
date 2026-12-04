(function () {
  "use strict";

  /* ------------------------------------------------------------------
     Settings you can edit
     ------------------------------------------------------------------ */

  // Club email: used for the contact link and membership applications.
  // Written in two parts so spam bots scanning the page don't pick it up.
  var MEMBERSHIP_EMAIL = ["moussamed06", "icloud.com"].join("@");

  // WhatsApp number for applications, digits only with country code.
  // Leave "" to hide the "Send on WhatsApp" button.
  var WHATSAPP_NUMBER = "22234001035";

  // Paste a Google Drive folder link for each archive category.
  // Leave "" to show "Coming soon".
  var ARCHIVE_LINKS = {
    publications: "",
    events: "",
    photographs: "",
    resources: ""
  };

  /* ------------------------------------------------------------------
     Translations
     ------------------------------------------------------------------ */
  var STORAGE_KEY = "mepc-lang";

  var dict = {
    en: {
      skip: "Skip to content",
      ariaPrimary: "Primary",
      ariaFooter: "Footer",
      ariaLang: "Language",
      ariaHome: "MEPC home",
      logoAlt: "MEPC logo",
      navHome: "Home",
      navAbout: "About Us",
      navWhat: "What We Do",
      navArchives: "Archives",
      navContact: "Contact",
      navJoin: "Join MEPC",
      heroLine1: "Powering knowledge.",
      heroLine2: "Inspiring Mauritania's next generation.",
      heroSupport: "Discover the Mauritanian Energy Pioneers Club — a student-led initiative at the University of Nouakchott bringing together curiosity, knowledge, and ambition to explore the future of energy.",
      heroCtaPrimary: "Become a member",
      heroCtaSecondary: "Learn about us",
      aboutTitle: "Who we are",
      aboutMeta: "University of Nouakchott, founded in 2026",
      aboutLead: "The Mauritanian Energy Pioneers Club (MEPC) is a student-led club at the University of Nouakchott.",
      aboutBody: "Our mission is to contribute to the development of Mauritania's energy sector and to promote sustainability. We bring together students who want to understand how energy works, what it means for our country, and how the next generation can help shape its future.",
      pillar1Title: "Curiosity",
      pillar1Body: "Asking how things work, and why they matter for our country.",
      pillar2Title: "Knowledge",
      pillar2Body: "Learning together, sharing what we understand, and building on it.",
      pillar3Title: "Ambition",
      pillar3Body: "Turning interest into ideas that can power a sustainable future.",
      leadTitle: "Leadership",
      founderName: "Moussa Mohamed Sid'Ahmed",
      founderRole: "Founder & President",
      boardTitle: "Board members",
      boardNote: "The board will be announced soon.",
      boardSlot: "Board member",
      whatTitle: "What we do",
      whatLead: "Four ways we learn, connect, and build together.",
      act1Title: "Workshops",
      act1Body: "Hands-on sessions where members learn the fundamentals of energy systems and sustainability.",
      act2Title: "Conferences",
      act2Body: "Talks and discussions that connect students with the people and ideas shaping Mauritania's energy sector.",
      act3Title: "Site visits",
      act3Body: "Visits to energy facilities to see how power is produced, distributed, and used.",
      act4Title: "Competitions",
      act4Body: "Challenges that invite members to design solutions to real energy and sustainability problems.",
      joinTitle: "Join MEPC",
      joinLead: "Fill in your details to apply for membership. You will need your University of Nouakchott student number.",
      joinNote: "Send it by email or WhatsApp: the app opens with your application written for you. Press send there to complete your request.",
      fName: "Full name",
      fEmail: "Email",
      fPhone: "Phone number",
      fUni: "University number",
      fUniHint: "The letter C followed by 5 digits, for example C31202.",
      fSubmitEmail: "Send by email",
      fSubmitWa: "Send on WhatsApp",
      errName: "Enter your full name.",
      errEmail: "Enter a valid email address, for example name@example.com.",
      errPhone: "Enter an 8-digit Mauritanian number, with or without +222.",
      errUni: "Enter C followed by 5 digits, for example C31202.",
      okStatus: "Your email app is opening with your application. Send the email to complete your request.",
      okStatusWa: "WhatsApp is opening with your application. Press send to complete your request.",
      fallbackText: "If nothing opened, copy your application and send it to",
      fallbackLabel: "Your application",
      copyBtn: "Copy application",
      copied: "Copied",
      mailSubject: "MEPC membership application",
      mailIntro: "Hello MEPC,\n\nI would like to join the Mauritanian Energy Pioneers Club.",
      archivesTitle: "Archives",
      archivesLead: "A home for our publications, events, photographs, and educational resources.",
      archPub: "Publications",
      archEvents: "Events",
      archPhotos: "Photographs",
      archResources: "Educational resources",
      soonStatus: "Coming soon",
      openDrive: "Open in Google Drive",
      contactTitle: "Contact",
      contactLead: "Reach the club directly by email, phone, or Facebook.",
      contactEmail: "Email",
      contactPhone: "Phone",
      contactLocation: "Location",
      contactLocationValue: "Nouakchott, Mauritania",
      contactSocial: "Social media",
      facebook: "Facebook",
      footerName: "Mauritanian Energy Pioneers Club",
      footerTag: "A student club at the University of Nouakchott, founded in 2026.",
      footerRights: "MEPC. All rights reserved."
    },
    ar: {
      skip: "انتقل إلى المحتوى",
      ariaPrimary: "القائمة الرئيسية",
      ariaFooter: "روابط التذييل",
      ariaLang: "اللغة",
      ariaHome: "الصفحة الرئيسية لـ MEPC",
      logoAlt: "شعار MEPC",
      navHome: "الرئيسية",
      navAbout: "من نحن",
      navWhat: "ماذا نفعل",
      navArchives: "الأرشيف",
      navContact: "تواصل معنا",
      navJoin: "انضم إلينا",
      heroLine1: "نُشغّل المعرفة.",
      heroLine2: "ونُلهم الجيل القادم في موريتانيا.",
      heroSupport: "اكتشف نادي رواد الطاقة الموريتانيين، مبادرة يقودها طلاب في جامعة نواكشوط، تجمع بين الفضول والمعرفة والطموح لاستكشاف مستقبل الطاقة.",
      heroCtaPrimary: "انضم إلى النادي",
      heroCtaSecondary: "تعرّف علينا",
      aboutTitle: "من نحن",
      aboutMeta: "جامعة نواكشوط، تأسس عام 2026",
      aboutLead: "نادي رواد الطاقة الموريتانيين (MEPC) نادٍ طلابي في جامعة نواكشوط يقوده الطلاب.",
      aboutBody: "مهمتنا المساهمة في تطوير قطاع الطاقة في موريتانيا وتعزيز الاستدامة. نجمع الطلاب الراغبين في فهم كيفية عمل الطاقة، وما تعنيه لبلدنا، وكيف يمكن للجيل القادم أن يساهم في تشكيل مستقبلها.",
      pillar1Title: "الفضول",
      pillar1Body: "أن نسأل كيف تعمل الأشياء، ولماذا تهم بلدنا.",
      pillar2Title: "المعرفة",
      pillar2Body: "أن نتعلم معاً، ونشارك ما نفهمه، ونبني عليه.",
      pillar3Title: "الطموح",
      pillar3Body: "أن نحوّل الاهتمام إلى أفكار تصنع مستقبلاً مستداماً.",
      leadTitle: "القيادة",
      founderName: "موسى محمد سيد أحمد",
      founderRole: "المؤسس والرئيس",
      boardTitle: "أعضاء المكتب",
      boardNote: "سيُعلن عن أعضاء المكتب قريباً.",
      boardSlot: "عضو المكتب",
      whatTitle: "ماذا نفعل",
      whatLead: "أربع طرق نتعلم ونتواصل ونبني من خلالها معاً.",
      act1Title: "ورش العمل",
      act1Body: "جلسات تطبيقية يتعلم فيها الأعضاء أساسيات أنظمة الطاقة والاستدامة.",
      act2Title: "المؤتمرات",
      act2Body: "محاضرات ونقاشات تربط الطلاب بالأشخاص والأفكار التي تصنع قطاع الطاقة في موريتانيا.",
      act3Title: "الزيارات الميدانية",
      act3Body: "زيارات إلى منشآت الطاقة للتعرف على كيفية إنتاج الكهرباء وتوزيعها واستخدامها.",
      act4Title: "المسابقات",
      act4Body: "تحديات تدعو الأعضاء إلى ابتكار حلول لمشكلات حقيقية في الطاقة والاستدامة.",
      joinTitle: "انضم إلى MEPC",
      joinLead: "املأ بياناتك لتقديم طلب العضوية. ستحتاج إلى رقمك الجامعي في جامعة نواكشوط.",
      joinNote: "أرسله عبر البريد الإلكتروني أو واتساب: يُفتح التطبيق وفيه طلبك مكتوباً. اضغط إرسال هناك لإتمام طلبك.",
      fName: "الاسم الكامل",
      fEmail: "البريد الإلكتروني",
      fPhone: "رقم الهاتف",
      fUni: "الرقم الجامعي",
      fUniHint: "الحرف C متبوعاً بخمسة أرقام، مثل C31202.",
      fSubmitEmail: "أرسل عبر البريد",
      fSubmitWa: "أرسل عبر واتساب",
      errName: "أدخل اسمك الكامل.",
      errEmail: "أدخل بريداً إلكترونياً صحيحاً، مثل name@example.com.",
      errPhone: "أدخل رقماً موريتانياً من 8 أرقام، مع +222 أو بدونه.",
      errUni: "أدخل الحرف C متبوعاً بخمسة أرقام، مثل C31202.",
      okStatus: "يُفتح الآن تطبيق البريد وفيه طلبك. أرسل الرسالة لإتمام طلبك.",
      okStatusWa: "يُفتح الآن واتساب وفيه طلبك. اضغط إرسال لإتمام طلبك.",
      fallbackText: "إذا لم يُفتح أي تطبيق، انسخ طلبك وأرسله إلى",
      fallbackLabel: "طلبك",
      copyBtn: "انسخ الطلب",
      copied: "تم النسخ",
      mailSubject: "طلب عضوية في نادي رواد الطاقة الموريتانيين",
      mailIntro: "مرحباً،\n\nأرغب في الانضمام إلى نادي رواد الطاقة الموريتانيين.",
      archivesTitle: "الأرشيف",
      archivesLead: "مساحة لمنشوراتنا وفعالياتنا وصورنا ومصادرنا التعليمية.",
      archPub: "المنشورات",
      archEvents: "الفعاليات",
      archPhotos: "الصور",
      archResources: "المصادر التعليمية",
      soonStatus: "قريباً",
      openDrive: "افتح في Google Drive",
      contactTitle: "تواصل معنا",
      contactLead: "تواصل مع النادي مباشرة عبر البريد الإلكتروني أو الهاتف أو فيسبوك.",
      contactEmail: "البريد الإلكتروني",
      contactPhone: "الهاتف",
      contactLocation: "الموقع",
      contactLocationValue: "نواكشوط، موريتانيا",
      contactSocial: "وسائل التواصل",
      facebook: "فيسبوك",
      footerName: "نادي رواد الطاقة الموريتانيين",
      footerTag: "نادٍ طلابي في جامعة نواكشوط، تأسس عام 2026.",
      footerRights: "MEPC. جميع الحقوق محفوظة."
    }
  };

  var html = document.documentElement;
  var currentLang = "en";

  function t(key) {
    return (dict[currentLang] && dict[currentLang][key]) || dict.en[key] || "";
  }

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }

  /* ------------------------------------------------------------------
     Archives: link tiles to Google Drive when a link is set
     ------------------------------------------------------------------ */
  function renderArchives() {
    document.querySelectorAll("[data-archive]").forEach(function (tile) {
      var url = ARCHIVE_LINKS[tile.getAttribute("data-archive")];
      var status = tile.querySelector(".status");
      if (url) {
        tile.setAttribute("href", url);
        tile.setAttribute("target", "_blank");
        tile.setAttribute("rel", "noopener noreferrer");
        if (status) status.textContent = t("openDrive");
      } else {
        tile.removeAttribute("href");
        if (status) status.textContent = t("soonStatus");
      }
    });
  }

  function setLanguage(lang) {
    if (!dict[lang]) lang = "en";
    currentLang = lang;
    var strings = dict[lang];

    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (strings[key] !== undefined) node.textContent = strings[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      var key = node.getAttribute("data-i18n-aria");
      if (strings[key] !== undefined) node.setAttribute("aria-label", strings[key]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (node) {
      var key = node.getAttribute("data-i18n-alt");
      if (strings[key] !== undefined) node.setAttribute("alt", strings[key]);
    });

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    var toggle = document.querySelector(".menu-toggle");
    if (toggle) toggle.setAttribute("aria-label", lang === "ar" ? "القائمة" : "Menu");

    document.title = lang === "ar"
      ? "نادي رواد الطاقة الموريتانيين — MEPC"
      : "MEPC — Mauritanian Energy Pioneers Club";

    renderArchives();
    refreshFormErrors();
    safeSet(STORAGE_KEY, lang);
  }

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  /* ------------------------------------------------------------------
     Membership form (no backend: prepares an email to the club)
     ------------------------------------------------------------------ */
  var form = document.getElementById("join-form");
  var statusEl = document.getElementById("form-status");
  var fallbackEl = document.getElementById("form-fallback");
  var fallbackText = document.getElementById("fallback-text");
  var copyBtn = document.getElementById("copy-btn");

  var lastChannel = "email";
  var waBtn = document.getElementById("wa-btn");
  if (waBtn && !WHATSAPP_NUMBER) waBtn.hidden = true;

  // Fill in the protected email links
  document.querySelectorAll(".js-email").forEach(function (a) {
    a.href = "mailto:" + MEMBERSHIP_EMAIL;
    a.textContent = MEMBERSHIP_EMAIL;
  });

  function clearStatus() {
    if (statusEl) statusEl.textContent = "";
    if (fallbackEl) fallbackEl.hidden = true;
  }

  var validators = {
    name: { err: "errName", test: function (v) { return v.trim().split(/\s+/).length >= 2 && v.trim().length >= 4; } },
    email: { err: "errEmail", test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
    phone: { err: "errPhone", test: function (v) { return /^(\+?222|00222)?[234]\d{7}$/.test(v.replace(/[\s.-]/g, "")); } },
    uni: { err: "errUni", test: function (v) { return /^C\d{5}$/.test(v.trim().toUpperCase()); } }
  };

  function checkField(input) {
    var rule = validators[input.name];
    if (!rule) return true;
    var ok = rule.test(input.value);
    var errEl = document.getElementById(input.id + "-err");
    input.setAttribute("aria-invalid", ok ? "false" : "true");
    if (errEl) errEl.textContent = ok ? "" : t(rule.err);
    return ok;
  }

  function refreshFormErrors() {
    if (!form) return;
    form.querySelectorAll("input[aria-invalid='true']").forEach(checkField);
    if (statusEl && statusEl.textContent) statusEl.textContent = t(lastChannel === "whatsapp" ? "okStatusWa" : "okStatus");
    if (copyBtn) copyBtn.textContent = t("copyBtn");
  }

  if (form) {
    var uniInput = form.elements.uni;
    uniInput.addEventListener("input", function () {
      var cleaned = uniInput.value.replace(/\s+/g, "").toUpperCase();
      if (cleaned !== uniInput.value) {
        var pos = Math.min(uniInput.selectionStart || cleaned.length, cleaned.length);
        uniInput.value = cleaned;
        try { uniInput.setSelectionRange(pos, pos); } catch (e) { /* ignore */ }
      }
    });

    form.querySelectorAll("input").forEach(function (input) {
      input.addEventListener("blur", function () {
        if (input.value) checkField(input);
      });
      input.addEventListener("input", function () {
        clearStatus();
        if (input.getAttribute("aria-invalid") === "true") checkField(input);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearStatus();
      var firstBad = null;
      form.querySelectorAll("input").forEach(function (input) {
        if (!checkField(input) && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); return; }

      var f = form.elements;
      var lines = [
        t("mailIntro"),
        "",
        t("fName") + ": " + f.name.value.trim(),
        t("fEmail") + ": " + f.email.value.trim(),
        t("fPhone") + ": " + f.phone.value.trim(),
        t("fUni") + ": " + f.uni.value.trim().toUpperCase()
      ];
      var message = t("mailSubject") + "\n\n" + lines.join("\n");
      lastChannel = (e.submitter && e.submitter.value === "whatsapp" && WHATSAPP_NUMBER) ? "whatsapp" : "email";

      // Always show the copyable text too, for visitors with neither app set up
      fallbackText.value = message;
      fallbackEl.hidden = false;

      if (lastChannel === "whatsapp") {
        statusEl.textContent = t("okStatusWa");
        var wa = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
        var win = window.open(wa, "_blank");
        if (win) { win.opener = null; } else { window.location.href = wa; }
      } else {
        statusEl.textContent = t("okStatus");
        window.location.href = "mailto:" + MEMBERSHIP_EMAIL +
          "?subject=" + encodeURIComponent(t("mailSubject")) +
          "&body=" + encodeURIComponent(lines.join("\n"));
      }
    });

    copyBtn.addEventListener("click", function () {
      function done() {
        copyBtn.textContent = t("copied");
        setTimeout(function () { copyBtn.textContent = t("copyBtn"); }, 2000);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(fallbackText.value).then(done, function () {
          fallbackText.select();
        });
      } else {
        fallbackText.select();
        try { if (document.execCommand("copy")) done(); } catch (err) { /* text stays selected */ }
      }
    });
  }

  /* ------------------------------------------------------------------
     Navigation
     ------------------------------------------------------------------ */
  var menuToggle = document.querySelector(".menu-toggle");
  var navLinks = document.getElementById("nav-links");

  function isMenuOpen() {
    return navLinks.classList.contains("is-open");
  }
  function closeMenu() {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isMenuOpen()) {
        closeMenu();
        menuToggle.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (isMenuOpen() && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });
  }

  var header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var linkMap = {};
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    linkMap[a.getAttribute("href").slice(1)] = a;
  });

  if ("IntersectionObserver" in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = linkMap[entry.target.id];
        if (link) link.classList.toggle("is-active", entry.isIntersecting);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["about", "what-we-do", "join", "archives", "contact"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------
     Vercel Web Analytics — loads only on the deployed site
     (enable Analytics for the project in the Vercel dashboard)
     ------------------------------------------------------------------ */
  var host = window.location.hostname;
  var isLocal = !host || host.indexOf(".") === -1 ||
    /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[)/.test(host) || /\.local$/.test(host);
  if (/^https?:$/.test(window.location.protocol) && !isLocal) {
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    var va = document.createElement("script");
    va.defer = true;
    va.src = "/_vercel/insights/script.js";
    document.head.appendChild(va);
  }

  setLanguage(safeGet(STORAGE_KEY) === "ar" ? "ar" : "en");
})();
