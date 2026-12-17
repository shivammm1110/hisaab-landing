(function () {
  document.documentElement.classList.add("js-ready");

  const cfg = window.HISAAB_CONFIG || {
    appName: "Hisaab",
    version: "v1.0.0",
    apkSizeLabel: "19.3 MB · Android (arm64-v8a)",
    downloadUrl: "./downloads/hisaab.apk",
    downloadFileName: "Hisaab-v1.0.0.apk",
  };

  // Wire all Download App buttons cleanly from config.js
  const downloadBtns = document.querySelectorAll(".js-download-btn");
  const toast = document.getElementById("download-toast");
  const toastText = document.getElementById("download-toast-text");
  let toastTimer = null;

  function showDownloadToast() {
    if (!toast || !toastText) return;
    toastText.textContent = `${cfg.downloadFileName} (${cfg.apkSizeLabel}) started downloading.`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 5200);
  }

  downloadBtns.forEach((btn) => {
    btn.setAttribute("href", cfg.downloadUrl);
    btn.setAttribute("download", cfg.downloadFileName);
    btn.addEventListener("click", () => {
      showDownloadToast();
    });
  });

  document.querySelectorAll(".js-apk-meta").forEach((el) => {
    el.textContent = `${cfg.version} · ${cfg.apkSizeLabel}`;
  });
  document.querySelectorAll(".js-apk-version").forEach((el) => {
    el.textContent = cfg.version;
  });
  document.querySelectorAll(".js-apk-meta-short").forEach((el) => {
    el.textContent = `${cfg.downloadFileName} (${cfg.apkSizeLabel.split("·")[0].trim()})`;
  });

  // Mobile navigation drawer
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Animated GIF interactive spotlight switcher
  const DEMOS = {
    split: {
      gif: "./assets/gifs/split-modes-demo.gif",
      alt: "Animated demo showing Equal, Exact, Percentage, and Shares expense split modes in Hisaab",
      badge: "EXACT PAISE ENGINE",
      title: "Switch seamlessly across Equal, Exact, % & Shares",
      desc: "Every rupee is stored in integer paise so uneven amounts—like ₹1,000.01 split 50/30/20—distribute fairly down to the last paisa with ₹0.00 rounding drift.",
    },
    settlement: {
      gif: "./assets/gifs/settlement-confirm.gif",
      alt: "Animated demo showing sender requesting a settlement and recipient confirming receipt",
      badge: "RECIPIENT-VERIFIED WORKFLOW",
      title: "Zero accidental credits—only the receiver can confirm",
      desc: "The payer taps Send settlement, the receiver receives an instant notification to Confirm or Reject receipt, and both users' balances update atomically.",
    },
    analytics: {
      gif: "./assets/gifs/cashflow-analytics.gif",
      alt: "Animated demo showing Home net cashflow, spending donut breakdown, and 6-month trend bars",
      badge: "LIVE HOME ANALYTICS",
      title: "Track real cashflow with visual charts and CSV exports",
      desc: "Watch monthly net cashflow update live alongside spending category donuts and 6-month income/expense bar charts—with zero settlement double-counting.",
    },
  };

  const tabs = document.querySelectorAll(".demo-tab");
  const cards = document.querySelectorAll(".gif-card");
  const spotlightGif = document.getElementById("spotlight-gif");
  const spotlightBadge = document.getElementById("spotlight-badge");
  const spotlightTitle = document.getElementById("spotlight-title");
  const spotlightDesc = document.getElementById("spotlight-desc");

  function selectDemo(key) {
    const data = DEMOS[key];
    if (!data) return;

    if (spotlightGif) {
      spotlightGif.src = data.gif;
      spotlightGif.alt = data.alt;
    }
    if (spotlightBadge) spotlightBadge.textContent = data.badge;
    if (spotlightTitle) spotlightTitle.textContent = data.title;
    if (spotlightDesc) spotlightDesc.textContent = data.desc;

    tabs.forEach((tab) => {
      const isMatch = tab.dataset.demo === key;
      tab.classList.toggle("active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });
    cards.forEach((card) => {
      card.classList.toggle("active-card", card.dataset.demo === key);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => selectDemo(tab.dataset.demo));
  });
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      selectDemo(card.dataset.demo);
      const spotlight = document.getElementById("demo-spotlight");
      spotlight?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", () => {
      item.classList.toggle("open");
    });
  });

  // Scroll reveal animation
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
