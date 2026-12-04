/* =========================================================
   LEVI NICOLA | PORTFÓLIO | main.js
   Vanilla JS + WebGL, sem dependências.
   ========================================================= */
(() => {
  "use strict";

  /* ---------------------------------------------------------
     CONTEÚDO (edite aqui)
     --------------------------------------------------------- */
  const ICON = {
    front: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    back: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
    data: '<ellipse cx="12" cy="5.5" rx="8" ry="2.5"/><path d="M4 5.5v13c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-13M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5"/>',
    cloud: '<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 8.5a4.5 4.5 0 0 1-.5 9.5z"/>',
    msg: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    obs: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    tools: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  };

  const CAPS = [
    { icon: "front", title: "Front-end", desc: "Interfaces rápidas, acessíveis e fáceis de manter.",
      items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vue", "Nuxt", "Angular", "Tailwind", "Bootstrap", "jQuery"] },
    { icon: "back", title: "Back-end", desc: "Serviços e APIs que aguentam carga real.",
      items: ["Python", "Node.js", "Bun", "NestJS", "C#", "ASP.NET (legado)", "Java", "Go", "C++", "C"] },
    { icon: "data", title: "Bancos de dados", desc: "Relacional, documento, grafo e cache.",
      items: ["PostgreSQL", "MySQL", "SQL Server", "SQLite", "MongoDB", "Neo4j", "Redis"] },
    { icon: "cloud", title: "Cloud & infraestrutura", desc: "Do container ao cluster, em nuvem ou on-premise.",
      items: ["AWS", "Azure", "Docker", "Kubernetes", "Windows Server", "SAP"] },
    { icon: "msg", title: "Mensageria", desc: "Processamento assíncrono sem perder evento.",
      items: ["Kafka", "RabbitMQ", "BullMQ"] },
    { icon: "obs", title: "Observabilidade", desc: "Saber que quebrou antes do usuário saber.",
      items: ["Prometheus", "Grafana", "Datadog"] },
    { icon: "tools", title: "Qualidade & fluxo", desc: "Teste, versionamento e rotina de time.",
      items: ["Jest", "Git", "Jira", "Postman", "Insomnia"] },
  ];

  const ARCH = [
    ["gRPC", "Comunicação binária entre serviços, com contrato forte e latência baixa."],
    ["Event-Driven", "Sistemas que reagem a eventos, desacoplados e prontos para pico."],
    ["Clean Architecture", "Regra de negócio isolada de framework, banco e interface."],
    ["Monolito modular", "Quando microsserviço é exagero, um monolito bem dividido entrega mais."],
    ["DDD", "A linguagem do negócio dentro do código, com contextos bem delimitados."],
    ["TDD", "Teste antes do código. Refatorar sem medo de quebrar o que funciona."],
    ["Microsserviços", "Deploy independente e escala separada para cada parte do sistema."],
    ["Micro-frontends", "Front dividido por domínio, cada time com seu ciclo de entrega."],
  ];

  const EXPERIENCE = [
    { name: "Cemig", sector: "Energia elétrica, alocado",
      text: "Uma das maiores empresas de energia do país. Integração com sistemas corporativos e entrega dentro de governança rígida." },
    { name: "Gasmig", sector: "Distribuição de gás natural, alocado",
      text: "Software para operação de infraestrutura crítica: dado confiável, processo auditável, sistema que não pode cair." },
    { name: "AASP", sector: "Associação dos Advogados de SP, alocado",
      text: "Plataformas usadas por milhares de advogados, onde segurança e regra de negócio jurídica não têm margem para erro." },
    { name: "Profarma", sector: "Distribuição farmacêutica, alocado",
      text: "Sistemas que movimentam medicamento pelo país. Integrações e rotinas em que atraso vira falta de estoque." },
    { name: "Produtos internos", sector: "Do zero ao deploy",
      text: "Produtos nascendo da ideia até produção: arquitetura, front, back, infraestrutura e monitoramento." },
    { name: "Times especializados", sector: "Lado a lado com especialistas",
      text: "Code review exigente, decisão técnica compartilhada e padrão alto de entrega com desenvolvedores seniores." },
    { name: "FATEC", sector: "Ensino superior, docência", accent: true,
      text: "Professor de desenvolvimento na faculdade. Formar gente nova é o melhor jeito de não ficar parado." },
  ];

  // Conteúdo ilustrativo - substitua pelos projetos reais
  const PROJECTS = [
    {
      num: "01", cat: "Energia / Telemetria", title: "Pulse Grid", seed: 2.4,
      short: "Telemetria em tempo real para leitura e alerta de ativos de energia.",
      sub: "Leituras de campo entrando por fila, processadas em streaming e transformadas em alerta antes de virar incidente.",
      meta: [["Papel", "Arquiteto e fullstack"], ["Arquitetura", "Event-Driven"], ["Duração", "8 meses"], ["Status", "Em produção"]],
      blocks: [
        ["Desafio", "As leituras chegavam em lote, com horas de atraso. A falha era descoberta pelo cliente, não pela operação."],
        ["Solução", ["Ingestão por Kafka com consumidores em Go para alta vazão.", "Workers em Python para regras de anomalia e enriquecimento.", "Painel em Vue com atualização em tempo real.", "Métricas no Prometheus e dashboards no Grafana."]],
        ["Resultado", "Do lote de horas para alerta em segundos. A operação passou a agir antes do problema chegar na ponta."],
      ],
      stack: ["Go", "Python", "Kafka", "PostgreSQL", "Redis", "Vue", "Docker", "Kubernetes", "Prometheus", "Grafana"],
    },
    {
      num: "02", cat: "Jurídico / Plataforma", title: "Lex Flow", seed: 5.9,
      short: "Gestão processual com micro-frontends, filas e relacionamento em grafo.",
      sub: "Prazos, publicações e documentos conectados num grafo: o advogado vê o processo inteiro, não uma lista de PDFs.",
      meta: [["Papel", "Fullstack lead"], ["Arquitetura", "Micro-frontends + DDD"], ["Duração", "10 meses"], ["Status", "Em produção"]],
      blocks: [
        ["Desafio", "Um monolito antigo e lento, em que cada mudança quebrava outra tela e todo deploy era um risco."],
        ["Solução", ["Front dividido em micro-frontends Angular e React por domínio.", "Back-end em NestJS com contextos DDD bem delimitados.", "Processamento de documentos em filas BullMQ.", "Relacionamento entre processos e partes modelado em Neo4j."]],
        ["Resultado", "Times entregando de forma independente, deploy diário e telas críticas muito mais rápidas."],
      ],
      stack: ["Angular", "React", "TypeScript", "NestJS", "BullMQ", "Redis", "PostgreSQL", "Neo4j", "AWS", "Jest"],
    },
    {
      num: "03", cat: "Saúde / Logística", title: "Rx Core", seed: 9.1,
      short: "Modernização de um núcleo de pedidos: de ASP.NET legado para serviços .NET.",
      sub: "Migrar sem parar a operação. O legado seguiu rodando enquanto o novo núcleo assumia, módulo a módulo.",
      meta: [["Papel", "Back-end sênior"], ["Arquitetura", "Microsserviços + Clean"], ["Duração", "12 meses"], ["Status", "Em produção"]],
      blocks: [
        ["Desafio", "Pedidos presos num ASP.NET legado acoplado ao banco, sem testes e com integração frágil com o SAP."],
        ["Solução", ["Estratégia strangler: serviços novos em C#/.NET ao lado do legado.", "Clean Architecture e TDD em cada serviço novo.", "RabbitMQ e gRPC na comunicação entre serviços.", "Deploy em Azure com containers e monitoramento no Datadog."]],
        ["Resultado", "Legado desligado por partes, sem parada de operação, e integração com o SAP estável e monitorada."],
      ],
      stack: ["C#", ".NET", "ASP.NET", "gRPC", "RabbitMQ", "SQL Server", "SAP", "Azure", "Docker", "Datadog"],
    },
  ];

  /* ---------------------------------------------------------
     HELPERS
     --------------------------------------------------------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const svg = p => `<svg viewBox="0 0 24 24">${p}</svg>`;
  const silkMedia = seed => `<div class="clip"><div class="media" data-parallax-media><canvas class="silk" data-seed="${seed}"></canvas></div></div>`;

  /* ---------------------------------------------------------
     RENDER
     --------------------------------------------------------- */
  $("#capGrid").innerHTML =
    CAPS.map((c, i) => `
    <article class="cap-card reveal${i === 0 || i === CAPS.length - 1 ? " cap-card--wide" : ""}">
      <div class="cap-card__top"><span class="icon-btn">${svg(ICON[c.icon])}</span><span class="cap-card__count">${String(c.items.length).padStart(2, "0")}</span></div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <ul>${c.items.map(i => `<li>${i}</li>`).join("")}</ul>
    </article>`).join("");

  $("#archList").innerHTML = ARCH.map(([n, d], i) => `
    <li class="arch__item reveal"><span>${String(i + 1).padStart(2, "0")}</span><h4>${n}</h4><p>${d}</p></li>`).join("");

  $("#expList").innerHTML = EXPERIENCE.map(e => `
    <article class="exp-card${e.accent ? " exp-card--accent" : ""}">
      <div class="exp-card__top"><h3>${e.name}</h3>${e.accent ? '<span class="tag">Docência</span>' : ""}</div>
      <div class="exp-card__sector">${e.sector}</div>
      <p>${e.text}</p>
    </article>`).join("");

  $("#projectsGrid").innerHTML = PROJECTS.map((p, i) => `
    <button class="project" data-project="${i}" aria-label="Abrir projeto ${p.title}">
      <div class="project__media">${silkMedia(p.seed)}<span class="tag tag--glass">${p.cat}</span><span class="project__num">${p.num}</span></div>
      <div class="project__body">
        <h3>${p.title}</h3>
        <p>${p.short}</p>
        <div class="project__foot"><span class="project__tags">${p.stack.slice(0, 4).join(", ")}</span>
          <span class="project__open">${svg('<path d="M7 17L17 7M9 7h8v8"/>')}</span></div>
      </div>
    </button>`).join("");

  /* ---------------------------------------------------------
     WEBGL
     --------------------------------------------------------- */
  const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

  // Giroscópio: 3 anéis cromados em eixos diferentes + núcleo laranja pulsante
  const ORB = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uScroll;
#define TAU 6.28318
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float boxRing(vec3 p,float R,float w,float h){vec2 q=vec2(length(p.xz)-R,p.y);vec2 d=abs(q)-vec2(w,h);return length(max(d,0.))+min(max(d.x,d.y),0.)-.006;}
float roundRing(vec3 p,float R,float r){return length(vec2(length(p.xz)-R,p.y))-r;}
float cuts(vec3 p,float R,float n,float gw){float x=fract(atan(p.z,p.x)*n/TAU);return gw-min(x,1.-x)*TAU/n*R;}
vec3 g1,g2,g3;
void frames(vec3 p){
  float t=uTime;
  g1=p; g1.yz*=rot(t*.35); g1.xy*=rot(.35);
  g2=p; g2.xy*=rot(t*.55+1.1); g2.yz*=rot(1.25);
  g3=p; g3.yz*=rot(t*.9+.6); g3.xz*=rot(t*.45);
}
vec2 map(vec3 p){
  p.xz*=rot(uScroll*2.+uMouse.x*.8); p.yz*=rot(uMouse.y*.6);
  frames(p);
  float t=uTime;
  vec2 r=vec2(1e3,0.);
  float d1=max(boxRing(g1,1.,.035,.075),cuts(g1,1.,4.,.07));
  float d2=roundRing(g2,.8,.03);
  float d3=max(boxRing(g3,.6,.022,.05),cuts(g3,.6,3.,.09));
  float dr=min(d1,min(d2,d3));
  if(dr<r.x) r=vec2(dr,1.);
  vec3 b=g2-vec3(cos(t*1.6)*.8,0.,sin(t*1.6)*.8);
  float db=length(b)-.055; if(db<r.x) r=vec2(db,3.);
  float pulse=.27+.015*sin(t*2.4);
  float dc=length(p)-pulse+.012*sin(p.x*14.+t*2.)*sin(p.y*12.-t*1.7)*sin(p.z*13.);
  if(dc<r.x) r=vec2(dc,2.);
  return r;
}
vec3 nrm(vec3 p){vec2 e=vec2(.0015,0.);return normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x));}
vec3 env(vec3 r){
  float y=r.y;
  vec3 c=mix(vec3(.015,.008,.005),vec3(.18,.06,.02),smoothstep(-.7,.7,y));
  c+=vec3(1.,.93,.85)*smoothstep(.1,.0,abs(y-.45))*1.6;
  c+=vec3(1.,.5,.15)*smoothstep(.2,.0,abs(r.x+.65))*1.2;
  c+=vec3(1.,.8,.6)*pow(max(dot(r,normalize(vec3(.5,.6,.65))),0.),50.)*5.;
  c+=vec3(.9,.3,.04)*smoothstep(0.,-.8,y)*.5;
  return c;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;
  vec3 ro=vec3(0.,0.,3.6), rd=normalize(vec3(uv,-1.4));
  float t=0.,glow=0.; vec2 h=vec2(1.,0.); bool hit=false;
  for(int i=0;i<110;i++){
    vec3 p=ro+rd*t; h=map(p);
    float c=length(p); glow+=.012/(1.+c*c*40.);
    if(h.x<.0008){hit=true;break;}
    t+=h.x*.8; if(t>7.)break;
  }
  vec3 col=vec3(0.); float a=0.;
  if(hit){
    vec3 p=ro+rd*t, n=nrm(p), v=-rd;
    float fr=pow(1.-clamp(dot(n,v),0.,1.),3.);
    if(h.y<1.5){
      vec3 F0=vec3(.62,.56,.52);
      col=env(reflect(rd,n))*(F0+(1.-F0)*fr);
      vec3 L=-normalize(p);
      col+=vec3(1.,.42,.08)*max(dot(n,L),0.)*1.4/(1.+dot(p,p)*1.5);
    } else if(h.y<2.5){
      col=mix(vec3(1.,.82,.6),vec3(1.,.38,.05),fr*1.4+.2)*1.7;
    } else {
      col=vec3(1.,.75,.45)*2.2;
    }
    a=1.;
  }
  col+=vec3(1.,.42,.08)*glow*1.6;
  a=max(a,clamp(glow*1.8,0.,1.));
  col=col/(1.+col*.5);
  gl_FragColor=vec4(col,a);
}`;

  const SILK = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uSeed;
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y*1.6;
  float t=uTime*.12+uSeed;
  float cs=cos(uSeed), sn=sin(uSeed);
  p=mat2(cs,-sn,sn,cs)*p;
  for(int i=1;i<5;i++){
    float fi=float(i);
    p.x+=.55/fi*sin(fi*1.7*p.y+t+uSeed*fi);
    p.y+=.45/fi*cos(fi*1.3*p.x-t*.8);
  }
  float f=sin(p.x*1.4+p.y*.6)*.5+.5;
  vec3 col=mix(vec3(.025,.012,.008),vec3(.5,.13,.02),smoothstep(0.,.6,f));
  col=mix(col,vec3(1.,.42,.06),pow(f,6.));
  col+=vec3(1.,.66,.38)*pow(smoothstep(.78,1.,f),3.)*.55;
  float g=sin(p.y*2.3-p.x*.7+t)*.5+.5;
  col+=vec3(.9,.3,.02)*pow(g,10.)*.35;
  col*=mix(.55,1.,smoothstep(1.3,.2,length(uv-.5)*1.4));
  gl_FragColor=vec4(col,1.);
}`;

  function makeGL(canvas, frag, { maxPx = 900, scale = 1 } = {}) {
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance" });
    if (!gl) return null;
    const sh = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    };
    const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, frag);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {};
    ["uRes", "uTime", "uMouse", "uScroll", "uSeed"].forEach(n => (U[n] = gl.getUniformLocation(prog, n)));
    const o = {
      canvas, gl, U, visible: false,
      resize() {
        const r = canvas.getBoundingClientRect();
        const dpr = Math.min(devicePixelRatio || 1, 2) * scale;
        const k = Math.min(1, maxPx / Math.max(1, Math.max(r.width, r.height) * dpr));
        canvas.width = Math.max(2, Math.round(r.width * dpr * k));
        canvas.height = Math.max(2, Math.round(r.height * dpr * k));
        gl.viewport(0, 0, canvas.width, canvas.height);
      },
      draw(set) {
        gl.uniform2f(U.uRes, canvas.width, canvas.height);
        set && set(gl, U);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
    o.resize();
    return o;
  }

  const visIO = new IntersectionObserver(es => es.forEach(en => { if (en.target._gl) en.target._gl.visible = en.isIntersecting; }), { rootMargin: "100px" });

  const orbCanvas = $("#orb");
  const small = innerWidth <= 860;
  const orb = makeGL(orbCanvas, ORB, { maxPx: small ? 520 : 760 });
  if (orb) { orbCanvas._gl = orb; visIO.observe(orbCanvas); }
  else $(".hero__orb").classList.add("no-gl");

  const silks = [];
  const addSilk = c => {
    const s = makeGL(c, SILK, { maxPx: small ? 420 : 700, scale: .7 });
    if (!s) { c.style.display = "none"; return null; }
    s.seed = parseFloat(c.dataset.seed || "1");
    c._gl = s; visIO.observe(c); silks.push(s);
    return s;
  };
  $$("canvas.silk:not(#modalSilk)").forEach(addSilk);
  let modalSilk = null;

  /* ---------------------------------------------------------
     MENU / NAV
     --------------------------------------------------------- */
  const nav = $(".nav"), menuBtn = $(".nav__menu"), menu = $("#menu");
  const setMenu = open => {
    menuBtn.setAttribute("aria-expanded", open);
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", !open);
  };
  menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", e => { if (e.target === menu) setMenu(false); });

  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute("href");
    if (href === "#") return e.preventDefault();
    const t = $(href);
    if (!t) return;
    e.preventDefault();
    setMenu(false);
    t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });

  /* ---------------------------------------------------------
     REVEAL + CONTADORES
     --------------------------------------------------------- */
  // escalonamento entre irmãos
  const groups = new Map();
  $$(".reveal").forEach(el => {
    const p = el.parentElement;
    const i = groups.get(p) || 0;
    el.style.setProperty("--d", `${Math.min(i, 6) * 0.08}s`);
    groups.set(p, i + 1);
  });
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach(el => io.observe(el));

  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    const t0 = performance.now(), dur = reduce ? 1 : 1600;
    const tick = now => {
      const t = clamp((now - t0) / dur), e = 1 - Math.pow(1 - t, 4);
      el.textContent = (to * e).toFixed(dec).replace(".", ",");
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    cio.unobserve(el);
  }), { threshold: .5 });
  $$("[data-count]").forEach(el => cio.observe(el));

  // luz que segue o mouse nos cards
  $("#capGrid").addEventListener("pointermove", e => {
    const c = e.target.closest(".cap-card"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  /* ---------------------------------------------------------
     MODAL
     --------------------------------------------------------- */
  const modal = $("#modal");
  let lastFocus = null;
  function openModal(i) {
    const p = PROJECTS[i];
    lastFocus = document.activeElement;
    $(".modal__cat", modal).textContent = p.cat;
    $(".modal__num", modal).textContent = `Projeto ${p.num} de ${String(PROJECTS.length).padStart(2, "0")}`;
    $(".modal__title", modal).textContent = p.title;
    $(".modal__sub", modal).textContent = p.sub;
    $(".modal__meta", modal).innerHTML = p.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    $(".modal__body", modal).innerHTML = p.blocks.map(([k, v]) => `
      <section class="modal__block"><h4>${k}</h4>${Array.isArray(v) ? `<ul>${v.map(x => `<li>${x}</li>`).join("")}</ul>` : `<p>${v}</p>`}</section>`).join("");
    $(".modal__stack", modal).innerHTML = p.stack.map(s => `<span>${s}</span>`).join("");
    $(".modal__scroll", modal).scrollTop = 0;
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("lock");
    const c = $("#modalSilk");
    if (!modalSilk) modalSilk = c._gl || addSilk(c);
    if (modalSilk) { modalSilk.seed = p.seed; modalSilk.resize(); modalSilk.visible = true; }
    setTimeout(() => $(".modal__close", modal).focus({ preventScroll: true }), 300);
  }
  function closeModal() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lock");
    lastFocus && lastFocus.focus({ preventScroll: true });
  }
  $("#projectsGrid").addEventListener("click", e => { const b = e.target.closest("[data-project]"); if (b) openModal(+b.dataset.project); });
  modal.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
  addEventListener("keydown", e => {
    if (e.key === "Escape") { closeModal(); setMenu(false); }
    if (e.key === "Tab" && modal.classList.contains("is-open")) {
      const f = $$("button, a[href]", modal), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------------------------------------------------------
     RESIZE
     --------------------------------------------------------- */
  const onResize = () => { orb && orb.resize(); silks.forEach(s => s.resize()); };
  addEventListener("resize", () => { clearTimeout(onResize.t); onResize.t = setTimeout(onResize, 150); });

  /* ---------------------------------------------------------
     SCROLL: parallax e animações presas ao scroll
     --------------------------------------------------------- */
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const deskMQ = matchMedia("(min-width: 861px) and (min-height: 640px)");
  const isMobile = () => innerWidth <= 860;
  const vwNow = () => innerWidth;

  // palavras dos títulos acendem com o scroll
  $$("[data-words]").forEach(h => {
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { f.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span"); w.className = "w"; w.textContent = part; f.appendChild(w);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && c.tagName !== "BR") walk(c);
    });
    walk(h);
    h._w = $$(".w", h);
  });

  const expList = $("#expList");
  expList.insertAdjacentHTML("afterbegin", '<div class="exp__line" aria-hidden="true"><i></i></div>');
  const expLine = $(".exp__line i");

  const scrubs = [];
  const add = (el, fn) => el && scrubs.push({ el, fn });

  $$("[data-words]").forEach(h => add(h, (el, m) => {
    const p = clamp((m.vh * .95 - m.top) / (m.vh * (isMobile() ? .35 : .5)));
    const n = el._w.length;
    el._w.forEach((w, i) => { w.style.opacity = (.14 + .86 * clamp(p * n * 1.1 - i)).toFixed(3); });
  }));

  const aboutClip = $(".about__media .clip"), aboutCard = $(".about__card");
  add(aboutClip, (el, m) => {
    const k = 1 - easeOut(m.enter);
    if (innerWidth > 860) el.style.clipPath = `inset(${k * 22}% ${k * 22}% ${k * 22}% ${k * 22}% round 18px)`;
    el.firstElementChild.style.scale = (1.4 - .4 * easeOut(m.enter)).toFixed(4);
  });
  add(aboutCard, (el, m) => {
    const k = 1 - easeOut(clamp(m.enter * 1.2 - .15));
    el.style.translate = innerWidth > 860 ? `${k * 160}px ${k * 50}px` : `0 ${k * 60}px`;
  });

  $$(".cap-card").forEach(card => add(card, (el, m) => {
    if (innerWidth <= 860) { el.style.translate = ""; return; }
    const sp = [0, .09, .18][el._col || 0];
    el.style.translate = `0 ${(m.center * sp * m.vh).toFixed(1)}px`;
  }));

  $$(".arch__item").forEach((it, i) => add(it, (el, m) => {
    if (isMobile()) { el.style.translate = ""; return; }
    const k = 1 - easeOut(m.enter);
    el.style.translate = `${k * (i % 2 ? 60 : -60)}px 0`;
  }));

  add(expList, (el, m) => {
    const p = clamp((m.vh * .55 - m.top) / m.h);
    expLine.style.transform = `scaleY(${p})`;
  });
  $$(".exp-card").forEach(card => add(card, (el, m) => {
    const d = Math.abs(m.center + .02);
    el.style.scale = (1 - clamp(d - .12, 0, .6) * .14).toFixed(4);
    el.style.opacity = (1 - clamp(d - .18, 0, .55) * 1.3).toFixed(3);
    el.classList.toggle("is-focus", d < .2);
  }));

  $$(".project").forEach((card, i) => add(card, (el, m) => {
    const e = easeOut(clamp((m.vh - m.top) / (m.vh * .75)));
    const mob = isMobile();
    el.style.translate = `0 ${((1 - e) * (mob ? 50 : 140 + i * 80)).toFixed(1)}px`;
    el.style.rotate = `x ${((1 - e) * (mob ? 10 : 24)).toFixed(2)}deg`;
    el.style.opacity = (.15 + .85 * e).toFixed(3);
  }));

  add($(".contact__cta"), (el, m) => {
    const e = easeOut(clamp((m.vh - m.top) / (m.vh * .85)));
    el.style.scale = (.84 + .16 * e).toFixed(4);
    el.style.borderRadius = `${70 - 44 * e}px`;
  });

  add($(".footer__word"), (el, m) => {
    const e = isMobile() ? 1 : easeOut(clamp((m.vh - m.top) / (m.h * 1.2)));
    el.firstElementChild.style.translate = `0 ${((1 - e) * 100).toFixed(2)}%`;
  });

  $$(".band__row").forEach(row => add(row, (el, m) => {
    const dir = +el.dataset.dir;
    el.style.transform = `translate3d(calc(-22% + ${((m.thru - .5) * dir * vwNow() * .55).toFixed(1)}px),0,0)`;
  }));

  function layoutCols() {
    $$(".cap-card").forEach(c => {
      const w = c.parentElement.clientWidth / 3;
      c._col = Math.min(2, Math.round(c.offsetLeft / w));
    });
  }
  layoutCols();
  addEventListener("resize", () => { clearTimeout(layoutCols.t); layoutCols.t = setTimeout(layoutCols, 160); });

  /* ---------------------------------------------------------
     LOOP
     --------------------------------------------------------- */
  const word = $(".hero__word span");
  const frameEl = $(".hero__frame"), l1 = $(".hero__l1"), l2 = $(".hero__l2");
  const heroFade = $$(".hero__top, .hero__cta, .hero__bar, .rail-left, .rail-right");
  const pMedia = $$("[data-parallax-media]");
  const prog = $(".progress i");
  const mouse = { x: 0, y: 0 }, sm = { x: 0, y: 0 };
  addEventListener("pointermove", e => { mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5; }, { passive: true });

  let sy = scrollY, lastY = scrollY, dir = 0, prevNow = performance.now();
  const t0 = prevNow;

  function frame(now) {
    requestAnimationFrame(frame);
    const time = reduce ? 4 : (now - t0) / 1000;
    const y = scrollY, vh = innerHeight;
    const dt = Math.min(.1, (now - prevNow) / 1000); prevNow = now;
    const k = 1 - Math.pow(.9, dt * 60);
    sy = reduce ? y : lerp(sy, y, k);
    if (Math.abs(sy - y) < .1) sy = y;
    if (Math.abs(y - lastY) > 3) dir = Math.sign(y - lastY);
    lastY = y;
    sm.x = lerp(sm.x, mouse.x, k * .5); sm.y = lerp(sm.y, mouse.y, k * .5);
    const off = y - sy;

    nav.classList.toggle("is-scrolled", y > 40);
    nav.classList.toggle("is-hidden", y > vh * .8 && dir > 0 && !menu.classList.contains("is-open"));
    const max = document.documentElement.scrollHeight - vh;
    prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    // hero: sai de cena enquanto o conteúdo cobre
    const hp = clamp(sy / vh, 0, 1.2);
    if (!reduce && hp < 1.2) {
      word.style.transform = `translate3d(${-sm.x * 30 - hp * 260}px, ${hp * 80 - sm.y * 14}px, 0)`;
      word.style.opacity = 1 - hp * .9;
      if (deskMQ.matches) {
        orbCanvas.style.transform = `translate3d(${sm.x * 26}px, ${sm.y * 22}px, 0) scale(${1 + hp * 1.7})`;
        orbCanvas.style.opacity = clamp(1 - hp * 1.15);
        l1.style.translate = `${-hp * 30}vw 0`;
        l2.style.translate = `${hp * 30}vw 0`;
        heroFade.forEach(el => (el.style.opacity = clamp(1 - hp * 2.2)));
        frameEl.style.scale = (1 - hp * .08).toFixed(4);
        frameEl.style.borderRadius = `${30 + hp * 40}px`;
        frameEl.style.filter = `brightness(${1 - hp * .55})`;
      } else {
        // mobile: o hero rola normalmente, só um parallax leve no objeto e nas palavras
        orbCanvas.style.transform = `translate3d(0, ${hp * 120}px, 0) scale(${1 + hp * .25})`;
        orbCanvas.style.opacity = "";
        l1.style.translate = `${-hp * 12}vw 0`;
        l2.style.translate = `${hp * 12}vw 0`;
        heroFade.forEach(el => (el.style.opacity = ""));
        frameEl.style.scale = ""; frameEl.style.borderRadius = ""; frameEl.style.filter = "";
      }
    }

    if (!reduce) {
      // leituras primeiro, escritas depois
      const reads = scrubs.map(s => s.el.getBoundingClientRect());
      const mreads = pMedia.map(m => m.parentElement.getBoundingClientRect());
      scrubs.forEach((s, i) => {
        const r = reads[i], top = r.top + off, h = r.height;
        if (top > vh * 1.3 || top + h < -vh * .3) return;
        s.fn(s.el, {
          top, h, vh,
          enter: clamp((vh - top) / (vh * .8)),
          thru: clamp((vh - top) / (vh + h)),
          center: (top + h / 2 - vh / 2) / vh,
        });
      });
      pMedia.forEach((m, i) => {
        const box = mreads[i];
        if (box.bottom < -100 || box.top > vh + 100) return;
        const p = (box.top + off + box.height / 2 - vh / 2) / (vh / 2 + box.height / 2);
        m.style.transform = `translate3d(0, ${clamp(p, -1, 1) * box.height * -.1}px, 0)`;
      });
    }

    if (orb && orb.visible && hp < 1.1) orb.draw((gl, U) => {
      gl.uniform1f(U.uTime, time);
      gl.uniform2f(U.uMouse, sm.x, sm.y);
      gl.uniform1f(U.uScroll, hp);
    });
    silks.forEach(s => {
      if (!s.visible) return;
      s.draw((gl, U) => { gl.uniform1f(U.uTime, time); gl.uniform1f(U.uSeed, s.seed); });
    });
  }
  requestAnimationFrame(frame);
})();
