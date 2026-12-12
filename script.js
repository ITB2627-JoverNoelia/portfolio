// 1. Simulate Cyber Breach (Secure <-> Critical Alert)
function toggleAttack() {
  const body = document.body;
  const status = document.getElementById('sys-status');
  const btn = document.getElementById('attack-btn');
  body.classList.toggle('alert-mode');

  if (body.classList.contains('alert-mode')) {
    if (status) status.textContent = '[ALERT] BREACH DETECTED · REDCON 1';
    if (btn) btn.textContent = 'RESTORE SYSTEM';
  } else {
    if (status) status.textContent = '[OK] SYSTEM SECURE · 0 VULNERABILITIES';
    if (btn) btn.textContent = 'SIMULATE BREACH';
  }
}

// 2. Live SOC Telemetry Log
const logLines = [
  '[OK] Perimeter firewall active (0 drops)',
  '[OK] SSH tunnels verified · zero intrusions',
  '[OK] GRC compliance check: 100% passed',
  '[INFO] Operator verified: Noelia Jover (ASIX1B)'
];

let logIndex = 0;
function updateLog() {
  const box = document.getElementById('soc-log');
  if (!box) return;
  const line = document.createElement('div');
  line.textContent = logLines[logIndex % logLines.length];
  box.appendChild(line);
  if (box.children.length > 6) box.removeChild(box.firstChild);
  logIndex++;
}
setInterval(updateLog, 2200);
window.addEventListener('DOMContentLoaded', updateLog);

// 3. POST Form Validation & Project Filter
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('nombre').value.trim();
  const feedback = document.getElementById('form-feedback');
  if (name.length < 2) {
    feedback.textContent = '[ERR] Please enter a valid name.';
    feedback.style.color = '#ef4444';
    return;
  }
  feedback.textContent = `[OK] Encrypted POST transmission queued, ${name}.`;
  feedback.style.color = '#84cc16';
  e.target.reset();
}

function filterProjects(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.project-item').forEach(item => {
    item.style.display = (category === 'all' || item.dataset.cat === category) ? 'block' : 'none';
  });
}

// 4. Electric Surge on Node/File Click
function openWithSurge(e, url, lineIndex) {
  e.preventDefault();
  const el = e.currentTarget;
  const originalHTML = el.innerHTML;
  if (el.classList.contains('btn')) {
    el.textContent = 'OPENING CLASSIFIED FILE...';
  } else {
    el.innerHTML = '<span>⚡</span>OPENING...';
    el.style.boxShadow = '0 0 36px #00ff41';
  }
  const lines = document.querySelectorAll('.node-line');
  if (lines[lineIndex]) lines[lineIndex].classList.add('surge');
  setTimeout(() => {
    el.innerHTML = originalHTML;
    el.style.boxShadow = '';
    if (lines[lineIndex]) lines[lineIndex].classList.remove('surge');
    window.location.href = url;
  }, 600);
}

// 5. Live Local Time Clock
function updateClock() {
  const el = document.getElementById('utc-clock');
  if (!el) return;
  const now = new Date();
  el.textContent = 'LOCAL ' + now.toLocaleTimeString('en-GB', { hour12: false });
}
setInterval(updateClock, 1000);
window.addEventListener('DOMContentLoaded', updateClock);

// 6. Full Multi-Page Language Switcher (EN / ES / IT)
const i18n = {
  en: {
    nav: ['Command Center', 'All Projects', 'File 01', 'File 02'],
    title: 'Cybersecurity & GRC Command Center',
    sub: 'Welcome to my operational portfolio.',
    featTitle: 'Featured Operations',
    f1Title: 'FILE 01 // Incident Log Analyzer',
    f1Desc: 'Python pipeline that parses CSV/JSON/XML incident logs and generates structured audit reports.',
    f2Title: 'FILE 02 // Hardened 3-Router Network',
    f2Desc: 'Segmented Cisco topology using static routing, serial links, and Standard/Extended ACLs.',
    openBtn: 'Open File →',
    logTitle: 'Live SOC Log',
    contactTitle: 'Encrypted Contact (POST)',
    sendBtn: 'Send via POST →',
    backBtn: '← Back to Command Center'
  },
  es: {
    nav: ['Centro de Mando', 'Todos los Proyectos', 'Expediente 01', 'Expediente 02'],
    title: 'Centro de Mando · Ciberseguridad y GRC',
    sub: 'Bienvenido a mi portfolio operativo.',
    featTitle: 'Operaciones Destacadas',
    f1Title: 'EXPEDIENTE 01 // Analizador de Incidencias',
    f1Desc: 'Pipeline en Python que procesa logs CSV/JSON/XML y genera informes de auditoría.',
    f2Title: 'EXPEDIENTE 02 // Red Segura 3 Routers',
    f2Desc: 'Topología Cisco segmentada con rutas estáticas, enlaces serie y ACLs.',
    openBtn: 'Abrir Expediente →',
    logTitle: 'Log SOC en Vivo',
    contactTitle: 'Contacto Cifrado (POST)',
    sendBtn: 'Enviar por POST →',
    backBtn: '← Volver al Centro de Mando'
  },
  it: {
    nav: ['Centro di Comando', 'Tutti i Progetti', 'Fascicolo 01', 'Fascicolo 02'],
    title: 'Centro di Comando · Cybersecurity e GRC',
    sub: 'Benvenuto nel mio portfolio operativo.',
    featTitle: 'Operazioni in Evidenza',
    f1Title: 'FASCICOLO 01 // Analizzatore di Incidenti',
    f1Desc: 'Pipeline Python che elabora log CSV/JSON/XML e genera report di audit.',
    f2Title: 'FASCICOLO 02 // Rete Sicura 3 Router',
    f2Desc: 'Topologia Cisco segmentata con routing statico, link seriali e ACL.',
    openBtn: 'Apri Fascicolo →',
    logTitle: 'Log SOC in Diretta',
    contactTitle: 'Contatto Cifrato (POST)',
    sendBtn: 'Invia via POST →',
    backBtn: '← Torna al Centro di Comando'
  }
};

function setLang(lang, btn) {
  localStorage.setItem('soc_lang', lang);
  document.querySelectorAll('header .filter-btn').forEach(b => {
    b.classList.toggle('active', b.textContent.toLowerCase() === lang);
  });
  const d = i18n[lang];
  if (!d) return;
  document.querySelectorAll('header nav a').forEach((a, i) => { if (d.nav[i]) a.textContent = d.nav[i]; });
  const t = document.getElementById('hero-title'); if (t) t.textContent = d.title;
  const s = document.getElementById('hero-sub'); if (s) s.textContent = d.sub;

  if (t) {
    const h2s = document.querySelectorAll('main h2');
    if (h2s[0]) h2s[0].textContent = d.featTitle;
    if (h2s[1]) h2s[1].textContent = d.logTitle;
    if (h2s[2]) h2s[2].textContent = d.contactTitle;
    const folders = document.querySelectorAll('.folder');
    if (folders[0]) {
      folders[0].querySelector('h3').textContent = d.f1Title;
      folders[0].querySelector('p').textContent = d.f1Desc;
      folders[0].querySelector('.btn').textContent = d.openBtn;
    }
    if (folders[1]) {
      folders[1].querySelector('h3').textContent = d.f2Title;
      folders[1].querySelector('p').textContent = d.f2Desc;
      folders[1].querySelector('.btn').textContent = d.openBtn;
    }
    const sb = document.querySelector('form button[type="submit"]');
    if (sb) sb.textContent = d.sendBtn;
  } else {
    const p = window.location.pathname;
    const h1 = document.querySelector('main h1');
    const lead = document.querySelector('main section p');
    const h2 = document.querySelector('main h2');
    document.querySelectorAll('main a.btn').forEach(a => {
      if (a.getAttribute('href') === 'index.html') a.textContent = d.backBtn;
    });
    if (p.includes('proyecto1') && h1) {
      h1.textContent = lang === 'es' ? 'Analizador de Incidencias y Pipeline XML (TA04)' : lang === 'it' ? 'Analizzatore di Incidenti e Pipeline XML (TA04)' : 'Incident Analyzer & XML Pipeline (TA04)';
      if (lead) lead.textContent = lang === 'es' ? 'Proyecto real de Llenguatge de Marques (MDS): filtra incidencias válidas y corruptas desde CSV/JSON/XML y genera un panel web.' : lang === 'it' ? 'Progetto reale di Markup Languages (MDS): filtra incidenti validi e corrotti da CSV/JSON/XML e genera una dashboard web.' : 'Real project developed for Markup Languages (MDS): separates valid vs corrupted records from CSV/JSON/XML and serves a live web dashboard.';
      if (h2) h2.textContent = lang === 'es' ? 'Probar una Línea de Log' : lang === 'it' ? 'Testa una Riga di Log' : 'Test a Log Line';
      const h3s = document.querySelectorAll('main h3');
      if (h3s[0]) h3s[0].textContent = lang === 'es' ? 'Vista Previa del Proyecto' : lang === 'it' ? 'Anteprima del Progetto' : 'Project Preview';
      if (h3s[1]) h3s[1].textContent = lang === 'es' ? 'Tecnologías e Impacto' : lang === 'it' ? 'Tecnologie e Impatto' : 'Tech Stack & Impact';
      const p2 = h3s[1] ? h3s[1].nextElementSibling : null;
      if (p2) p2.textContent = lang === 'es' ? 'Python 3.13, XML, JSON, CSV, interfaz_web_pro.py. Validación automática y panel web de incidencias filtradas.' : lang === 'it' ? 'Python 3.13, XML, JSON, CSV, interfaz_web_pro.py. Validazione automatica e dashboard web degli incidenti.' : 'Python 3.13, XML, JSON, CSV, interfaz_web_pro.py. Automated data validation and instant web visualization of filtered vs. discarded incidents.';
      const ghBtn = document.querySelector('main article a.btn');
      if (ghBtn) ghBtn.textContent = lang === 'es' ? 'Abrir Web TA04 en Vivo ↗' : lang === 'it' ? 'Apri Web TA04 Live ↗' : 'Open Live TA04 Web ↗';
    } else if (p.includes('proyecto2') && h1) {
      h1.textContent = lang === 'es' ? 'Red Segura de 3 Routers y ACLs' : lang === 'it' ? 'Rete Sicura a 3 Router e ACL' : 'Hardened 3-Router Network & ACLs';
      if (lead) lead.textContent = lang === 'es' ? 'Diseñada en Cisco Packet Tracer: red segmentada con 3 routers, enlaces serie, rutas estáticas y listas de control de acceso (ACL).' : lang === 'it' ? 'Progettata in Cisco Packet Tracer: rete segmentata con 3 router, link seriali, routing statico e Access Control List (ACL).' : 'Designed and deployed in Cisco Packet Tracer: segmented corporate network with 3 routers, serial links, static routing, and ACLs.';
      if (h2) h2.textContent = lang === 'es' ? 'Probar Acceso de Paquetes' : lang === 'it' ? 'Testa Accesso Pacchetti' : 'Test Packet Access';
      const aclBtn = document.querySelector('main button.btn');
      if (aclBtn) aclBtn.textContent = lang === 'es' ? 'Comprobar ACL →' : lang === 'it' ? 'Verifica ACL →' : 'Run ACL Check →';
    } else if (p.includes('proyectos') && h1) {
      h1.textContent = lang === 'es' ? 'Todas las Operaciones y Proyectos' : lang === 'it' ? 'Tutte le Operazioni e Progetti' : 'All Operations & Projects';
      if (lead) lead.textContent = lang === 'es' ? 'Filtra por categoría usando JavaScript:' : lang === 'it' ? 'Filtra per categoria con JavaScript:' : 'Filter by domain using JavaScript:';
      const fBtns = document.querySelectorAll('.filter-bar .filter-btn');
      if (fBtns[0]) fBtns[0].textContent = lang === 'es' ? 'Todos' : lang === 'it' ? 'Tutti' : 'All';
      if (fBtns[1]) fBtns[1].textContent = lang === 'es' ? 'Ciberseguridad / Python' : lang === 'it' ? 'Cybersecurity / Python' : 'Cybersecurity / Python';
      if (fBtns[2]) fBtns[2].textContent = lang === 'es' ? 'Redes / Sistemas' : lang === 'it' ? 'Reti / Sistemi' : 'Networks / Systems';
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('soc_lang');
  if (saved && i18n[saved]) setLang(saved, null);
});
