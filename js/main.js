(function () {
  "use strict";

  // ===== i18n =====
  const translations = {
    en: {
      nav: { why: "Why", features: "Features", architecture: "Architecture", demo: "Demo", integrations: "Integrations", community: "Community" },
      navActions: { star: "Star", getStarted: "Get Started", toggleMenu: "Toggle menu" },
      hero: {
        badge: "Open source on GitHub",
        title1: "Catch what ",
        titleHighlight: "AI missed",
        title2: "in your code",
        subtitle: "AI Security Platform — Shield code audit + Spear authorized penetration testing. Detect vulnerabilities from AI-generated code to production runtime.",
        install: "Install DeepSec",
        seeAction: "See it in action",
        highlightRealtime: "Real-time IDE diagnostics",
        highlightLayers: "L1 / L2 / L3 layered detection",
        highlightPlatforms: "VSCode + JetBrains + CLI",
        highlightSecrets: "Secrets & hallucination detection"
      },
      trust: { label: "Works where you code", vscode: "VSCode", jetbrains: "JetBrains", node: "Node.js 22 LTS", rust: "Rust LSP", docker: "Docker Ready" },
      stats: { latency: "L1 detection latency", layers: "Detection layers", integrations: "Editor & platform integrations", opensource: "Open source core" },
      problem: {
        eyebrow: "Why DeepSec?",
        title: "AI coding assistants are fast — but they make dangerous mistakes",
        desc: "DeepSec Shield catches those mistakes as you type, before they reach production.",
        hallucinatedTitle: "Hallucinated packages",
        hallucinatedDesc: "AI invents plausible npm, PyPI, Cargo, Go, and Maven package names. DeepSec Shield verifies them against registries before you install.",
        secretsTitle: "Hardcoded secrets",
        secretsDesc: "API keys, tokens, and credentials left in source are caught with provider-specific signatures and entropy scoring.",
        configTitle: "Unsafe configurations",
        configDesc: "Debug mode, wildcard CORS, disabled TLS, and weak password hashing are flagged with mechanical quick fixes.",
        patternsTitle: "Insecure AI patterns",
        patternsDesc: "Injection, XSS, SSRF, path traversal, and unsafe redirects are detected by L2 AST analysis and L3 semantic checks."
      },
      terminal: {
        eyebrow: "Live Scan",
        title: "Watch it ",
        titleHighlight: "work",
        desc: "A real DeepSec CLI scan, replayed line by line.",
        header: "deepsec-cli",
        command: "deepsec scan src/ --fail-on high",
        output1: "Scanning 42 files across 3 layers...",
        output2: "L1 complete — 2 secrets, 1 hallucinated package",
        output3: "L2 complete — 1 XSS pattern in renderPreview.ts",
        output4: "L3 complete — missing auth check on /api/upload",
        output5: "Found 5 issues (2 high, 3 medium)",
        output6: "Saved to findings.db",
        output7: "Exit code 1 — blocking merge"
      },
      features: {
        eyebrow: "Key Features",
        title: "Security that fits ",
        titleHighlight: "your workflow",
        desc: "From IDE autocomplete to CI pipelines, DeepSec Shield layers security checks where AI-generated code actually lives.",
        vscodeTitle: "VSCode Extension",
        vscodeDesc: "Real-time diagnostics with a findings sidebar, quick fixes, and edit-time scanning.",
        jetbrainsTitle: "JetBrains Plugin",
        jetbrainsDesc: "Bundled LSP server for JetBrains 2025.2+ IDEs with matching diagnostics and code actions.",
        l1Title: "L1 Hallucination Detector",
        l1Desc: "Instant package checks across 5 registries, Java class imports, hardcoded secrets, and 31 AI error patterns.",
        l2Title: "L2 Tree-sitter SAST",
        l2Desc: "JS/TS/Python/Java injection, XSS, SSRF, deserialization, redirects, and info leakage detection.",
        cliTitle: "CLI Scanner",
        cliDesc: "Local and CI usage with JSON, SARIF, and Markdown output. Docker-ready for any pipeline.",
        dashboardTitle: "Team Dashboard",
        dashboardDesc: "Deployable dashboard with developer risk, compliance evidence, trend views, and audit logs."
      },
      architecture: {
        eyebrow: "Architecture",
        title: "Three layers",
        titleHighlight: " of defense, one smooth experience",
        desc: "DeepSec Shield runs fast local checks first, then escalates to deeper static and semantic analysis only when needed.",
        editor: "Editor / IDE",
        editorSub: "VSCode · JetBrains · Any LSP Client",
        lsp: "DeepSec LSP",
        lspSub: "Node / Rust",
        layerL1: "L1",
        layerL2: "L2",
        layerL3: "L3",
        layerSpeed1: "< 50 ms",
        layerSpeed2: "< 2 s",
        layerSpeed3: "< 5 s",
        findingsDb: "SQLite findings.db",
        registries: "npm / PyPI / Cargo / Go / Maven",
        tableLayer: "Layer",
        tableWhat: "What",
        tableSpeed: "Speed",
        tableHow: "How",
        l1What: "Hallucinated packages, secrets, config, AI patterns",
        l1Speed: "< 50 ms",
        l1How: "Regex + entropy + seed catalog",
        l2What: "SQL injection, XSS, SSRF, path traversal, etc.",
        l2Speed: "< 2 s",
        l2How: "Tree-sitter WASM AST analysis",
        l3What: "Missing auth/rate-limit/validation, semantic gaps",
        l3Speed: "< 5 s",
        l3How: "LLM + local heuristics"
      },
      demo: {
        eyebrow: "Demo",
        title: "See DeepSec in ",
        titleHighlight: "your editor",
        titleRest: "",
        desc: "From the first keystroke to the final commit, DeepSec Shield keeps unsafe AI-generated code out of production.",
        videoLabel: "Watch the 14-second CLI demo",
        realtimeTitle: "Real-time diagnostics",
        realtimeDesc: "Issues surface instantly as you edit, with severity indicators and rule IDs.",
        hoverTitle: "Hover for details",
        hoverDesc: "Rich tooltips explain why a package is suspicious and suggest verified alternatives.",
        quickfixTitle: "Quick Fix menu",
        quickfixDesc: "Apply safe mechanical fixes — read secrets from env, swap unsafe calls, ignore false positives.",
        problemsTitle: "Problems panel",
        problemsDesc: "All findings across your workspace in one place, ready for review and batch action."
      },
      integrations: {
        eyebrow: "Integrations",
        title: "Install DeepSec ",
        titleHighlight: "anywhere",
        titleRest: " you ship code",
        desc: "One scanner, many surfaces. Plug it into your editor, terminal, container pipeline, or GitHub workflow.",
        tabVscode: "VSCode",
        tabJetbrains: "JetBrains",
        tabCli: "CLI",
        tabDocker: "Docker",
        tabGithub: "GitHub Action",
        vscodeTitle: "VSCode",
        vscodeLink: "Open in VSCode Marketplace →",
        jetbrainsTitle: "JetBrains",
        jetbrainsLink: "Open in JetBrains Marketplace →",
        cliTitle: "CLI",
        dockerTitle: "Docker",
        githubLabel: "Add to .github/workflows/deepsec.yml",
        copy: "Copy",
        copied: "Copied"
      },
      community: {
        eyebrow: "Community",
        title: "Join the ",
        titleHighlight: "DeepSec Community",
        desc: "Connect with developers, contribute to the project, and get support from the community.",
        chatTitle: "Join Our Chat",
        chatDesc: "Connect with other DeepSec users and developers in real-time.",
        chatQrDesc: "Scan the QR code to join the community chat",
        devTitle: "Developer Group",
        devDesc: "Discuss development, contribute code, and shape the future of DeepSec.",
        devQrDesc: "Scan the QR code to join the developer group",
        contributeTitle: "Contribute to DeepSec",
        contributeDesc: "Help improve DeepSec by reporting issues, suggesting features, or submitting pull requests.",
        reportIssues: "Report Issues",
        contributeCode: "Contribute Code"
      },
      footer: {
        brand: "AI Security Platform — Shield code audit + Spear authorized penetration testing. Catch what AI missed. Penetrate what others can't.",
        product: "Product",
        resources: "Resources",
        community: "Community",
        legal: "Legal",
        features: "Features",
        architecture: "Architecture",
        demo: "Demo",
        communityLink: "Community",
        documentation: "Documentation",
        cliRef: "CLI Reference",
        configuration: "Configuration",
        githubAction: "GitHub Action",
        github: "GitHub",
        issues: "Issues",
        discussions: "Discussions",
        license: "MIT License",
        bottom1: "© 2026 DeepSec contributors. MIT License.",
        bottom2: "Built with care for developers who ship secure AI-generated code."
      },
      modal: { close: "Close", screenshotAlt: "Screenshot" },
      toast: { copied: "Copied to clipboard", failed: "Copy failed" }
    },
    zh: {
      nav: { why: "为什么", features: "功能", architecture: "架构", demo: "演示", integrations: "集成", community: "社区" },
      navActions: { star: "Star", getStarted: "开始使用", toggleMenu: "切换菜单" },
      hero: {
        badge: "在 GitHub 上开源",
        title1: "捕捉 ",
        titleHighlight: "AI 遗漏",
        title2: "的代码风险",
        subtitle: "AI 安全平台 — Shield 代码审计 + Spear 授权渗透测试。从 AI 生成代码到生产运行时，全面检测漏洞。",
        install: "安装 DeepSec",
        seeAction: "观看演示",
        highlightRealtime: "实时 IDE 诊断",
        highlightLayers: "L1 / L2 / L3 分层检测",
        highlightPlatforms: "VSCode + JetBrains + CLI",
        highlightSecrets: "密钥与幻觉依赖检测"
      },
      trust: { label: "在你编码的地方工作", vscode: "VSCode", jetbrains: "JetBrains", node: "Node.js 22 LTS", rust: "Rust LSP", docker: "Docker 就绪" },
      stats: { latency: "L1 检测延迟", layers: "检测层级", integrations: "编辑器与平台集成", opensource: "开源核心" },
      problem: {
        eyebrow: "为什么选择 DeepSec？",
        title: "AI 编程助手很快——但也会犯下危险的错误",
        desc: "DeepSec Shield 在你输入时捕获这些错误，避免它们进入生产环境。",
        hallucinatedTitle: "幻觉依赖包",
        hallucinatedDesc: "AI 会编造看似真实的 npm、PyPI、Cargo、Go 和 Maven 包名。DeepSec Shield 会在你安装前对照注册表验证。",
        secretsTitle: "硬编码密钥",
        secretsDesc: "通过供应商特定签名和熵值评分，捕获源代码中遗留的 API 密钥、令牌和凭证。",
        configTitle: "不安全配置",
        configDesc: "调试模式、通配符 CORS、禁用 TLS 和弱密码哈希都会被标记，并提供自动快速修复。",
        patternsTitle: "不安全 AI 模式",
        patternsDesc: "通过 L2 AST 分析和 L3 语义检查，检测注入、XSS、SSRF、路径遍历和不安全重定向。"
      },
      terminal: {
        eyebrow: "实时扫描",
        title: "看它",
        titleHighlight: "运行",
        desc: "一次真实的 DeepSec CLI 扫描，逐行回放。",
        header: "deepsec-cli",
        command: "deepsec scan src/ --fail-on high",
        output1: "正在扫描 3 层中的 42 个文件...",
        output2: "L1 完成 — 2 个密钥，1 个幻觉依赖包",
        output3: "L2 完成 — renderPreview.ts 中存在 1 个 XSS 模式",
        output4: "L3 完成 — /api/upload 缺少鉴权检查",
        output5: "发现 5 个问题（2 个高危，3 个中危）",
        output6: "已保存到 findings.db",
        output7: "退出码 1 — 阻止合并"
      },
      features: {
        eyebrow: "核心功能",
        title: "融入",
        titleHighlight: "你的工作流",
        desc: "从 IDE 自动补全到 CI 流水线，DeepSec Shield 在 AI 生成代码实际存在的地方分层进行安全检查。",
        vscodeTitle: "VSCode 扩展",
        vscodeDesc: "实时诊断，附带问题侧边栏、快速修复和编辑时扫描。",
        jetbrainsTitle: "JetBrains 插件",
        jetbrainsDesc: "为 JetBrains 2025.2+ IDE  bundled LSP 服务器，提供一致的诊断和代码操作。",
        l1Title: "L1 幻觉依赖检测器",
        l1Desc: "跨 5 个注册表即时检查包、Java 类导入、硬编码密钥和 31 种 AI 错误模式。",
        l2Title: "L2 Tree-sitter SAST",
        l2Desc: "检测 JS/TS/Python/Java 注入、XSS、SSRF、反序列化、重定向和信息泄露。",
        cliTitle: "CLI 扫描器",
        cliDesc: "支持本地和 CI 使用，输出 JSON、SARIF 和 Markdown。支持 Docker，可接入任意流水线。",
        dashboardTitle: "团队面板",
        dashboardDesc: "可部署的面板，包含开发者风险、合规证据、趋势视图和审计日志。"
      },
      architecture: {
        eyebrow: "架构",
        title: "三层防御",
        titleHighlight: "，一种流畅体验",
        desc: "DeepSec Shield 首先运行快速的本地检查，仅在需要时升级到更深入的静态和语义分析。",
        editor: "编辑器 / IDE",
        editorSub: "VSCode · JetBrains · 任意 LSP 客户端",
        lsp: "DeepSec LSP",
        lspSub: "Node / Rust",
        layerL1: "L1",
        layerL2: "L2",
        layerL3: "L3",
        layerSpeed1: "< 50 毫秒",
        layerSpeed2: "< 2 秒",
        layerSpeed3: "< 5 秒",
        findingsDb: "SQLite findings.db",
        registries: "npm / PyPI / Cargo / Go / Maven",
        tableLayer: "层级",
        tableWhat: "检测内容",
        tableSpeed: "速度",
        tableHow: "实现方式",
        l1What: "幻觉依赖包、密钥、配置、AI 模式",
        l1Speed: "< 50 毫秒",
        l1How: "正则 + 熵值 + 种子目录",
        l2What: "SQL 注入、XSS、SSRF、路径遍历等",
        l2Speed: "< 2 秒",
        l2How: "Tree-sitter WASM AST 分析",
        l3What: "缺失鉴权/限流/校验、语义漏洞",
        l3Speed: "< 5 秒",
        l3How: "LLM + 本地启发式规则"
      },
      demo: {
        eyebrow: "演示",
        title: "在",
        titleHighlight: "你的编辑器",
        titleRest: "中查看 DeepSec",
        desc: "从第一次按键到最终提交，DeepSec Shield 始终阻止不安全的 AI 生成代码进入生产环境。",
        videoLabel: "观看 14 秒 CLI 演示",
        realtimeTitle: "实时诊断",
        realtimeDesc: "编辑时问题立即浮现，带有严重级别指示和规则 ID。",
        hoverTitle: "悬停查看详情",
        hoverDesc: "丰富的工具提示解释为什么某个包可疑，并建议已验证的替代方案。",
        quickfixTitle: "快速修复菜单",
        quickfixDesc: "应用安全的自动修复——从环境变量读取密钥、替换不安全调用、忽略误报。",
        problemsTitle: "问题面板",
        problemsDesc: "工作区中所有发现集中展示，便于审查和批量处理。"
      },
      integrations: {
        eyebrow: "集成",
        title: "在",
        titleHighlight: "任何",
        titleRest: "你交付代码的地方安装 DeepSec",
        desc: "一个扫描器，多平台接入。把它插入编辑器、终端、容器流水线或 GitHub 工作流。",
        tabVscode: "VSCode",
        tabJetbrains: "JetBrains",
        tabCli: "CLI",
        tabDocker: "Docker",
        tabGithub: "GitHub Action",
        vscodeTitle: "VSCode",
        vscodeLink: "在 VSCode Marketplace 中打开 →",
        jetbrainsTitle: "JetBrains",
        jetbrainsLink: "在 JetBrains Marketplace 中打开 →",
        cliTitle: "CLI",
        dockerTitle: "Docker",
        githubLabel: "添加到 .github/workflows/deepsec.yml",
        copy: "复制",
        copied: "已复制"
      },
      community: {
        eyebrow: "社区",
        title: "加入",
        titleHighlight: "DeepSec 社区",
        desc: "与开发者交流、为项目贡献力量，并从社区获得支持。",
        chatTitle: "加入交流群",
        chatDesc: "与其他 DeepSec 用户和开发者实时交流。",
        chatQrDesc: "扫描二维码加入社区交流群",
        devTitle: "开发者群组",
        devDesc: "讨论开发、贡献代码，共同塑造 DeepSec 的未来。",
        devQrDesc: "扫描二维码加入开发者群组",
        contributeTitle: "为 DeepSec 做贡献",
        contributeDesc: "通过报告问题、提出功能建议或提交 Pull Request 来帮助改进 DeepSec。",
        reportIssues: "报告问题",
        contributeCode: "贡献代码"
      },
      footer: {
        brand: "AI 安全平台 — Shield 代码审计 + Spear 授权渗透测试。捕捉 AI 遗漏的问题。渗透他人无法渗透的目标。",
        product: "产品",
        resources: "资源",
        community: "社区",
        legal: "法律",
        features: "功能",
        architecture: "架构",
        demo: "演示",
        communityLink: "社区",
        documentation: "文档",
        cliRef: "CLI 参考",
        configuration: "配置",
        githubAction: "GitHub Action",
        github: "GitHub",
        issues: "Issues",
        discussions: "Discussions",
        license: "MIT 许可证",
        bottom1: "© 2026 DeepSec 贡献者。MIT 许可证。",
        bottom2: "为交付安全 AI 生成代码的开发者精心打造。"
      },
      modal: { close: "关闭", screenshotAlt: "截图" },
      toast: { copied: "已复制到剪贴板", failed: "复制失败" }
    }
  };

  const supportedLangs = ["en", "zh"];

  function detectLang() {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const chinaTimezones = [
      "Asia/Shanghai",
      "Asia/Beijing",
      "Asia/Chongqing",
      "Asia/Harbin",
      "Asia/Kashgar",
      "Asia/Urumqi"
    ];
    if (chinaTimezones.indexOf(tz) !== -1) return "zh";

    const navLang = navigator.language || navigator.userLanguage || "";
    if (navLang.toLowerCase().indexOf("zh") === 0) return "zh";

    return "en";
  }

  let currentLang = localStorage.getItem("deepsec-lang");
  if (!currentLang || !supportedLangs.includes(currentLang)) {
    currentLang = detectLang();
    localStorage.setItem("deepsec-lang", currentLang);
  }

  function getTranslation(key) {
    const parts = key.split(".");
    let value = translations[currentLang];
    for (let i = 0; i < parts.length; i++) {
      if (value == null) return undefined;
      value = value[parts[i]];
    }
    return value;
  }

  function translatePage() {
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const value = getTranslation(key);
      if (value === undefined) return;
      if (el.hasAttribute("placeholder")) {
        el.setAttribute("placeholder", value);
      } else if (el.hasAttribute("aria-label") && (el.tagName === "BUTTON" || el.tagName === "A")) {
        el.setAttribute("aria-label", value);
      } else {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      const value = getTranslation(key);
      if (value !== undefined) el.setAttribute("alt", value);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      const value = getTranslation(key);
      if (value !== undefined) el.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      const value = getTranslation(key);
      if (value !== undefined) el.setAttribute("title", value);
    });

    const langToggle = document.getElementById("langToggle");
    const langToggleMobile = document.getElementById("langToggleMobile");
    if (langToggle) langToggle.textContent = currentLang === "zh" ? "EN" : "中文";
    if (langToggleMobile) langToggleMobile.textContent = currentLang === "zh" ? "EN" : "中文";

    // Update dynamic content that has already rendered
    updateDynamicContent();
  }

  function setLanguage(lang) {
    if (!supportedLangs.includes(lang)) return;
    currentLang = lang;
    localStorage.setItem("deepsec-lang", lang);
    translatePage();
  }

  function toggleLanguage() {
    setLanguage(currentLang === "en" ? "zh" : "en");
  }

  // ===== Elements =====
  const navbar = document.getElementById("navbar");
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a[href^="#"]');
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  const copyButtons = document.querySelectorAll(".copy-btn");
  const screenshotCards = document.querySelectorAll(".screenshot-card");
  const videoCard = document.getElementById("videoCard");
  const imageModal = document.getElementById("imageModal");
  const videoModal = document.getElementById("videoModal");
  const modalImage = document.getElementById("modalImage");
  const modalVideo = document.getElementById("modalVideo");
  const modalClose = document.getElementById("modalClose");
  const videoClose = document.getElementById("videoClose");
  const toast = document.getElementById("toast");
  const langToggle = document.getElementById("langToggle");
  const langToggleMobile = document.getElementById("langToggleMobile");

  // Navbar scroll effect
  function handleScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  mobileToggle.addEventListener("click", function () {
    mobileMenu.classList.toggle("open");
    const isOpen = mobileMenu.classList.contains("open");
    mobileToggle.setAttribute("aria-expanded", isOpen);
  });

  // Language toggle
  if (langToggle) {
    langToggle.addEventListener("click", function (e) {
      e.preventDefault();
      toggleLanguage();
    });
  }
  if (langToggleMobile) {
    langToggleMobile.addEventListener("click", function (e) {
      e.preventDefault();
      toggleLanguage();
      mobileMenu.classList.remove("open");
      mobileToggle.setAttribute("aria-expanded", "false");
    });
  }

  // Smooth scroll for anchor links
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const target = document.querySelector(targetId);
      if (target) {
        mobileMenu.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Tab switching
  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const tab = this.getAttribute("data-tab");

      tabButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      tabPanels.forEach(function (p) {
        p.classList.remove("active");
      });

      this.classList.add("active");
      const panel = document.querySelector('.tab-panel[data-panel="' + tab + '"]');
      if (panel) {
        panel.classList.add("active");
      }
    });
  });

  // Copy to clipboard
  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const code = this.getAttribute("data-code");
      navigator.clipboard
        .writeText(code)
        .then(function () {
          showToast(getTranslation("toast.copied") || "Copied to clipboard");
          btn.classList.add("copied");
          btn.textContent = getTranslation("integrations.copied") || "Copied";
          setTimeout(function () {
            btn.classList.remove("copied");
            btn.textContent = getTranslation("integrations.copy") || "Copy";
          }, 2000);
        })
        .catch(function () {
          showToast(getTranslation("toast.failed") || "Copy failed");
        });
    });
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(function () {
      toast.classList.remove("show");
    }, 2000);
  }

  // Screenshot lightbox
  screenshotCards.forEach(function (card) {
    card.addEventListener("click", function () {
      const imgSrc = this.getAttribute("data-img");
      modalImage.setAttribute("src", imgSrc);
      imageModal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  modalClose.addEventListener("click", closeImageModal);
  imageModal.addEventListener("click", function (e) {
    if (e.target === imageModal) closeImageModal();
  });

  function closeImageModal() {
    imageModal.classList.remove("open");
    modalImage.setAttribute("src", "");
    document.body.style.overflow = "";
  }

  // Video modal
  videoCard.addEventListener("click", function () {
    videoModal.classList.add("open");
    modalVideo.play();
    document.body.style.overflow = "hidden";
  });

  videoClose.addEventListener("click", closeVideoModal);
  videoModal.addEventListener("click", function (e) {
    if (e.target === videoModal) closeVideoModal();
  });

  function closeVideoModal() {
    videoModal.classList.remove("open");
    modalVideo.pause();
    modalVideo.currentTime = 0;
    document.body.style.overflow = "";
  }

  // Close modals with Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeImageModal();
      closeVideoModal();
    }
  });

  // Scroll reveal animations
  const revealElements = document.querySelectorAll(
    ".section-header, .card, .arch-diagram, .arch-table, .video-card, .screenshot-card, .tabs, .community-card, .arch-box, .arch-layer, .stat-item, .terminal-window, .contribute-section"
  );

  revealElements.forEach(function (el) {
    el.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  // Stats counter animation
  const statNumbers = document.querySelectorAll(".stat-number");
  const statsObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-target"), 10);
          const suffix = el.getAttribute("data-suffix") || "";
          const duration = 1500;
          const startTime = performance.now();

          function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(ease * target);
            el.textContent = current + suffix;
            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              el.textContent = target + suffix;
            }
          }
          requestAnimationFrame(update);
          statsObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(function (el) {
    statsObserver.observe(el);
  });

  // Live terminal demo
  const typedCommand = document.getElementById("typedCommand");
  const terminalOutput = document.getElementById("terminalOutput");
  const terminalCursor = document.getElementById("terminalCursor");
  let terminalStarted = false;

  function getTerminalLines() {
    return [
      { text: getTranslation("terminal.output1"), delay: 300, className: "info" },
      { text: getTranslation("terminal.output2"), delay: 900, className: "warning" },
      { text: getTranslation("terminal.output3"), delay: 1700, className: "error" },
      { text: getTranslation("terminal.output4"), delay: 2600, className: "warning" },
      { text: "", delay: 3400, className: "" },
      { text: getTranslation("terminal.output5"), delay: 3600, className: "error" },
      { text: getTranslation("terminal.output6"), delay: 4000, className: "success" },
      { text: getTranslation("terminal.output7"), delay: 4400, className: "info" }
    ];
  }

  function startTerminal() {
    if (terminalStarted) return;
    terminalStarted = true;

    const command = getTranslation("terminal.command");
    const outputLines = getTerminalLines();

    // Reset
    typedCommand.textContent = "";
    terminalOutput.innerHTML = "";
    terminalCursor.style.display = "inline";

    let charIndex = 0;
    function typeChar() {
      if (charIndex < command.length) {
        typedCommand.textContent += command.charAt(charIndex);
        charIndex++;
        setTimeout(typeChar, 60);
      } else {
        terminalCursor.style.display = "none";
        showOutput();
      }
    }

    function showOutput() {
      outputLines.forEach(function (line) {
        setTimeout(function () {
          if (!line.text) {
            const spacer = document.createElement("div");
            spacer.style.height = "0.5rem";
            terminalOutput.appendChild(spacer);
            return;
          }
          const div = document.createElement("div");
          div.className = "terminal-output-line " + line.className;
          div.textContent = line.text;
          terminalOutput.appendChild(div);
        }, line.delay);
      });
    }

    setTimeout(typeChar, 400);
  }

  if (typedCommand && terminalOutput) {
    const terminalObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            terminalObserver.unobserve(entry.target);
            startTerminal();
          }
        });
      },
      { threshold: 0.5 }
    );

    terminalObserver.observe(typedCommand);
  }

  function updateDynamicContent() {
    // Update copy buttons that are not in "copied" state
    copyButtons.forEach(function (btn) {
      if (!btn.classList.contains("copied")) {
        btn.textContent = getTranslation("integrations.copy") || "Copy";
      }
    });

    // Update terminal command if not started yet
    if (typedCommand && !terminalStarted) {
      typedCommand.textContent = "";
    }
  }

  // Initialize language
  translatePage();
})();
