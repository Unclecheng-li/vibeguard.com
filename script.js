/* ============================================================
   DeepSec — Interactive layer
   Custom cursor · WebGL background · terminal typing ·
   i18n (EN/中文) · GitHub live stats · scroll FX
   ============================================================ */
(function () {
  'use strict';

  /* ============ Custom Cursor ============ */
  var dot = document.getElementById('cursorDot');
  var outline = document.getElementById('cursorOutline');
  var mouseX = -100, mouseY = -100, outX = -100, outY = -100;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (dot) dot.style.transform = 'translate(' + (mouseX - 4) + 'px,' + (mouseY - 4) + 'px)';
  });

  (function animateCursor() {
    outX += (mouseX - outX) * 0.16;
    outY += (mouseY - outY) * 0.16;
    if (outline) outline.style.transform = 'translate(' + (outX - 18) + 'px,' + (outY - 18) + 'px)';
    requestAnimationFrame(animateCursor);
  })();

  document.querySelectorAll('a, button, .cmd-chip, .holo-card, .tag, .qr-card').forEach(function (el) {
    el.addEventListener('mouseenter', function () { if (outline) outline.classList.add('cursor-hover'); });
    el.addEventListener('mouseleave', function () { if (outline) outline.classList.remove('cursor-hover'); });
  });

  /* ============ Scroll Progress + Header ============ */
  var progress = document.getElementById('scrollProgress');
  var header = document.getElementById('siteHeader');

  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    if (progress) progress.style.width = pct + '%';
    if (header) header.classList.toggle('scrolled', h.scrollTop > 10);
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ============ Mobile Menu ============ */
  var mobileToggle = document.getElementById('mobileToggle');
  var mobileMenu = document.getElementById('mobileMenu');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', function () {
      mobileMenu.classList.toggle('open');
      var icon = mobileToggle.querySelector('i');
      if (icon) icon.className = mobileMenu.classList.contains('open') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        var icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  /* ============ Toast + Copy ============ */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast() {
    if (!toast) return;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1800);
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showToast).catch(showToast);
    } else {
      var ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) { /* noop */ }
      document.body.removeChild(ta);
      showToast();
    }
  }
  document.querySelectorAll('[data-copy]').forEach(function (el) {
    el.addEventListener('click', function () { copyText(el.getAttribute('data-copy')); });
  });

  /* ============ Count-up on View ============ */
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var start = null;
    var duration = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var countObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach(function (el) { countObserver.observe(el); });

  /* ============ Reveal on Scroll ============ */
  var revealSelectors = '.section-header, .holo-card, .timeline-step, .arch-panel, .eco-stat, .eco-group, .gh-card, .qr-card, .cta-box, .terminal-window';
  document.querySelectorAll(revealSelectors).forEach(function (el) { el.classList.add('reveal'); });
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });

  /* ============ GitHub Live Stats ============ */
  function fmt(n) {
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(n);
  }
  fetch('https://api.github.com/repos/Unclecheng-li/DeepSec')
    .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function (data) {
      var map = {
        ghStars: data.stargazers_count,
        ghForks: data.forks_count,
        ghWatchers: data.subscribers_count,
        ghIssues: data.open_issues_count
      };
      Object.keys(map).forEach(function (id) {
        var el = document.getElementById(id);
        if (el && typeof map[id] === 'number') el.textContent = fmt(map[id]);
      });
    })
    .catch(function () { /* keep placeholder dash */ });
  /* ============ WebGL Background ============ */
  (function initWebGL() {
    var canvas = document.getElementById('webglCanvas');
    if (!canvas) return;
    var gl = canvas.getContext('webgl', { alpha: false, antialias: false });
    if (!gl) { canvas.style.display = 'none'; return; }

    var vsSrc = 'attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }';
    var fsSrc = [
      'precision mediump float;',
      'uniform vec2 uRes;',
      'uniform float uTime;',
      'uniform vec2 uMouse;',
      'float gridLine(vec2 uv, float scale){',
      '  vec2 g = abs(fract(uv * scale) - 0.5);',
      '  float l = min(g.x, g.y);',
      '  return 1.0 - smoothstep(0.0, 0.045, l);',
      '}',
      'void main(){',
      '  vec2 uv = gl_FragCoord.xy / uRes.xy;',
      '  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;',
      '  p += (uMouse - 0.5) * 0.06;',
      '  vec3 col = vec3(0.008, 0.008, 0.016);',
      '  float horizon = 0.12;',
      '  if (p.y < horizon) {',
      '    float z = horizon - p.y;',
      '    float persp = 0.10 / max(z, 0.02);',
      '    vec2 gp = vec2(p.x * persp, persp + uTime * 0.55);',
      '    float fade = smoothstep(0.0, 0.55, z * 7.0);',
      '    col += vec3(0.0, 0.4, 1.0) * gridLine(gp, 1.0) * fade * 0.55;',
      '    col += vec3(0.0, 0.83, 1.0) * gridLine(gp, 0.2) * fade * 0.30;',
      '  }',
      '  float d1 = length(p - vec2(sin(uTime * 0.28) * 0.62, 0.34));',
      '  col += vec3(0.0, 0.4, 1.0) * 0.016 / (d1 + 0.06);',
      '  float d2 = length(p - vec2(cos(uTime * 0.21) * 0.7, 0.52));',
      '  col += vec3(0.486, 0.302, 1.0) * 0.012 / (d2 + 0.06);',
      '  float sweep = 1.0 - smoothstep(0.0, 0.006, abs(fract(uTime * 0.045) * 1.5 - 0.25 - uv.y));',
      '  col += vec3(0.0, 0.83, 1.0) * sweep * 0.12;',
      '  col *= 1.0 - 0.35 * length(uv - 0.5);',
      '  gl_FragColor = vec4(col, 1.0);',
      '}'
    ].join('\n');

    function compile(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    }
    var vs = compile(gl.VERTEX_SHADER, vsSrc);
    var fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) { canvas.style.display = 'none'; return; }
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.style.display = 'none'; return; }
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    var uRes = gl.getUniformLocation(prog, 'uRes');
    var uTime = gl.getUniformLocation(prog, 'uTime');
    var uMouse = gl.getUniformLocation(prog, 'uMouse');
    var mx = 0.5, my = 0.5;
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX / window.innerWidth;
      my = 1.0 - e.clientY / window.innerHeight;
    });

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr * 0.75);
      canvas.height = Math.floor(window.innerHeight * dpr * 0.75);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    window.addEventListener('resize', resize);
    resize();

    var start = performance.now();
    (function frame() {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (performance.now() - start) / 1000);
      gl.uniform2f(uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      requestAnimationFrame(frame);
    })();
  })();

  /* ============ Hero Terminal Typing ============ */
  (function heroTerminal() {
    var body = document.getElementById('heroTerminal');
    if (!body) return;
    var script = [
      { type: 'cmd', segs: [{ c: 't-prompt', t: '$ ' }, { c: 't-cmd', t: 'pip install deepsec' }] },
      { type: 'out', segs: [{ c: 't-ok', t: '[OK] ' }, { c: 't-dim', t: 'deepsec 2.4.1 installed' }] },
      { type: 'cmd', segs: [{ c: 't-prompt', t: '$ ' }, { c: 't-cmd', t: 'deepsec shield scan . --fail-on high' }] },
      { type: 'out', segs: [{ c: 't-tag', t: '[SHIELD]' }, { c: '', t: ' L1 heuristic scan ......... ' }, { c: 't-dim', t: '12 findings (0.04s)' }] },
      { type: 'out', segs: [{ c: 't-tag', t: '[SHIELD]' }, { c: '', t: ' L2 AST/SAST analysis ...... ' }, { c: 't-dim', t: '4 findings (1.8s)' }] },
      { type: 'out', segs: [{ c: 't-tag', t: '[SHIELD]' }, { c: '', t: ' L3 semantic audit ......... ' }, { c: 't-dim', t: '2 findings (4.2s)' }] },
      { type: 'out', segs: [{ c: 't-crit', t: '[CRITICAL]' }, { c: '', t: ' hardcoded secret ' }, { c: 't-dim', t: 'src/config.ts:12' }] },
      { type: 'out', segs: [{ c: 't-high', t: '[HIGH]' }, { c: '', t: ' SQL injection ' }, { c: 't-dim', t: 'api/query.py:87' }] },
      { type: 'out', segs: [{ c: 't-ok', t: '[OK]' }, { c: '', t: ' Scan complete - exit code 1 ' }, { c: 't-dim', t: '(--fail-on high)' }] },
      { type: 'cmd', segs: [{ c: 't-prompt', t: '$ ' }, { c: 't-cmd', t: 'deepsec spear run --target example.com --authorized' }] },
      { type: 'out', segs: [{ c: 't-tag2', t: '[SPEAR]' }, { c: '', t: ' Phase 1/4 Recon ............ ' }, { c: 't-dim', t: 'done' }] },
      { type: 'out', segs: [{ c: 't-tag2', t: '[SPEAR]' }, { c: '', t: ' Phase 2/4 Fingerprint ...... ' }, { c: 't-dim', t: 'done' }] },
      { type: 'out', segs: [{ c: 't-tag2', t: '[SPEAR]' }, { c: '', t: ' Phase 3/4 Exploit .......... ' }, { c: 't-dim', t: '5 vulns confirmed' }] },
      { type: 'out', segs: [{ c: 't-tag2', t: '[SPEAR]' }, { c: '', t: ' Phase 4/4 Report ........... ' }, { c: 't-dim', t: 'spear-report.md' }] },
      { type: 'out', segs: [{ c: 't-ok', t: '[OK]' }, { c: '', t: ' Penetration test complete - ' }, { c: 't-accent', t: '5 confirmed vulnerabilities' }] }
    ];

    var cursor = document.createElement('span');
    cursor.className = 't-cursor';

    function makeLine() {
      var div = document.createElement('div');
      div.className = 't-line';
      return div;
    }

    function runLine(index, done) {
      if (index >= script.length) { done(); return; }
      var line = script[index];
      var div = makeLine();
      body.appendChild(div);
      div.appendChild(cursor);

      if (line.type === 'out') {
        setTimeout(function () {
          line.segs.forEach(function (seg) {
            var span = document.createElement('span');
            if (seg.c) span.className = seg.c;
            span.textContent = seg.t;
            div.insertBefore(span, cursor);
          });
          runLine(index + 1, done);
        }, 130);
        return;
      }

      // typed command line
      var segIndex = 0;
      var span = null;
      var charIndex = 0;
      function typeChar() {
        if (segIndex >= line.segs.length) {
          setTimeout(function () { runLine(index + 1, done); }, 240);
          return;
        }
        var seg = line.segs[segIndex];
        if (!span) {
          span = document.createElement('span');
          if (seg.c) span.className = seg.c;
          div.insertBefore(span, cursor);
        }
        if (charIndex < seg.t.length) {
          span.textContent += seg.t.charAt(charIndex);
          charIndex++;
          setTimeout(typeChar, 18 + Math.random() * 30);
        } else {
          segIndex++;
          span = null;
          charIndex = 0;
          typeChar();
        }
      }
      typeChar();
    }

    function loop() {
      body.innerHTML = '';
      body.appendChild(cursor);
      runLine(0, function () {
        setTimeout(loop, 6500);
      });
    }
    loop();
  })();
  /* ============ i18n (EN / 中文) ============ */
  var I18N = {
    en: {
      'topbar.status': 'SYSTEM ONLINE',
      'nav.features': 'Features',
      'nav.quickstart': 'Quick Start',
      'nav.architecture': 'Architecture',
      'nav.ecosystem': 'Ecosystem',
      'nav.community': 'Community',
      'nav.star': 'Star',
      'nav.install': 'Install',
      'hero.badge': 'OPEN SOURCE // MIT LICENSE',
      'hero.title1': 'Catch what',
      'hero.title2': 'AI missed',
      'hero.title3': 'in your code',
      'hero.subtitle': 'AI Security Platform — Shield code audit + Spear authorized penetration testing',
      'hero.slogan': "Catch what AI missed. Penetrate what others can't.",
      'hero.install': 'Install DeepSec',
      'hero.github': 'View on GitHub',
      'hero.stat1': 'Detection Layers',
      'hero.stat2': 'Security Skills',
      'hero.stat3': 'Platforms',
      'hero.stat4': 'Open Source',
      'hero.scroll': 'SCROLL',
      'nav.demo': 'Demo',
      'demo.eyebrow': '// LIVE_DEMO',
      'demo.title1': 'TUI workbench',
      'demo.title2': 'in action',
      'demo.desc': 'Watch the DeepSec TUI terminal workbench — Shield scan, Spear penetration, live animations, all inside your terminal.',
      'demo.tag': 'REC ●',
      'demo.nosupport': 'Your browser does not support HTML5 video.',
      'features.eyebrow': '// CORE_MODULES',
      'features.title1': 'Dual-engine',
      'features.title2': 'security arsenal',
      'features.desc': 'Shield defends your codebase. Spear breaks it (with permission). Together they close the loop on AI-era application security.',
      'features.f1t': 'Shield 3-Layer Code Audit',
      'features.f1d': 'L1 heuristic pattern matching, L2 Tree-sitter AST/SAST analysis, and L3 LLM-powered semantic audit — escalating depth, millisecond to seconds.',
      'features.f2t': 'Spear Authorized Pentest Engine',
      'features.f2d': 'Recon, fingerprinting, exploitation and reporting — an autonomous penetration pipeline gated behind explicit signed authorization.',
      'features.f3t': 'AI Hallucination Detection',
      'features.f3d': 'Verifies every AI-suggested package against npm, PyPI, Cargo, Go and Maven registries before slopsquatting malware reaches your supply chain.',
      'features.f4t': 'Multi-Platform IDE Integration',
      'features.f4d': 'Real-time diagnostics, hover explanations and one-click quick fixes in VSCode and JetBrains IDEs via a bundled Rust LSP server.',
      'features.f5t': 'TUI Terminal Workbench',
      'features.f5d': 'A full keyboard-driven terminal UI for triaging findings, launching Spear phases and reviewing diffs — without leaving your shell.',
      'features.f6t': 'Enterprise Dashboard & Compliance',
      'features.f6d': 'Deployable team dashboard with developer risk trends, audit logs and exportable compliance evidence for SOC 2 / ISO 27001.',
      'qs.eyebrow': '// QUICK_START',
      'qs.title1': 'Zero to secured in',
      'qs.title2': 'four steps',
      'qs.desc': 'Install, configure, scan, fix. DeepSec fits into your existing workflow in under two minutes.',
      'qs.s1t': 'Install',
      'qs.s1d': 'One pip package. No daemon, no agent.',
      'qs.s2t': 'Configure',
      'qs.s2d': 'Pick your LLM provider and severity policy.',
      'qs.s3t': 'Scan',
      'qs.s3d': 'Audit the whole repo; fail CI on high severity.',
      'qs.s4t': 'Fix',
      'qs.s4d': 'Apply safe mechanical fixes and verify with Spear.',
      'arch.eyebrow': '// ARCHITECTURE',
      'arch.title1': 'Shield',
      'arch.title2': 'defends.',
      'arch.title3': 'Spear',
      'arch.title4': 'penetrates.',
      'arch.desc': 'A closed-loop workflow: Shield audits code in depth, Spear validates real-world exploitability — every finding flows into one report.',
      'arch.shieldSub': '// Defense in Depth',
      'arch.l1t': 'Heuristic Sweep',
      'arch.l1d': 'Secrets, hallucinated packages, unsafe configs, 31 AI error patterns',
      'arch.l2t': 'AST / SAST Analysis',
      'arch.l2d': 'Tree-sitter WASM: injection, XSS, SSRF, traversal, deserialization',
      'arch.l3t': 'Semantic Audit',
      'arch.l3d': 'LLM-assisted: missing auth, rate limits, validation gaps',
      'arch.shieldOut': 'findings.db · SARIF · IDE diagnostics',
      'arch.spearSub': '// Authorized Offense',
      'arch.p1t': 'Recon',
      'arch.p1d': 'Subdomain enum, port scan, tech fingerprinting, OSINT',
      'arch.p2t': 'Fingerprint',
      'arch.p2d': 'Service & framework mapping, attack-surface graph',
      'arch.p3t': 'Exploit',
      'arch.p3d': '40+ skill modules: web, API, auth, cloud — proof-of-concept validation',
      'arch.p4t': 'Report',
      'arch.p4d': 'Evidence chain, CVSS scoring, remediation playbook',
      'arch.spearOut': 'signed authorization required before launch',
      'eco.eyebrow': '// ECOSYSTEM',
      'eco.title1': 'One platform,',
      'eco.title2': 'every surface',
      'eco.desc': 'DeepSec meets you where you work — editors, terminals, CI pipelines — and plugs into the LLM providers you already use.',
      'eco.s1': 'Detection Layers',
      'eco.s2': 'Platforms',
      'eco.s3': 'Pentest Skills',
      'eco.s4': 'Package Registries',
      'eco.s5': 'Open Source',
      'eco.llmTitle': 'Supported LLM Providers',
      'eco.platformTitle': 'Runs On',
      'cta.eyebrow': '// INIT_SEQUENCE',
      'cta.title1': 'Ready to catch what',
      'cta.title2': 'AI missed',
      'cta.title3': '?',
      'cta.desc': "One command. Full-stack AI security. Catch what AI missed. Penetrate what others can't.",
      'cta.star': 'Star on GitHub',
      'cta.docs': 'Read the Docs',
      'stats.eyebrow': '// OPEN_SOURCE',
      'stats.title1': 'Live from',
      'stats.title2': 'GitHub',
      'stats.desc': 'Real-time repository signals from Unclecheng-li/DeepSec.',
      'stats.stars': 'Stars',
      'stats.forks': 'Forks',
      'stats.watchers': 'Watchers',
      'stats.issues': 'Open Issues',
      'community.eyebrow': '// COMMUNITY',
      'community.title1': 'Join the',
      'community.title2': 'DeepSec network',
      'community.desc': 'Scan a QR code to enter the community chat or the developer group — report issues, swap payloads, shape the roadmap.',
      'community.chatTitle': 'Community Chat',
      'community.chatDesc': 'Connect with DeepSec users, get support and share findings in real time.',
      'community.chatHint': 'SCAN TO JOIN // 社区交流群',
      'community.devTitle': 'Developer Group',
      'community.devDesc': 'Discuss internals, contribute code and build Shield rules & Spear skills together.',
      'community.devHint': 'SCAN TO JOIN // 开发者群聊',
      'community.issues': 'Report Issues',
      'community.contribute': 'Contribute Code',
      'footer.slogan': "Catch what AI missed. Penetrate what others can't.",
      'footer.brand': 'AI Security Platform — Shield code audit + Spear authorized penetration testing.',
      'footer.product': 'Product',
      'footer.resources': 'Resources',
      'footer.docs': 'Documentation',
      'footer.issues': 'Issues',
      'footer.discussions': 'Discussions',
      'footer.license': 'MIT License',
      'footer.securityTitle': 'Security Notice',
      'footer.security': 'Spear is engineered for authorized security testing only. Always obtain explicit written permission before testing any system you do not own.',
      'footer.copyright': '© 2026 DeepSec contributors. MIT License.',
      'footer.status': 'ALL SYSTEMS OPERATIONAL',
      'toast.copied': 'Copied to clipboard'
    },
    zh: {
      'topbar.status': '系统在线',
      'nav.features': '特性',
      'nav.quickstart': '快速开始',
      'nav.architecture': '架构',
      'nav.ecosystem': '生态',
      'nav.community': '社区',
      'nav.star': 'Star',
      'nav.install': '安装',
      'hero.badge': '开源 // MIT 许可证',
      'hero.title1': '捕捉',
      'hero.title2': 'AI 遗漏',
      'hero.title3': '的代码风险',
      'hero.subtitle': 'AI 安全平台 — Shield 代码审计 + Spear 授权渗透测试',
      'hero.slogan': '捕捉 AI 遗漏的风险，穿透他人无法触及的防线。',
      'hero.install': '安装 DeepSec',
      'hero.github': 'GitHub 查看',
      'hero.stat1': '层检测',
      'hero.stat2': '安全技能',
      'hero.stat3': '平台',
      'hero.stat4': '开源',
      'hero.scroll': '滚动',
      'nav.demo': '演示',
      'demo.eyebrow': '// 实时演示',
      'demo.title1': 'TUI 工作台',
      'demo.title2': '实战演示',
      'demo.desc': '观看 DeepSec TUI 终端工作台 — Shield 扫描、Spear 渗透、实时动画，全部在你的终端内完成。',
      'demo.tag': '录制中 ●',
      'demo.nosupport': '您的浏览器不支持 HTML5 视频播放。',
      'features.eyebrow': '// 核心模块',
      'features.title1': '双引擎',
      'features.title2': '安全武器库',
      'features.desc': 'Shield 守护你的代码库，Spear（在授权下）攻破它。两者闭环，覆盖 AI 时代的应用安全。',
      'features.f1t': 'Shield 三层代码审计',
      'features.f1d': 'L1 启发式规则匹配、L2 Tree-sitter AST/SAST 分析、L3 LLM 语义审计——逐级加深，从毫秒到秒级。',
      'features.f2t': 'Spear 授权渗透测试引擎',
      'features.f2d': '侦察、指纹识别、漏洞利用与报告——自动化渗透流水线，仅在明确的签名授权后启动。',
      'features.f3t': 'AI 幻觉检测与反幻觉',
      'features.f3d': '对照 npm、PyPI、Cargo、Go、Maven 五大注册表核验每一个 AI 建议的包，阻断 slopsquatting 供应链攻击。',
      'features.f4t': '多平台 IDE 集成',
      'features.f4d': '内置 Rust LSP 服务，在 VSCode 与 JetBrains IDE 中提供实时诊断、悬停解释与一键快速修复。',
      'features.f5t': 'TUI 终端工作台',
      'features.f5d': '全键盘驱动的终端 UI：分诊发现、启动 Spear 阶段、审查差异——无需离开你的 Shell。',
      'features.f6t': '企业级仪表板与合规',
      'features.f6d': '可部署的团队仪表板：开发者风险趋势、审计日志，以及可导出的 SOC 2 / ISO 27001 合规证据。',
      'qs.eyebrow': '// 快速开始',
      'qs.title1': '四步',
      'qs.title2': '从零到安全',
      'qs.desc': '安装、配置、扫描、修复。两分钟内，DeepSec 即可融入你现有的工作流。',
      'qs.s1t': '安装',
      'qs.s1d': '一个 pip 包，无守护进程、无代理。',
      'qs.s2t': '配置',
      'qs.s2d': '选择你的 LLM 提供商与严重级别策略。',
      'qs.s3t': '扫描',
      'qs.s3d': '审计整个仓库，高危问题让 CI 直接失败。',
      'qs.s4t': '修复',
      'qs.s4d': '应用安全的机械修复，并用 Spear 验证。',
      'arch.eyebrow': '// 架构',
      'arch.title1': 'Shield',
      'arch.title2': '防御。',
      'arch.title3': 'Spear',
      'arch.title4': '穿透。',
      'arch.desc': '闭环工作流：Shield 深度审计代码，Spear 验证真实可利用性——所有发现汇入同一份报告。',
      'arch.shieldSub': '// 纵深防御',
      'arch.l1t': '启发式扫描',
      'arch.l1d': '硬编码密钥、幻觉包、不安全配置、31 种 AI 错误模式',
      'arch.l2t': 'AST / SAST 分析',
      'arch.l2d': 'Tree-sitter WASM：注入、XSS、SSRF、路径穿越、反序列化',
      'arch.l3t': '语义审计',
      'arch.l3d': 'LLM 辅助：缺失鉴权、限流与校验等语义缺口',
      'arch.shieldOut': 'findings.db · SARIF · IDE 诊断',
      'arch.spearSub': '// 授权进攻',
      'arch.p1t': '侦察',
      'arch.p1d': '子域枚举、端口扫描、技术栈识别、OSINT',
      'arch.p2t': '指纹识别',
      'arch.p2d': '服务与框架映射，绘制攻击面图谱',
      'arch.p3t': '漏洞利用',
      'arch.p3d': '40+ 技能模块：Web、API、认证、云——PoC 验证',
      'arch.p4t': '报告',
      'arch.p4d': '证据链、CVSS 评分、修复手册',
      'arch.spearOut': '启动前必须签署授权',
      'eco.eyebrow': '// 生态',
      'eco.title1': '一个平台，',
      'eco.title2': '覆盖所有界面',
      'eco.desc': 'DeepSec 在你工作的地方与你相遇——编辑器、终端、CI 流水线——并接入你已在使用的 LLM 提供商。',
      'eco.s1': '层检测',
      'eco.s2': '平台',
      'eco.s3': '渗透技能',
      'eco.s4': '包注册表',
      'eco.s5': '开源',
      'eco.llmTitle': '支持的 LLM 提供商',
      'eco.platformTitle': '运行平台',
      'cta.eyebrow': '// 启动序列',
      'cta.title1': '准备好捕捉',
      'cta.title2': 'AI 遗漏',
      'cta.title3': '了吗？',
      'cta.desc': '一条命令，全栈 AI 安全。捕捉 AI 遗漏的风险，穿透他人无法触及的防线。',
      'cta.star': '在 GitHub 上 Star',
      'cta.docs': '阅读文档',
      'stats.eyebrow': '// 开源',
      'stats.title1': '来自',
      'stats.title2': 'GitHub 的实时数据',
      'stats.desc': 'Unclecheng-li/DeepSec 仓库的实时信号。',
      'stats.stars': 'Stars',
      'stats.forks': 'Forks',
      'stats.watchers': 'Watchers',
      'stats.issues': '开放 Issues',
      'community.eyebrow': '// 社区',
      'community.title1': '加入',
      'community.title2': 'DeepSec 网络',
      'community.desc': '扫码进入社区交流群或开发者群聊——报告问题、交流技术、共建路线图。',
      'community.chatTitle': '社区交流群',
      'community.chatDesc': '与 DeepSec 用户实时交流，获取支持并分享发现。',
      'community.chatHint': '扫码加入 // 社区交流群',
      'community.devTitle': '开发者群聊',
      'community.devDesc': '探讨内部实现、贡献代码，一起编写 Shield 规则与 Spear 技能。',
      'community.devHint': '扫码加入 // 开发者群聊',
      'community.issues': '报告问题',
      'community.contribute': '贡献代码',
      'footer.slogan': '捕捉 AI 遗漏的风险，穿透他人无法触及的防线。',
      'footer.brand': 'AI 安全平台 — Shield 代码审计 + Spear 授权渗透测试。',
      'footer.product': '产品',
      'footer.resources': '资源',
      'footer.docs': '文档',
      'footer.issues': '问题',
      'footer.discussions': '讨论',
      'footer.license': 'MIT 许可证',
      'footer.securityTitle': '安全声明',
      'footer.security': 'Spear 渗透测试模块仅供授权安全测试使用。在测试任何不属于你的系统之前，务必获得明确的书面授权。',
      'footer.copyright': '© 2026 DeepSec 贡献者。MIT 许可证。',
      'footer.status': '所有系统正常运行',
      'toast.copied': '已复制到剪贴板'
    }
  };

  var langToggle = document.getElementById('langToggle');
  var currentLang = 'en';
  try {
    var saved = localStorage.getItem('deepsec-lang');
    if (saved === 'zh' || saved === 'en') currentLang = saved;
  } catch (e) { /* noop */ }

  function applyLang(lang) {
    currentLang = lang;
    var dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
        if (el.classList.contains('glitch')) el.setAttribute('data-text', dict[key]);
      }
    });
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    if (langToggle) langToggle.textContent = lang === 'zh' ? 'EN' : '中文';
    try { localStorage.setItem('deepsec-lang', lang); } catch (e) { /* noop */ }
  }

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLang(currentLang === 'zh' ? 'en' : 'zh');
    });
  }
  applyLang(currentLang);

  /* ============ Top Bar Marquee via JS ============ */
  (function initMarquee() {
    var track = document.querySelector('.marquee-track');
    var container = document.querySelector('.top-bar-marquee');
    if (!track || !container) return;

    function loop() {
      track.classList.remove('is-scrolling');
      track.style.transform = 'translateX(0)';
      // force reflow
      void track.offsetWidth;
      track.classList.add('is-scrolling');
      track.style.transform = 'translateX(-50%)';
    }

    track.addEventListener('transitionend', function (e) {
      if (e.propertyName === 'transform') {
        loop();
      }
    });

    // Delay start slightly after page load to avoid stutter
    setTimeout(loop, 300);
  })();
})();

/* ============ Fixed chrome visibility ============
   Keep the top bar + header hidden while the lightCanvas hero fills the
   first viewport; reveal them once the user scrolls past the hero. */
(function () {
  var hero = document.getElementById('hero');
  if (!hero) return;
  var scheduled = false;
  function updateChrome() {
    scheduled = false;
    var bottom = hero.getBoundingClientRect().bottom;
    document.body.classList.toggle('chrome-visible', bottom <= 4);
  }
  function onScroll() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateChrome);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateChrome();
})();
