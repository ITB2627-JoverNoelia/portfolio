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
