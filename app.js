/* ==========================================================================
   WAKHTU — démo interactive
   Données fictives. Aucune donnée n'est envoyée ni conservée.
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. Données de démonstration
   -------------------------------------------------------------------------- */

let SITES = [
  { name: 'Plateau', color: '#1B6B52', manager: 'Moussa Ndiaye' },
  { name: 'Almadies', color: '#E9B44C', manager: 'Mamadou Kane' },
  { name: 'Thiès', color: '#E4572E', manager: 'Abdoulaye Sarr' }
];

const EMPLOYEES = [
  { id: 'awa-diop', name: 'Awa Diop', role: 'Responsable caisse', site: 'Plateau', pin: '1234', status: 'present', checkIn: '07:58', checkOut: null, otWeek: 2.5, salary: 280000, contract: 'CDI', since: 'mars 2021' },
  { id: 'moussa-ndiaye', name: 'Moussa Ndiaye', role: 'Gérant', site: 'Plateau', pin: '1111', status: 'present', checkIn: '07:45', checkOut: null, otWeek: 2, salary: 450000, contract: 'CDI', since: 'janvier 2018' },
  { id: 'fatou-sow', name: 'Fatou Sow', role: 'Vendeuse', site: 'Plateau', pin: '2345', status: 'late', checkIn: '08:17', checkOut: null, otWeek: 0.5, salary: 180000, contract: 'CDI', since: 'juin 2022' },
  { id: 'ibrahima-fall', name: 'Ibrahima Fall', role: 'Magasinier', site: 'Plateau', pin: '4321', status: 'present', checkIn: '08:02', checkOut: null, otWeek: 1.5, salary: 200000, contract: 'CDI', since: 'septembre 2020' },
  { id: 'mariama-cisse', name: 'Mariama Cissé', role: 'Comptable', site: 'Plateau', pin: '5678', status: 'present', checkIn: '07:49', checkOut: null, otWeek: 0, salary: 320000, contract: 'CDI', since: 'mai 2019' },
  { id: 'ndeye-seck', name: 'Ndeye Seck', role: 'Assistante RH', site: 'Plateau', pin: '6789', status: 'present', checkIn: '08:04', checkOut: null, otWeek: 1, salary: 240000, contract: 'CDI', since: 'février 2023' },
  { id: 'babacar-sy', name: 'Babacar Sy', role: 'Chauffeur', site: 'Plateau', pin: '7890', status: 'present', checkIn: '07:40', checkOut: null, otWeek: 2, salary: 190000, contract: 'CDI', since: 'novembre 2019' },
  { id: 'adama-traore', name: 'Adama Traoré', role: 'Stagiaire', site: 'Plateau', pin: '8901', status: 'late', checkIn: '08:10', checkOut: null, otWeek: 0, salary: 100000, contract: 'Stage', since: 'octobre 2026', until: 'mars 2027' },
  { id: 'alioune-ndour', name: 'Alioune Ndour', role: 'Agent de sécurité', site: 'Plateau', pin: '9012', status: 'present', checkIn: '06:00', checkOut: null, otWeek: 3, salary: 170000, contract: 'CDI', since: 'avril 2020' },
  { id: 'aminata-ba', name: 'Aminata Ba', role: 'Vendeuse', site: 'Almadies', pin: '1357', status: 'present', checkIn: '07:55', checkOut: null, otWeek: 1, salary: 180000, contract: 'CDI', since: 'juillet 2021' },
  { id: 'cheikh-gueye', name: 'Cheikh Gueye', role: 'Livreur', site: 'Almadies', pin: '2468', status: 'late', checkIn: '08:26', checkOut: null, otWeek: 1.5, salary: 175000, contract: 'CDD', since: 'janvier 2024', until: 'décembre 2026' },
  { id: 'aissatou-camara', name: 'Aïssatou Camara', role: 'Vendeuse', site: 'Almadies', pin: '3579', status: 'present', checkIn: '08:01', checkOut: null, otWeek: 0, salary: 180000, contract: 'CDI', since: 'août 2022' },
  { id: 'sokhna-mbaye', name: 'Sokhna Mbaye', role: 'Caissière', site: 'Almadies', pin: '4680', status: 'present', checkIn: '07:59', checkOut: null, otWeek: 0.5, salary: 190000, contract: 'CDI', since: 'mars 2023' },
  { id: 'ndiasse-dieng', name: 'Ndiasse Dieng', role: 'Vendeur', site: 'Almadies', pin: '5791', status: 'leave', checkIn: null, checkOut: null, otWeek: 0, salary: 180000, contract: 'CDI', since: 'juin 2021' },
  { id: 'mamadou-kane', name: 'Mamadou Kane', role: 'Responsable site', site: 'Almadies', pin: '6802', status: 'present', checkIn: '07:42', checkOut: null, otWeek: 1, salary: 300000, contract: 'CDI', since: 'février 2019' },
  { id: 'khady-faye', name: 'Khady Faye', role: 'Vendeuse', site: 'Thiès', pin: '7913', status: 'absent', checkIn: null, checkOut: null, otWeek: 0, salary: 180000, contract: 'CDD', since: 'septembre 2024', until: 'septembre 2027' },
  { id: 'abdoulaye-sarr', name: 'Abdoulaye Sarr', role: 'Technicien', site: 'Thiès', pin: '8024', status: 'present', checkIn: '07:57', checkOut: null, otWeek: 1, salary: 220000, contract: 'CDI', since: 'décembre 2020' },
  { id: 'modou-thiam', name: 'Modou Thiam', role: 'Livreur', site: 'Thiès', pin: '9135', status: 'late', checkIn: '08:12', checkOut: null, otWeek: 1.5, salary: 175000, contract: 'CDD', since: 'mai 2023', until: 'mai 2027' },
  { id: 'lamine-kone', name: 'Lamine Koné', role: 'Magasinier', site: 'Thiès', pin: '1246', status: 'absent', checkIn: null, checkOut: null, otWeek: 0, salary: 200000, contract: 'CDI', since: 'octobre 2021' },
  { id: 'coumba-niang', name: 'Coumba Niang', role: 'Vendeuse', site: 'Thiès', pin: '2357', status: 'present', checkIn: '08:03', checkOut: null, otWeek: 0.5, salary: 180000, contract: 'CDI', since: 'avril 2022' },
  { id: 'samba-gaye', name: 'Samba Gaye', role: 'Manutentionnaire', site: 'Thiès', pin: '3468', status: 'absent', checkIn: null, checkOut: null, otWeek: 0, salary: 160000, contract: 'CDD', since: 'janvier 2025', until: 'janvier 2027', noSmartphone: true },
  { id: 'awa-ndiaye', name: 'Awa Ndiaye', role: 'Caissière', site: 'Plateau', pin: '4579', status: 'present', checkIn: '07:51', checkOut: null, otWeek: 1, salary: 190000, contract: 'CDI', since: 'novembre 2022' }
];

const AVATAR_COLORS = ['terra', 'gold', 'green', 'blue', 'mocha', 'red'];

const DEMO_PHONES = [
  '+221 77 512 34 08', '+221 76 843 21 56', '+221 78 129 47 90', '+221 70 634 82 15',
  '+221 77 208 93 41', '+221 76 351 76 02', '+221 78 947 10 63', '+221 77 086 52 37',
  '+221 70 415 68 29', '+221 76 729 34 81', '+221 78 563 90 14', '+221 77 341 27 65',
  '+221 76 095 48 72', '+221 70 872 16 39', '+221 78 234 59 06', '+221 77 618 73 25',
  '+221 76 402 85 91', '+221 78 750 21 48', '+221 70 129 64 83', '+221 77 983 40 17',
  '+221 76 516 09 54', '+221 78 347 62 90'
];

const DEPENDENT_COUNTS = [2, 3, 1, 4, 1, 0, 2, 0, 3, 1, 2, 0, 2, 3, 1, 2, 0, 1, 2, 3, 1, 2];
const LEAVE_TAKEN = [6, 4, 2, 8, 5, 3, 7, 0, 4, 6, 2, 5, 3, 8, 4, 1, 6, 3, 5, 2, 4, 6];
const PAY_METHODS = ['Wave', 'Orange Money', 'Virement bancaire', 'Espèces'];

EMPLOYEES.forEach((emp, i) => {
  emp.avatarClass = AVATAR_COLORS[i % AVATAR_COLORS.length];
  emp.initials = emp.name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase();
  emp.phone = DEMO_PHONES[i % DEMO_PHONES.length];
  emp.emergencyPhone = DEMO_PHONES[(i + 7) % DEMO_PHONES.length];
  emp.dependents = DEPENDENT_COUNTS[i] ?? 0;
  emp.leaveAcquired = 24;
  emp.leaveTaken = LEAVE_TAKEN[i] ?? 0;
  emp.leaveBalance = Math.max(0, emp.leaveAcquired - emp.leaveTaken);
  emp.cnssNumber = `SN-${2018 + (i % 7)}-${String(10450 + i * 137).padStart(6, '0')}`;
  emp.ipresNumber = `IP-${2017 + (i % 8)}-${String(20810 + i * 193).padStart(6, '0')}`;
  emp.paymentMethod = PAY_METHODS[i % PAY_METHODS.length];
  emp.absences = [];
});

function contractLine(emp) {
  return emp.until
    ? `${emp.contract} · jusqu'au ${emp.until}`
    : `${emp.contract} · depuis ${emp.since}`;
}

const INITIAL_EVENTS = [
  { id: 'ev1', name: 'Awa Diop', kind: 'in', time: '07:58', site: 'Plateau' },
  { id: 'ev2', name: 'Moussa Ndiaye', kind: 'in', time: '07:45', site: 'Plateau' },
  { id: 'ev3', name: 'Fatou Sow', kind: 'late', time: '08:17', site: 'Plateau' },
  { id: 'ev4', name: 'Aminata Ba', kind: 'in', time: '07:55', site: 'Almadies' },
  { id: 'ev5', name: 'Cheikh Gueye', kind: 'late', time: '08:26', site: 'Almadies' },
  { id: 'ev6', name: 'Sokhna Mbaye', kind: 'in', time: '07:59', site: 'Almadies' },
  { id: 'ev7', name: 'Modou Thiam', kind: 'late', time: '08:12', site: 'Thiès' },
  { id: 'ev8', name: 'Abdoulaye Sarr', kind: 'in', time: '07:57', site: 'Thiès' }
];

const LATE_TOLERANCE = 5;
const STORAGE_KEY = 'wakhtu.company.v1';
const SESSION_KEY = 'wakhtu.manager.v1';
const KIOSK_KEY = 'wakhtu.kiosk.location.v1';
const SITE_COLORS = ['#1B6B52', '#E9B44C', '#E4572E', '#2F6FED', '#8A5A44', '#D64545'];

const DEFAULT_COMPANY = {
  name: 'Teranga Market',
  sector: 'Commerce de détail',
  manager: 'Moussa Ndiaye',
  managerRole: 'Directeur général',
  code: '2026',
  photo: true,
  otBudget: 40000,
  sites: [
    { name: 'Plateau', color: '#1B6B52', manager: 'Moussa Ndiaye' },
    { name: 'Almadies', color: '#E9B44C', manager: 'Mamadou Kane' },
    { name: 'Thiès', color: '#E4572E', manager: 'Abdoulaye Sarr' }
  ]
};

function initialsOf(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'WK';
  return parts.map((p) => p[0]).join('').slice(0, 2).toUpperCase();
}

function validCode(value) {
  return /^\d{4}$/.test(String(value || '').trim());
}

function normalizeCompany(raw) {
  const base = JSON.parse(JSON.stringify(DEFAULT_COMPANY));
  const src = raw && typeof raw === 'object' ? raw : {};
  const merged = {
    ...base,
    ...src,
    name: String(src.name || base.name).trim().slice(0, 40) || base.name,
    sector: String(src.sector || base.sector).trim().slice(0, 40) || base.sector,
    manager: String(src.manager || base.manager).trim().slice(0, 40) || base.manager,
    managerRole: String(src.managerRole || base.managerRole).trim().slice(0, 40) || base.managerRole,
    code: validCode(src.code) ? String(src.code) : base.code,
    photo: src.photo !== false,
    otBudget: Number.isFinite(Number(src.otBudget)) ? Math.max(0, Math.round(Number(src.otBudget))) : base.otBudget
  };
  let sites = Array.isArray(src.sites) ? src.sites : base.sites;
  sites = sites
    .map((site, i) => {
      const name = String((typeof site === 'string' ? site : site?.name) || '').trim().slice(0, 30);
      if (!name) return null;
      return {
        name,
        color: (typeof site === 'object' && site?.color) || SITE_COLORS[i % SITE_COLORS.length],
        manager: (typeof site === 'object' && String(site?.manager || '').trim()) || ''
      };
    })
    .filter(Boolean);
  const seen = new Set();
  sites = sites.filter((site) => {
    const key = site.name.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 6);
  merged.sites = sites.length ? sites : base.sites;
  merged.initials = initialsOf(merged.name);
  return merged;
}

function loadCompany() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return normalizeCompany(DEFAULT_COMPANY);
    return normalizeCompany(JSON.parse(raw));
  } catch (err) {
    return normalizeCompany(DEFAULT_COMPANY);
  }
}

function saveCompany() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(company));
  } catch (err) { /* stockage local indisponible : la démo continue */ }
}

function loadKioskLocation() {
  try {
    return String(localStorage.getItem(KIOSK_KEY) || '').slice(0, 50);
  } catch (err) {
    return '';
  }
}

function saveKioskLocation(value) {
  try {
    if (value) localStorage.setItem(KIOSK_KEY, value);
    else localStorage.removeItem(KIOSK_KEY);
  } catch (err) { /* stockage local indisponible : la démo continue */ }
}

let company = loadCompany();

EMPLOYEES.forEach((emp) => { emp.baseSite = emp.site; });

function applySitesToEmployees() {
  const siteNames = SITES.map((s) => s.name);
  if (!siteNames.length) return;
  const homeOrder = ['Plateau', 'Almadies', 'Thiès'];
  EMPLOYEES.forEach((emp) => {
    if (!emp.baseSite) emp.baseSite = emp.site;
    if (siteNames.includes(emp.baseSite)) {
      emp.site = emp.baseSite;
    } else {
      const idx = homeOrder.indexOf(emp.baseSite);
      emp.site = siteNames[Math.max(0, idx) % siteNames.length];
    }
  });
}

function syncSitesFromCompany() {
  SITES = company.sites.map((site, i) => ({
    name: site.name,
    color: site.color || SITE_COLORS[i % SITE_COLORS.length],
    manager: site.manager || ''
  }));
  applySitesToEmployees();
}

function companyInitials() {
  return initialsOf(company.name);
}

function siteManager(siteName) {
  const configured = company.sites.find((s) => s.name === siteName)?.manager;
  if (configured) return configured;
  const candidate = EMPLOYEES.find((e) => e.site === siteName && /gérant|responsable|manager|directeur/i.test(e.role));
  return candidate ? candidate.name : company.manager;
}

syncSitesFromCompany();

/* --------------------------------------------------------------------------
   2. Temps réel — heure locale de Dakar (GMT)
   -------------------------------------------------------------------------- */

const KIOSK_TZ = 'Africa/Dakar';
const SHIFT_START_MIN = 8 * 60;
const SHIFT_END_MIN = 17 * 60;

const DAKAR_PARTS = new Intl.DateTimeFormat('en-GB', {
  timeZone: KIOSK_TZ,
  weekday: 'short',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false
});

function dakarParts(date = new Date()) {
  const p = DAKAR_PARTS.formatToParts(date).reduce((acc, part) => {
    if (part.type !== 'literal') acc[part.type] = part.value;
    return acc;
  }, {});
  return {
    weekday: p.weekday,
    year: Number(p.year),
    month: Number(p.month),
    day: Number(p.day),
    hour: Number(p.hour) % 24,
    minute: Number(p.minute),
    second: Number(p.second)
  };
}

/* Lundi = 0 … dimanche = 6, calculé à l'heure de Dakar. */
function dakarWeekdayIndex(date = new Date()) {
  const map = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };
  return map[dakarParts(date).weekday] ?? 0;
}

/* La démo rejoue une journée de vendredi. Le scénario reste lisible même
   si on l'ouvre un dimanche à 2 h du matin : les arrivées du matin sont
   déjà passées, et l'horloge réelle de Dakar reste affichée sur le kiosque. */
const SCENARIO_WEEKDAY = 4;
const SCENARIO_OPEN_MIN = 8 * 60 + 32;

function scenarioBase() {
  const now = new Date();
  const back = (dakarWeekdayIndex(now) - SCENARIO_WEEKDAY + 7) % 7;
  const day = new Date(now.getTime() - back * 86400000);
  const d = dakarParts(day);
  const real = dakarParts(now);
  const realMin = real.hour * 60 + real.minute;
  const daytime = realMin >= SCENARIO_OPEN_MIN && realMin < 20 * 60;
  const hour = daytime ? real.hour : Math.floor(SCENARIO_OPEN_MIN / 60);
  const minute = daytime ? real.minute : SCENARIO_OPEN_MIN % 60;
  return new Date(Date.UTC(d.year, d.month - 1, d.day, hour, minute, 0));
}

const SCENARIO_BASE = scenarioBase();
const SCENARIO_BOOT = Date.now();

/* Horloge du scénario : figée au vendredi de la semaine, puis avance en direct. */
function demoNow() { return new Date(SCENARIO_BASE.getTime() + (Date.now() - SCENARIO_BOOT)); }

/* Horloge réelle de Dakar, affichée en complément sur le kiosque. */
function realNow() { return new Date(); }

/* Clés de date du scénario, pour les absences et les justificatifs. */
function dayKey(offset = 0) {
  const d = new Date(SCENARIO_BASE.getTime() + offset * 86400000);
  const p = dakarParts(d);
  return `${p.year}-${pad(p.month)}-${pad(p.day)}`;
}

const ABSENCE_DATE_FMT = new Intl.DateTimeFormat('fr-FR', {
  timeZone: KIOSK_TZ, day: 'numeric', month: 'short'
});

function dayLabel(iso) {
  if (!iso) return '—';
  if (iso === dayKey(0)) return "Aujourd'hui";
  if (iso === dayKey(-1)) return 'Hier';
  const [y, m, d] = iso.split('-').map(Number);
  return ABSENCE_DATE_FMT.format(new Date(Date.UTC(y, m - 1, d, 12)));
}

function initDemoAbsences() {
  const today = dayKey(0);
  const add = (id, absence) => {
    const emp = employeeById(id);
    if (emp) emp.absences = [absence, ...(emp.absences || [])];
  };

  add('khady-faye', {
    id: 'abs-khady-1', date: today, type: 'Retard exceptionnel', status: 'unjustified',
    reason: 'Transport perturbé ce matin. Aucun justificatif transmis pour le moment.',
    document: null, submittedAt: null, reviewedBy: null
  });
  add('lamine-kone', {
    id: 'abs-lamine-1', date: today, type: 'Maladie', status: 'justified',
    reason: 'Certificat médical transmis par la famille.', document: 'certificat-medical-lamine.pdf',
    submittedAt: '08:05', reviewedBy: 'Moussa Ndiaye'
  });
  add('samba-gaye', {
    id: 'abs-samba-1', date: today, type: 'Urgence familiale', status: 'unjustified',
    reason: 'Aucune nouvelle depuis l’appel du matin. Le responsable attend un justificatif.',
    document: null, submittedAt: null, reviewedBy: null
  });
  add('awa-diop', {
    id: 'abs-awa-1', date: dayKey(-18), type: 'Maladie', status: 'justified',
    reason: 'Grippe, deux jours d’arrêt.', document: 'arret-maladie-awa.pdf',
    submittedAt: '07:45', reviewedBy: 'Moussa Ndiaye'
  });
  add('fatou-sow', {
    id: 'abs-fatou-1', date: dayKey(-9), type: 'Urgence familiale', status: 'justified',
    reason: 'Décès dans la famille.', document: 'justificatif-fatou.pdf',
    submittedAt: '09:10', reviewedBy: 'Moussa Ndiaye'
  });
  add('modou-thiam', {
    id: 'abs-modou-1', date: dayKey(-26), type: 'Retard exceptionnel', status: 'justified',
    reason: 'Panne de moto, arrivée à 10 h.', document: 'constat-panne.pdf',
    submittedAt: '10:20', reviewedBy: 'Abdoulaye Sarr'
  });
}

initDemoAbsences();

function pad(n) { return String(n).padStart(2, '0'); }

function formatTime(date, seconds = false) {
  const p = dakarParts(date);
  const t = `${pad(p.hour)}:${pad(p.minute)}`;
  return seconds ? `${t}:${pad(p.second)}` : t;
}

const LONG_DATE_FMT = new Intl.DateTimeFormat('fr-FR', {
  timeZone: KIOSK_TZ, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
});
const SHORT_DATE_FMT = new Intl.DateTimeFormat('fr-FR', {
  timeZone: KIOSK_TZ, weekday: 'short', day: 'numeric', month: 'short'
});
const MINI_DATE_FMT = new Intl.DateTimeFormat('fr-FR', {
  timeZone: KIOSK_TZ, weekday: 'long', day: 'numeric', month: 'long'
});

function formatDateLong(date) {
  const raw = LONG_DATE_FMT.format(date);
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function formatDateShort(date) {
  return SHORT_DATE_FMT.format(date);
}

function greetingWord(date = demoNow()) {
  const h = dakarParts(date).hour;
  if (h < 12) return 'Bonjour';
  if (h < 18) return 'Bon après-midi';
  return 'Bonsoir';
}

function shiftLabel() {
  return `${minToTime(SHIFT_START_MIN)} – ${minToTime(SHIFT_END_MIN)}`;
}

function timeToMin(str) {
  if (!str) return null;
  const [h, m] = str.split(':').map(Number);
  return h * 60 + m;
}

function minToLabel(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  return `${h} h ${pad(m)}`;
}

function fmt(n) {
  return new Intl.NumberFormat('fr-FR').format(Math.round(n)).replace(/\u202F/g, '\u00A0');
}

function fmtHours(n) {
  return `${String(n).replace('.', ',')} h`;
}

function hourlyRate(emp) { return emp.salary / 173.33; }

function weeklyOtCost(hours, rate) {
  const first = Math.min(hours, 8);
  const rest = Math.max(0, hours - 8);
  return first * rate * 1.15 + rest * rate * 1.4;
}

function monthlyOtCost(emp) {
  return weeklyOtCost(emp.otWeek, hourlyRate(emp)) * 4;
}

/* --------------------------------------------------------------------------
   Paie sénégalaise — simulation simplifiée CNSS / IPRES / IR
   Les taux et plafonds sont ceux d'une démonstration pédagogique.
   -------------------------------------------------------------------------- */

const PAYROLL_RULES = {
  ceiling: 432000,
  cnssEmployee: 0.056,
  ipresEmployee: 0.056,
  cnssEmployerFamily: 0.07,
  cnssEmployerWork: 0.01,
  cnssEmployerOldAge: 0.028,
  ipresEmployer: 0.028,
  professionalAllowance: 0.30,
  familyReductionPerDependent: 0.10,
  familyReductionMax: 0.30
};

function progressiveIncomeTax(base) {
  const brackets = [
    { width: 50000, rate: 0 },
    { width: 100000, rate: 0.20 },
    { width: 100000, rate: 0.30 },
    { width: 250000, rate: 0.35 },
    { width: Infinity, rate: 0.40 }
  ];
  let remaining = Math.max(0, base);
  let tax = 0;
  for (const bracket of brackets) {
    const chunk = Math.min(remaining, bracket.width);
    tax += chunk * bracket.rate;
    remaining -= chunk;
    if (remaining <= 0) break;
  }
  return tax;
}

function todayAbsence(emp) {
  return (emp.absences || []).find((a) => a.date === dayKey(0) && a.status !== 'resolved') || null;
}

function isAbsenceJustified(emp) {
  const absence = todayAbsence(emp);
  return !!absence && absence.status === 'justified';
}

function absenceDeduction(emp) {
  if (emp.status !== 'absent') return 0;
  if (isAbsenceJustified(emp)) return 0;
  return emp.salary / 30;
}

function payrollParts(emp) {
  const absence = absenceDeduction(emp);
  const basePay = Math.max(0, emp.salary - absence);
  const ot = monthlyOtCost(emp);
  const gross = basePay + ot;
  const exempt = emp.contract === 'Stage' || emp.contract === 'Prestataire';
  const capped = Math.min(gross, PAYROLL_RULES.ceiling);
  const cnssEmployee = exempt ? 0 : capped * PAYROLL_RULES.cnssEmployee;
  const ipresEmployee = exempt ? 0 : capped * PAYROLL_RULES.ipresEmployee;
  const socialEmployee = cnssEmployee + ipresEmployee;
  const taxable = exempt ? 0 : Math.max(0, (gross - socialEmployee) * (1 - PAYROLL_RULES.professionalAllowance));
  const irBefore = progressiveIncomeTax(taxable);
  const familyRate = Math.min(PAYROLL_RULES.familyReductionMax, (emp.dependents || 0) * PAYROLL_RULES.familyReductionPerDependent);
  const ir = Math.max(0, irBefore * (1 - familyRate));
  const net = Math.max(0, gross - socialEmployee - ir);
  const cnssEmployer = exempt ? 0 : capped * (PAYROLL_RULES.cnssEmployerFamily + PAYROLL_RULES.cnssEmployerWork + PAYROLL_RULES.cnssEmployerOldAge);
  const ipresEmployer = exempt ? 0 : capped * PAYROLL_RULES.ipresEmployer;
  const employer = cnssEmployer + ipresEmployer;
  return {
    base: emp.salary, absence, basePay, ot, gross, capped, exempt,
    cnssEmployee, ipresEmployee, socialEmployee, taxable, irBefore, familyRate, ir, net,
    cnssEmployer, ipresEmployer, employer, cost: gross + employer
  };
}

function statusLabel(status) {
  return { present: "À l'heure", late: 'Retard', absent: 'Absent', leave: 'Congé' }[status] || status;
}

function isPointed(emp) { return emp.status === 'present' || emp.status === 'late'; }

function lateMinutes(emp) {
  if (emp.status !== 'late' || !emp.checkIn) return 0;
  return Math.max(0, timeToMin(emp.checkIn) - SHIFT_START_MIN);
}

/* --------------------------------------------------------------------------
   3. État
   -------------------------------------------------------------------------- */

const state = {
  site: 'all',
  panel: 'dashboard',
  teamFilter: 'all',
  teamSearch: '',
  kioskInput: '',
  pendingSync: 3,
  payrollValidated: false,
  events: INITIAL_EVENTS.map((e) => ({ ...e })),
  overlayTimer: null,
  role: 'guest',
  managerUnlocked: false,
  pendingPanel: 'dashboard',
  pendingAction: null,
  reportPeriod: 'week',
  setupEditing: false,
  kioskLocation: loadKioskLocation(),
  actionEmp: null,
  actionKind: 'in',
  employeeCurrent: null,
  employeeTab: 'overview',
  absenceEmp: null,
  tour: { active: false, index: 0, mode: 'tour', remaining: 300 },
  tourTimer: null,
  photo: { emp: null, action: 'in', mode: 'auto', stream: null, timer: null, autoTimer: null, startTimer: null, busy: false, failed: false, preview: null, captured: false },
  audit: INITIAL_EVENTS.map((ev, i) => ({
    id: `audit-${i}`,
    time: ev.time,
    name: ev.name,
    kind: ev.kind,
    site: ev.site,
    text: `${ev.name} ${eventMeta(ev.kind).text}`
  }))
};

try {
  state.managerUnlocked = sessionStorage.getItem(SESSION_KEY) === '1';
} catch (err) { state.managerUnlocked = false; }

/* --------------------------------------------------------------------------
   4. Helpers DOM
   -------------------------------------------------------------------------- */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function avatarMarkup(emp, extra = '') {
  const cls = String(extra || '').trim();
  if (emp && emp.photo) {
    return `<span class="avatar photo ${cls}" style="background-image:url('${emp.photo}')"></span>`;
  }
  return `<span class="avatar ${emp?.avatarClass || 'green'} ${cls}">${emp?.initials || '??'}</span>`;
}

function employeeByName(name) {
  return EMPLOYEES.find((e) => e.name === name);
}

function employeeById(id) {
  return EMPLOYEES.find((e) => e.id === id);
}

function filteredEmployees() {
  return state.site === 'all' ? EMPLOYEES : EMPLOYEES.filter((e) => e.site === state.site);
}

function metrics(list) {
  const rows = list || filteredEmployees();
  const total = rows.length;
  const leave = rows.filter((e) => e.status === 'leave').length;
  const late = rows.filter((e) => e.status === 'late').length;
  const absentRows = rows.filter((e) => e.status === 'absent');
  const absent = absentRows.length;
  const justifiedAbsences = absentRows.filter(isAbsenceJustified).length;
  const unjustifiedAbsences = absent - justifiedAbsences;
  const present = rows.filter((e) => isPointed(e)).length;
  const active = total - leave;
  const rate = active ? Math.round((present / active) * 100) : 0;
  const ot = rows.reduce((sum, e) => sum + e.otWeek, 0);
  const otCost = rows.reduce((sum, e) => sum + weeklyOtCost(e.otWeek, hourlyRate(e)), 0);
  return { rows, total, leave, late, absent, justifiedAbsences, unjustifiedAbsences, present, active, rate, ot, otCost };
}

function eventMeta(kind) {
  switch (kind) {
    case 'in': return { text: 'a pointé son arrivée', badge: "À l'heure", type: 'ok' };
    case 'late': return { text: 'est arrivé en retard', badge: 'Retard', type: 'warn' };
    case 'out': return { text: 'a pointé son départ', badge: 'Départ', type: 'info' };
    case 'call': return { text: 'a pointé par appel manqué', badge: 'Inclusif', type: 'ok' };
    case 'correction': return { text: 'a vu son pointage corrigé par la direction', badge: 'Correction', type: 'info' };
    default: return { text: 'a pointé', badge: 'Pointage', type: 'info' };
  }
}

function addEvent(emp, kind) {
  const time = formatTime(demoNow());
  state.events.unshift({
    id: `ev-${Date.now()}`,
    name: emp.name,
    kind,
    time,
    site: emp.site
  });
  state.events = state.events.slice(0, 12);
  logAudit(`${emp.name} ${eventMeta(kind).text}`, kind, emp.site, time);
}

function logAudit(text, type = 'info', site = '', time = formatTime(demoNow())) {
  state.audit.unshift({
    id: `audit-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    time,
    text,
    type,
    site
  });
  state.audit = state.audit.slice(0, 30);
}

/* --------------------------------------------------------------------------
   5. Toasts & modales
   -------------------------------------------------------------------------- */

function toast(message, type = 'info') {
  const container = $('#toast-container');
  if (!container) return;
  const icons = { success: 'i-check-circle', warn: 'i-alert', info: 'i-sparkles' };
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span class="toast-icon"><svg class="icon"><use href="#${icons[type] || icons.info}"/></svg></span><span>${message}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 260);
  }, 3400);
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModals() {
  $$('.modal.show').forEach((m) => {
    m.classList.remove('show');
    m.setAttribute('aria-hidden', 'true');
  });
  document.body.style.overflow = '';
}

/* --------------------------------------------------------------------------
   6. Navigation
   -------------------------------------------------------------------------- */

const PANEL_TITLES = {
  dashboard: 'Tableau de bord',
  kiosk: 'Kiosque de pointage',
  team: "L'équipe",
  sites: 'Les sites',
  payroll: 'Pré-paie',
  reports: 'Rapports',
  settings: 'Configuration'
};

function setPanel(name) {
  if (!PANEL_TITLES[name]) name = 'dashboard';
  state.panel = name;
  $$('.side-link').forEach((b) => b.classList.toggle('active', b.dataset.panel === name));
  $$('.panel').forEach((p) => p.classList.toggle('active', p.dataset.panelView === name));
  const title = $('#page-title');
  if (title) title.textContent = PANEL_TITLES[name];
  $('#sidebar')?.classList.remove('open');
  if (name === 'kiosk') renderKiosk();
  if (name === 'team') renderTeam();
  if (name === 'sites') renderSites();
  if (name === 'payroll') renderPayroll();
  if (name === 'reports') renderReports();
  if (name === 'settings') renderSettings();
}

function setHash(hash) {
  try { history.replaceState(null, '', hash); } catch (err) { /* fichier local : on ignore */ }
}

function openApp(panel = 'dashboard') {
  state.role = 'manager';
  closeActionOverlay();
  closeSuccessOverlay();
  $('#view-app')?.classList.remove('employee-mode');
  document.body.classList.remove('employee-mode');
  const controls = $('#employee-controls');
  if (controls) controls.hidden = true;
  $('#view-landing')?.classList.remove('active');
  $('#view-app')?.classList.add('active');
  setPanel(panel);
  setKioskFlow('pin');
  window.scrollTo({ top: 0, behavior: 'auto' });
  setHash(`#demo/${panel}`);
  renderAll();
}

function closeApp() {
  stopPhotoCapture(true);
  closeActionOverlay();
  closeSuccessOverlay();
  state.role = 'guest';
  lockManager();
  $('#view-app')?.classList.remove('employee-mode');
  document.body.classList.remove('employee-mode');
  const controls = $('#employee-controls');
  if (controls) controls.hidden = true;
  $('#view-app')?.classList.remove('active');
  $('#view-landing')?.classList.add('active');
  closeModals();
  setHash('#top');
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function lockManager() {
  state.managerUnlocked = false;
  try { sessionStorage.removeItem(SESSION_KEY); } catch (err) { /* ignoré */ }
}

function updateAccessModal() {
  const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
  const isDemo = company.name === DEFAULT_COMPANY.name;
  setText('access-company-logo', companyInitials());
  setText('access-title', company.name);
  setText('access-demo-code', company.code);
  setText('access-sub', isDemo
    ? `Le pilotage de ${company.name} est protégé. Entrez le code direction, ou découvrez la démo avec les données fictives.`
    : `Le pilotage de ${company.name} est protégé. Entrez le code direction défini lors de la configuration.`);
  const error = $('#access-error');
  if (error) { error.hidden = true; error.textContent = ''; }
  const code = $('#access-code');
  if (code) code.value = '';
}

function openManagerAccess(panel = 'dashboard', action = null) {
  state.pendingPanel = PANEL_TITLES[panel] ? panel : 'dashboard';
  state.pendingAction = action;
  if (state.managerUnlocked) {
    openApp(state.pendingPanel);
    runPendingDemoAction();
    return;
  }
  updateAccessModal();
  openModal('modal-access');
  setTimeout(() => $('#access-code')?.focus(), 120);
}

function runPendingDemoAction() {
  const action = state.pendingAction;
  state.pendingAction = null;
  if (!action) return;
  if (action === 'tour') {
    startTour('presentation');
    return;
  }
  runScenario(action);
}

function unlockManager(panel = state.pendingPanel, viaDemo = false) {
  state.managerUnlocked = true;
  try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (err) { /* ignoré */ }
  closeModals();
  openApp(panel || 'dashboard');
  if (viaDemo) toast(`Démo ${company.name} ouverte. Les données sont fictives.`, 'info');
  runPendingDemoAction();
}

function openEmployeeSpace() {
  closeModals();
  stopPhotoCapture(true);
  closeActionOverlay();
  closeSuccessOverlay();
  lockManager();
  state.role = 'employee';
  state.site = 'all';
  state.kioskInput = '';
  $('#view-landing')?.classList.remove('active');
  $('#view-app')?.classList.add('active', 'employee-mode');
  document.body.classList.add('employee-mode');
  const controls = $('#employee-controls');
  if (controls) controls.hidden = false;
  setPanel('kiosk');
  setKioskFlow('pin');
  renderAll();
  setHash('#employee');
  window.scrollTo({ top: 0, behavior: 'auto' });
}

/* --------------------------------------------------------------------------
   6b. Entreprise, sites, rapports, configuration
   -------------------------------------------------------------------------- */

function companyMetaText() {
  return `${EMPLOYEES.length} employé${EMPLOYEES.length > 1 ? 's' : ''} · ${SITES.length} site${SITES.length > 1 ? 's' : ''}`;
}

function kioskLocationName() {
  if (state.kioskLocation) return state.kioskLocation;
  if (!SITES.length) return company.name;
  if (state.site && state.site !== 'all') return state.site;
  return SITES[0].name;
}

function openKioskLocation() {
  if (state.role !== 'manager') return;
  const select = $('#kiosk-location-site');
  const custom = $('#kiosk-location-custom');
  if (select) {
    select.innerHTML = SITES.map((s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`).join('');
    const saved = state.kioskLocation;
    const matched = SITES.some((s) => s.name === saved);
    select.value = matched ? saved : (SITES[0]?.name || '');
  }
  if (custom) custom.value = SITES.some((s) => s.name === state.kioskLocation) ? '' : state.kioskLocation;
  openModal('modal-kiosk-location');
  setTimeout(() => custom?.focus(), 120);
}

function setKioskLocation(value) {
  state.kioskLocation = String(value || '').trim().slice(0, 50);
  saveKioskLocation(state.kioskLocation);
  renderKiosk();
  toast(state.kioskLocation
    ? `Kiosque affiché sur « ${state.kioskLocation} ».`
    : 'Le kiosque utilise de nouveau le site de l’entreprise.', 'success');
  logAudit(state.kioskLocation
    ? `Lieu du kiosque modifié : ${state.kioskLocation}.`
    : 'Lieu du kiosque réinitialisé sur le site par défaut.', 'correction');
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setSelectValue(select, value) {
  if (!select) return;
  const exists = Array.from(select.options).some((o) => o.value === value);
  if (!exists && value) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
  select.value = value;
}

function renderSiteSelect() {
  const select = $('#site-select');
  if (!select) return;
  if (state.site !== 'all' && !SITES.some((s) => s.name === state.site)) state.site = 'all';
  select.innerHTML = '<option value="all">Tous les sites</option>' +
    SITES.map((s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`).join('');
  select.value = state.site;
  const wrap = select.closest('.site-select');
  if (wrap) wrap.hidden = SITES.length <= 1;

  setText('nav-site-count', SITES.length);
  const addSelect = $('#add-emp-site');
  if (addSelect) {
    addSelect.innerHTML = SITES.map((s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`).join('');
  }
}

function applyCompanyUI() {
  syncSitesFromCompany();
  document.title = `${company.name} · Wakhtu`;

  setText('company-name', company.name);
  setText('company-logo', companyInitials());
  setText('company-meta', companyMetaText());
  setText('topbar-company', company.name);
  setText('sidebar-avatar', companyInitials());
  setText('topbar-avatar', companyInitials());
  setText('sidebar-user-name', company.manager);
  setText('sidebar-user-role', company.managerRole);
  setText('employee-company-name', company.name);
  setText('settings-initials', companyInitials());
  setText('access-company-logo', companyInitials());
  setText('access-title', company.name);
  setText('access-demo-code', company.code);

  renderSiteSelect();
}

function applyCompany() {
  company = normalizeCompany(company);
  saveCompany();
  applyCompanyUI();
  renderAll();
  if (state.panel === 'settings') renderSettings();
}

function renderSites() {
  const overview = $('#sites-overview');
  const grid = $('#sites-grid');
  const tbody = $('#sites-tbody');
  if (!overview || !grid || !tbody) return;

  const stats = SITES.map((site, i) => {
    const rows = EMPLOYEES.filter((e) => e.site === site.name);
    const m = metrics(rows);
    return {
      ...site,
      ...m,
      index: i,
      manager: siteManager(site.name),
      pending: state.pendingSync > 0 && (SITES.length === 1 || i === SITES.length - 1)
    };
  });
  const all = metrics(EMPLOYEES);

  setText('sites-sub', `${SITES.length} site${SITES.length > 1 ? 's' : ''} · ${EMPLOYEES.length} employés · vue consolidée`);

  overview.innerHTML = [
    { icon: 'i-building', tone: 'green', label: 'Sites actifs', value: SITES.length, sub: 'consolidés en temps réel' },
    { icon: 'i-users', tone: 'blue', label: 'Effectif total', value: EMPLOYEES.length, sub: `${all.leave} en congé` },
    { icon: 'i-check-circle', tone: 'amber', label: 'Présents', value: `${all.present}/${all.total}`, sub: `${all.rate} % de présence` },
    { icon: 'i-wallet', tone: 'terra', label: 'Heures sup / sem.', value: fmtHours(all.ot), sub: `${fmt(all.otCost)} FCFA` }
  ].map((k) => `<article class="site-overview-card">
    <span class="site-overview-icon ${k.tone}"><svg class="icon"><use href="#${k.icon}"/></svg></span>
    <div><span>${k.label}</span><strong>${k.value}</strong><small>${k.sub}</small></div>
  </article>`).join('');

  grid.innerHTML = stats.map((site) => `<article class="site-card" style="--site-color:${site.color}">
    <header class="site-card-head">
      <span class="site-badge" style="background:${site.color}">${initialsOf(site.name)}</span>
      <div class="site-card-title"><h3>${escapeHtml(site.name)}</h3><p>${escapeHtml(site.manager)}</p></div>
      <span class="site-state ${site.pending ? 'offline' : 'online'}"><i></i>${site.pending ? 'Hors-ligne' : 'À jour'}</span>
    </header>
    <div class="site-metrics">
      <div><strong>${site.present}/${site.total}</strong><span>présents</span></div>
      <div><strong>${site.late}</strong><span>retards</span></div>
      <div><strong>${fmtHours(site.ot)}</strong><span>HS / sem.</span></div>
    </div>
    <div class="site-rate"><span style="width:${site.rate}%;background:${site.color}"></span></div>
    <div class="site-rate-label"><span>${site.rate}% de présence</span><span>${fmt(site.otCost)} FCFA</span></div>
    <footer class="site-card-foot">
      ${site.total === 0
        ? `<button class="linklike" data-site-assign="${escapeHtml(site.name)}">Affecter un salarié <svg class="icon"><use href="#i-plus"/></svg></button>`
        : `<button class="linklike" data-site-filter="${escapeHtml(site.name)}">Filtrer ce site <svg class="icon"><use href="#i-arrow-right"/></svg></button>`}
      <button class="linklike" data-site-kiosk="${escapeHtml(site.name)}">Kiosque</button>
    </footer>
  </article>`).join('') +
    (SITES.length === 1 ? `<article class="site-card site-card-note">
      <span class="site-note-icon"><svg class="icon"><use href="#i-sparkles"/></svg></span>
      <div><h3>Un site unique, une vue complète.</h3><p>Wakhtu fonctionne déjà pour une seule boutique. Ajoutez un deuxième site quand vous êtes prêt : les équipes, les kiosques et les rapports se consolident automatiquement.</p></div>
      <button class="btn btn-dark btn-sm" data-open-setup>Ajouter un site</button>
    </article>` : '');

  tbody.innerHTML = stats.map((site) => `<tr data-site-row="${escapeHtml(site.name)}">
    <td><div class="emp-cell"><span class="site-dot" style="background:${site.color}"></span><span class="emp-name"><strong>${escapeHtml(site.name)}</strong><span>${site.total} employé${site.total > 1 ? 's' : ''}</span></span></div></td>
    <td>${escapeHtml(site.manager)}</td>
    <td class="num">${site.total}</td>
    <td class="num">${site.present}</td>
    <td class="num">${site.late}</td>
    <td class="num">${site.absent}</td>
    <td class="num">${fmtHours(site.ot)}</td>
    <td class="num">${fmt(site.otCost)}</td>
    <td><span class="status ${site.rate >= 90 ? 'present' : site.rate >= 75 ? 'late' : 'absent'}"><i></i>${site.rate}%</span></td>
  </tr>`).join('');
}

function reportSeries(m) {
  if (state.reportPeriod === 'month') {
    const today = m.rate;
    return {
      labels: ['S1', 'S2', 'S3', 'S4'],
      values: [today - 4, today - 2, today + 1, today].map((v) => Math.max(0, Math.min(100, v))),
      target: 95
    };
  }
  return { labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'], values: weekValues(m), target: 95 };
}

function renderReportChart(m) {
  const el = $('#report-chart');
  if (!el) return;
  const { labels, values, target } = reportSeries(m);
  const W = 620, H = 240, left = 38, right = 16, top = 24, bottom = 30;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const slot = plotW / values.length;
  const barW = 52;

  const grid = [0, 50, 100].map((v) => {
    const y = top + plotH * (1 - v / 100);
    return `<line class="chart-grid-line" x1="${left}" y1="${y}" x2="${W - right}" y2="${y}"/>
      <text class="chart-axis" x="${left - 9}" y="${y + 3}" text-anchor="end">${v}%</text>`;
  }).join('');

  const targetY = top + plotH * (1 - target / 100);
  const bars = values.map((v, i) => {
    const h = Math.max(4, plotH * (v / 100));
    const x = left + i * slot + (slot - barW) / 2;
    const y = top + plotH - h;
    return `<g>
      <rect class="${i === values.length - 1 ? 'chart-bar today' : 'chart-bar'}" x="${x}" y="${y}" width="${barW}" height="${h}" rx="8"/>
      <text class="chart-value" x="${x + barW / 2}" y="${y - 8}" text-anchor="middle">${v}%</text>
      <text class="chart-axis" x="${x + barW / 2}" y="${H - 9}" text-anchor="middle">${labels[i]}</text>
    </g>`;
  }).join('');

  const points = values.map((v, i) => `${left + i * slot + slot / 2},${top + plotH * (1 - v / 100)}`).join(' ');
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-label="Présence : ${values.join(', ')} pour cent">
    ${grid}
    <line class="chart-target" x1="${left}" y1="${targetY}" x2="${W - right}" y2="${targetY}"/>
    ${bars}
    <polyline class="report-line" points="${points}"/>
    ${values.map((v, i) => `<circle class="report-point" cx="${left + i * slot + slot / 2}" cy="${top + plotH * (1 - v / 100)}" r="3.5"/>`).join('')}
  </svg>`;

  const sub = $('#report-chart-sub');
  if (sub) sub.textContent = `${state.reportPeriod === 'month' ? 'Quatre dernières semaines' : 'Semaine en cours'} · ${state.site === 'all' ? 'tous les sites' : state.site}`;
}

function renderReports() {
  const kpis = $('#report-kpis');
  const bars = $('#report-ot-sites');
  const lateList = $('#report-late-list');
  const audit = $('#report-audit');
  if (!kpis || !bars || !lateList || !audit) return;

  const m = metrics();
  const monthly = state.reportPeriod === 'month';
  const ot = monthly ? m.ot * 4 : m.ot;
  const otCost = monthly ? m.otCost * 4 : m.otCost;
  const onTime = m.rows.filter((e) => e.status === 'present').length;
  const punctuality = m.present ? Math.round((onTime / m.present) * 100) : 0;
  const payroll = m.rows.reduce((sum, e) => sum + payrollParts(e).gross, 0);

  kpis.innerHTML = [
    { icon: 'i-users', tone: 'green', label: 'Taux de présence', value: `${m.rate}%`, sub: `${m.present}/${m.active} actifs`, trend: `${m.leave} en congé` },
    { icon: 'i-check-circle', tone: 'blue', label: 'Ponctualité', value: `${punctuality}%`, sub: `${onTime} à l'heure`, trend: `${m.late} retard${m.late > 1 ? 's' : ''}` },
    { icon: 'i-clock', tone: 'amber', label: monthly ? 'Heures sup / mois' : 'Heures sup / sem.', value: fmtHours(ot), sub: `${fmt(otCost)} FCFA`, trend: 'CCNI 2019' },
    { icon: 'i-wallet', tone: 'terra', label: 'Masse brute projetée', value: `${fmt(payroll)} FCFA`, sub: 'base + HS − absences', trend: 'avant cotisations' }
  ].map((k) => `<article class="report-kpi">
    <span class="report-kpi-icon ${k.tone}"><svg class="icon"><use href="#${k.icon}"/></svg></span>
    <div><span class="report-kpi-label">${k.label}</span><strong>${k.value}</strong><span class="report-kpi-sub">${k.sub}</span></div>
    <em>${k.trend}</em>
  </article>`).join('');

  renderReportChart(m);

  const siteData = SITES.map((site) => {
    const siteM = metrics(EMPLOYEES.filter((e) => e.site === site.name));
    return { ...site, cost: monthly ? siteM.otCost * 4 : siteM.otCost, ot: monthly ? siteM.ot * 4 : siteM.ot };
  });
  const maxCost = Math.max(1, ...siteData.map((s) => s.cost));
  bars.innerHTML = siteData.map((s) => `<div class="report-bar-row">
    <span class="report-bar-name"><i style="background:${s.color}"></i>${escapeHtml(s.name)}</span>
    <span class="report-bar-track"><span style="width:${Math.max(3, (s.cost / maxCost) * 100)}%;background:${s.color}"></span></span>
    <strong>${fmt(s.cost)}</strong>
    <small>${fmtHours(s.ot)}</small>
  </div>`).join('');

  const late = m.rows.filter((e) => e.status === 'late').sort((a, b) => lateMinutes(b) - lateMinutes(a)).slice(0, 5);
  lateList.innerHTML = late.length ? late.map((e) => `<div class="report-list-item">
    ${avatarMarkup(e)}
    <div><strong>${escapeHtml(e.name)}</strong><span>${escapeHtml(e.site)} · ${escapeHtml(e.role)}</span></div>
    <em class="late-badge">+${lateMinutes(e)} min</em>
  </div>`).join('') : '<div class="report-empty"><svg class="icon"><use href="#i-check-circle"/></svg><strong>Aucun retard</strong><span>Toute l\'équipe est dans la tolérance.</span></div>';

  audit.innerHTML = state.audit.slice(0, 8).map((item) => {
    const meta = eventMeta(item.kind || 'info');
    return `<div class="audit-item">
      <span class="audit-time">${escapeHtml(item.time)}</span>
      <span class="audit-dot ${meta.type}"></span>
      <span class="audit-text">${escapeHtml(item.text)}</span>
      <span class="feed-badge ${meta.type}">${meta.badge}</span>
    </div>`;
  }).join('');
}

function renderSettings() {
  const idForm = $('#settings-identity-form');
  const payForm = $('#settings-pointage-form');
  if (!idForm || !payForm) return;

  const companyInput = $('#settings-company');
  if (companyInput) companyInput.value = company.name;
  const managerInput = $('#settings-manager');
  if (managerInput) managerInput.value = company.manager;
  const roleInput = $('#settings-manager-role');
  if (roleInput) roleInput.value = company.managerRole;
  setSelectValue($('#settings-sector'), company.sector);

  const photo = $('#settings-photo');
  if (photo) photo.checked = !!company.photo;
  const budget = $('#settings-ot-budget');
  if (budget) budget.value = company.otBudget;
  const code = $('#settings-code');
  if (code) code.value = company.code;
  setText('settings-initials', companyInitials());

  const sitesWrap = $('#settings-sites');
  if (sitesWrap) {
    sitesWrap.innerHTML = SITES.map((site) => {
      const count = EMPLOYEES.filter((e) => e.site === site.name).length;
      return `<div class="settings-site-row">
        <span class="site-dot" style="background:${site.color}"></span>
        <div><strong>${escapeHtml(site.name)}</strong><small>${escapeHtml(siteManager(site.name))} · ${count} employé${count > 1 ? 's' : ''}</small></div>
        <span class="site-state online"><i></i>Actif</span>
        <button class="icon-btn" type="button" data-remove-site="${escapeHtml(site.name)}" title="Retirer ${escapeHtml(site.name)}" aria-label="Retirer ${escapeHtml(site.name)}" ${SITES.length <= 1 ? 'disabled' : ''}><svg class="icon"><use href="#i-x"/></svg></button>
      </div>`;
    }).join('');
  }
}

function filterBySite(name) {
  if (name !== 'all' && !SITES.some((s) => s.name === name)) return;
  state.site = name;
  state.teamFilter = 'all';
  renderSiteSelect();
  renderAll();
  setPanel('dashboard');
  setHash('#demo/dashboard');
  toast(`Pilotage filtré sur ${name === 'all' ? 'tous les sites' : name}.`, 'info');
}

function openSiteKiosk(name) {
  if (name && SITES.some((s) => s.name === name)) {
    state.site = name;
    renderSiteSelect();
  }
  setPanel('kiosk');
  setHash('#demo/kiosk');
}

function nextSiteColor() {
  return SITE_COLORS[SITES.length % SITE_COLORS.length];
}

function addSite(name, manager = '') {
  const clean = String(name || '').trim().slice(0, 30);
  if (!clean) { toast('Donnez un nom au site.', 'warn'); return false; }
  if (SITES.some((s) => s.name.toLowerCase() === clean.toLowerCase())) {
    toast('Ce site existe déjà.', 'warn');
    return false;
  }
  if (SITES.length >= 6) { toast('La démo est limitée à 6 sites.', 'warn'); return false; }
  company.sites.push({ name: clean, color: nextSiteColor(), manager: String(manager || '').trim().slice(0, 40) });
  applyCompany();
  logAudit(`Nouveau site ajouté : ${clean}`, 'correction', clean);
  renderSites();
  renderSettings();
  toast(`Site « ${clean} » ajouté.`, 'success');
  return true;
}

function removeSite(name) {
  if (SITES.length <= 1) {
    toast('Gardez au moins un site actif.', 'warn');
    return;
  }
  const index = company.sites.findIndex((s) => s.name === name);
  if (index < 0) return;
  const removed = company.sites[index].name;
  company.sites.splice(index, 1);
  if (state.site === removed) state.site = 'all';
  applyCompany();
  logAudit(`Site retiré : ${removed}. Les employés ont été réaffectés.`, 'correction');
  renderSites();
  renderSettings();
  toast(`Site « ${removed} » retiré. Les employés sont réaffectés.`, 'info');
}

function collectSetupSites() {
  const rows = $$('#setup-sites .site-input-row');
  return rows.map((row, i) => ({
    name: row.querySelector('.setup-site-name')?.value.trim() || '',
    manager: row.querySelector('.setup-site-manager')?.value.trim() || '',
    color: company.sites[i]?.color || SITE_COLORS[i % SITE_COLORS.length]
  })).filter((s) => s.name);
}

function renderSetupSites(sites) {
  const wrap = $('#setup-sites');
  if (!wrap) return;
  const rows = (sites && sites.length ? sites : [{ name: '', manager: '', color: nextSiteColor() }]);
  wrap.innerHTML = rows.map((site, i) => `<div class="site-input-row">
    <span class="site-row-index">${i + 1}</span>
    <input type="text" class="setup-site-name" value="${escapeHtml(site.name || '')}" maxlength="30" placeholder="Nom du site" aria-label="Nom du site ${i + 1}">
    <input type="text" class="setup-site-manager" value="${escapeHtml(site.manager || '')}" maxlength="40" placeholder="Responsable (optionnel)" aria-label="Responsable du site ${i + 1}">
    <button class="icon-btn" type="button" data-remove-setup-site title="Retirer ce site" ${rows.length <= 1 ? 'disabled' : ''}><svg class="icon"><use href="#i-x"/></svg></button>
  </div>`).join('');
}

function fillSetupForm(source = company) {
  const companyInput = $('#setup-company');
  if (companyInput) companyInput.value = source.name;
  setSelectValue($('#setup-sector'), source.sector);
  const managerInput = $('#setup-manager');
  if (managerInput) managerInput.value = source.manager;
  const roleInput = $('#setup-manager-role');
  if (roleInput) roleInput.value = source.managerRole;
  const photo = $('#setup-photo');
  if (photo) photo.checked = !!source.photo;
  const budget = $('#setup-ot-budget');
  if (budget) budget.value = source.otBudget;
  const code = $('#setup-code');
  if (code) code.value = source.code;
  renderSetupSites(source.sites);
}

function openSetup(edit = false) {
  state.setupEditing = edit;
  const blank = {
    name: '',
    sector: company.sector,
    manager: '',
    managerRole: '',
    code: company.code,
    photo: company.photo,
    otBudget: company.otBudget,
    sites: [{ name: '', manager: '', color: SITE_COLORS[0] }]
  };
  fillSetupForm(edit ? company : blank);
  const title = $('#setup-title');
  if (title) title.textContent = edit ? 'Modifier votre entreprise.' : 'Votre entreprise, votre Wakhtu.';
  const submit = $('#setup-form button[type="submit"]');
  if (submit) submit.innerHTML = `<svg class="icon"><use href="#i-check"/></svg> ${edit ? 'Enregistrer les modifications' : 'Créer mon espace'}`;
  openModal('modal-setup');
}

function submitSetup(event) {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  const sites = collectSetupSites();
  const name = String(data.get('company') || '').trim();
  const manager = String(data.get('manager') || '').trim();
  const code = String(data.get('code') || '').trim();
  const otBudget = Math.max(0, Math.round(Number(data.get('otBudget') || 0)));

  if (!name) { toast('Le nom de l’entreprise est obligatoire.', 'warn'); return; }
  if (!manager) { toast('Le nom du responsable est obligatoire.', 'warn'); return; }
  if (!sites.length) { toast('Ajoutez au moins un site.', 'warn'); return; }
  if (new Set(sites.map((s) => s.name.toLowerCase())).size !== sites.length) {
    toast('Deux sites portent le même nom.', 'warn');
    return;
  }
  if (!validCode(code)) { toast('Le code direction doit contenir 4 chiffres.', 'warn'); return; }

  const wasEditing = state.setupEditing;
  company = normalizeCompany({
    name,
    sector: String(data.get('sector') || company.sector),
    manager,
    managerRole: String(data.get('managerRole') || '').trim() || company.managerRole,
    code,
    photo: data.get('photo') === 'on',
    otBudget,
    sites: sites.map((s, i) => ({ ...s, color: company.sites[i]?.color || SITE_COLORS[i % SITE_COLORS.length] }))
  });
  state.site = 'all';
  if (!wasEditing) {
    state.kioskLocation = '';
    saveKioskLocation('');
  }
  applyCompany();
  closeModals();
  logAudit(`${wasEditing ? 'Configuration mise à jour' : 'Espace entreprise créé'} : ${company.name}`, 'correction');

  if (wasEditing) {
    toast(`Configuration de ${company.name} enregistrée.`, 'success');
  } else {
    updateAccessModal();
    unlockManager('dashboard');
    toast(`Bienvenue dans l’espace ${company.name}. Votre kiosque est prêt.`, 'success');
  }
  state.setupEditing = false;
}

function openAddEmployee(siteName = '') {
  renderSiteSelect();
  const form = $('#add-employee-form');
  if (form) form.reset();
  const salary = form?.querySelector('[name="salary"]');
  if (salary) salary.value = 180000;
  const select = $('#add-emp-site');
  const target = siteName && SITES.some((s) => s.name === siteName) ? siteName : SITES[0]?.name;
  if (select && target) select.value = target;
  openModal('modal-add-employee');
}

function submitEmployee(event) {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const role = String(data.get('role') || '').trim();
  const site = String(data.get('site') || SITES[0]?.name || '');
  const contract = String(data.get('contract') || 'CDI');
  const salary = Math.max(0, Math.round(Number(data.get('salary') || 0)));
  const pin = String(data.get('pin') || '').trim();

  if (!name || !role || !site) { toast('Complétez le nom, le poste et le site.', 'warn'); return; }
  if (!validCode(pin)) { toast('Le code PIN doit contenir 4 chiffres.', 'warn'); return; }
  if (EMPLOYEES.some((e) => e.pin === pin)) { toast('Ce code PIN est déjà utilisé.', 'warn'); return; }

  const avatarClass = AVATAR_COLORS[EMPLOYEES.length % AVATAR_COLORS.length];
  const emp = {
    id: `${name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${Date.now()}`,
    name,
    role,
    site,
    baseSite: site,
    pin,
    status: 'absent',
    checkIn: null,
    checkOut: null,
    otWeek: 0,
    salary,
    contract,
    since: 'décembre 2026',
    avatarClass,
    initials: initialsOf(name),
    phone: '+221 77 000 00 00'
  };
  EMPLOYEES.push(emp);
  closeModals();
  applyCompanyUI();
  renderAll();
  renderSettings();
  logAudit(`${name} a été ajouté à l’équipe (${site}).`, 'correction', site);
  toast(`${name} ajouté. Code PIN ${pin} prêt pour le kiosque.`, 'success');
}

function exportDataJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    company,
    sites: SITES,
    employees: EMPLOYEES.map(({ photo, ...rest }) => ({ ...rest, hasPhoto: !!photo })),
    events: state.events,
    audit: state.audit,
    payrollValidated: state.payrollValidated
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `wakhtu-donnees-${fileDate()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('Données exportées au format JSON.', 'success');
}

function exportReport() {
  const m = metrics();
  const monthly = state.reportPeriod === 'month';
  const factor = monthly ? 4 : 1;
  const rows = [
    ['Rapport Wakhtu', company.name],
    ['Période', monthly ? 'Mois en cours (projection)' : 'Semaine en cours'],
    ['Site', state.site === 'all' ? 'Tous les sites' : state.site],
    [],
    ['Site', 'Effectif', 'Présents', 'Retards', 'Absents', 'Taux de présence', monthly ? 'HS mois' : 'HS semaine', monthly ? 'Coût HS mois' : 'Coût HS semaine']
  ];
  SITES.forEach((site) => {
    const siteM = metrics(EMPLOYEES.filter((e) => e.site === site.name));
    rows.push([site.name, siteM.total, siteM.present, siteM.late, siteM.absent, `${siteM.rate}%`, String(siteM.ot * factor).replace('.', ','), Math.round(siteM.otCost * factor)]);
  });
  rows.push([]);
  rows.push(['TOTAL', m.total, m.present, m.late, m.absent, `${m.rate}%`, String(m.ot * factor).replace('.', ','), Math.round(m.otCost * factor)]);
  downloadCsv(`wakhtu-rapport-${fileDate()}.csv`, rows);
  toast('Rapport exporté. Prêt pour Excel ou une réunion.', 'success');
}

/* --------------------------------------------------------------------------
   7. Rendu — tableau de bord
   -------------------------------------------------------------------------- */

function renderDashboard() {
  const m = metrics();
  const date = formatDateLong(demoNow());
  const greeting = $('#greeting');
  if (greeting) greeting.textContent = `${greetingWord()} ${company.manager} 👋`;
  const sub = $('#dashboard-sub');
  if (sub) sub.textContent = `${date}. ${m.late} retard${m.late > 1 ? 's' : ''} à surveiller · ${m.absent} absence${m.absent > 1 ? 's' : ''}.`;

  const topDate = $('#topbar-date');
  if (topDate) topDate.textContent = formatDateShort(demoNow());

  const scenario = $('#scenario-pill');
  if (scenario) scenario.textContent = `Scénario · ${formatTime(demoNow())}`;

  const kpiPresent = $('#kpi-present');
  if (kpiPresent) kpiPresent.innerHTML = `${m.present} <span>/ ${m.active}</span>`;
  const kpiPresentSub = $('#kpi-present-sub');
  if (kpiPresentSub) kpiPresentSub.textContent = `${m.leave} en congé · ${m.rate} % de présence`;
  const kpiPresentTrend = $('#kpi-present-trend');
  if (kpiPresentTrend) kpiPresentTrend.textContent = `${m.rate} %`;

  const kpiLate = $('#kpi-late');
  if (kpiLate) kpiLate.textContent = m.late;
  const kpiLateSub = $('#kpi-late-sub');
  if (kpiLateSub) {
    const severe = m.rows.filter((e) => e.status === 'late' && lateMinutes(e) > 15).length;
    kpiLateSub.textContent = severe ? `dont ${severe} de plus de 15 min` : 'tous dans la tolérance';
  }
  const kpiLateTrend = $('#kpi-late-trend');
  if (kpiLateTrend) {
    const delta = m.rate - weekValues(m)[3];
    kpiLateTrend.textContent = delta === 0 ? 'Stable vs hier' : `${delta > 0 ? '+' : '−'}${Math.abs(delta)} pt vs hier`;
  }

  const kpiAbsent = $('#kpi-absent');
  if (kpiAbsent) kpiAbsent.textContent = m.absent;
  const kpiAbsentSub = $('#kpi-absent-sub');
  if (kpiAbsentSub) {
    const bits = [];
    if (m.unjustifiedAbsences) bits.push(`${m.unjustifiedAbsences} à justifier`);
    if (m.justifiedAbsences) bits.push(`${m.justifiedAbsences} justifiée${m.justifiedAbsences > 1 ? 's' : ''}`);
    kpiAbsentSub.textContent = bits.length ? bits.join(' · ') : 'Tout est justifié';
  }
  const kpiAbsentTrend = $('#kpi-absent-trend');
  if (kpiAbsentTrend) kpiAbsentTrend.textContent = m.unjustifiedAbsences ? 'À traiter' : 'OK';

  const kpiOt = $('#kpi-ot');
  if (kpiOt) kpiOt.textContent = fmtHours(m.ot);
  const kpiOtSub = $('#kpi-ot-sub');
  if (kpiOtSub) kpiOtSub.textContent = `≈ ${fmt(m.otCost)} FCFA à valider`;

  renderChart(m);
  renderFeed();
  renderDonut();
  renderAlerts(m);
  renderInsight(m);
}

function weekValues(m) {
  const today = m ? m.rate : metrics().rate;
  return [today - 3, today + 2, today - 1, today + 1, today]
    .map((v) => Math.max(0, Math.min(100, v)));
}

function renderChart(m) {
  const el = $('#week-chart');
  if (!el) return;
  const values = weekValues(m);
  const labels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
  const W = 560, H = 200, left = 34, right = 12, top = 20, bottom = 26;
  const plotW = W - left - right, plotH = H - top - bottom;
  const slot = plotW / values.length;
  const barW = 42;
  const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);

  const grid = [0, 50, 100].map((v) => {
    const y = top + plotH * (1 - v / 100);
    return `<line class="chart-grid-line" x1="${left}" y1="${y}" x2="${W - right}" y2="${y}"/>
      <text class="chart-axis" x="${left - 8}" y="${y + 3}" text-anchor="end">${v}%</text>`;
  }).join('');

  const targetY = top + plotH * (1 - 95 / 100);
  const target = `<line class="chart-target" x1="${left}" y1="${targetY}" x2="${W - right}" y2="${targetY}"/>`;

  const bars = values.map((v, i) => {
    const h = Math.max(4, plotH * (v / 100));
    const x = left + i * slot + (slot - barW) / 2;
    const y = top + plotH - h;
    const cls = i === values.length - 1 ? 'chart-bar today' : 'chart-bar';
    return `<g>
      <title>${labels[i]} : ${v} % de présence</title>
      <rect class="${cls}" x="${x}" y="${y}" width="${barW}" height="${h}" rx="7"/>
      <text class="chart-value" x="${x + barW / 2}" y="${y - 7}" text-anchor="middle">${v}%</text>
      <text class="chart-axis" x="${x + barW / 2}" y="${H - 8}" text-anchor="middle">${labels[i]}</text>
    </g>`;
  }).join('');

  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Taux de présence : ${values.join(', ')} pour cent">
    ${grid}${target}${bars}
  </svg>`;

  const avgEl = $('#chart-avg');
  if (avgEl) avgEl.textContent = `${avg} %`;
}

function renderFeed() {
  const el = $('#live-feed');
  if (!el) return;
  el.innerHTML = state.events.slice(0, 6).map((ev) => {
    const emp = employeeByName(ev.name);
    const meta = eventMeta(ev.kind);
    return `<div class="feed-item">
      <span class="feed-avatar">${avatarMarkup(emp)}</span>
      <div class="feed-body">
        <p><strong>${ev.name}</strong> ${meta.text}</p>
        <div class="feed-meta"><span>${ev.time}</span><span class="feed-dot"></span><span>${ev.site}</span></div>
      </div>
      <span class="feed-badge ${meta.type}">${meta.badge}</span>
    </div>`;
  }).join('');
}

function renderKioskLast() {
  const el = $('#kiosk-last');
  if (!el) return;
  const pointages = state.events.filter((e) => ['in', 'late', 'out', 'call'].includes(e.kind)).slice(0, 4);
  el.innerHTML = pointages.map((ev) => {
    const emp = employeeByName(ev.name);
    const meta = eventMeta(ev.kind);
    return `<div class="feed-item">
      <span class="feed-avatar">${avatarMarkup(emp)}</span>
      <div class="feed-body">
        <p><strong>${ev.name}</strong> ${meta.text}</p>
        <div class="feed-meta"><span>${ev.time}</span><span class="feed-dot"></span><span>${ev.site}</span></div>
      </div>
      <span class="feed-badge ${meta.type}">${meta.badge}</span>
    </div>`;
  }).join('');
}

function renderDonut() {
  const el = $('#site-donut');
  const legend = $('#site-legend');
  if (!el || !legend) return;

  const data = SITES.map((s) => {
    const rows = EMPLOYEES.filter((e) => e.site === s.name);
    return {
      name: s.name,
      color: s.color,
      present: rows.filter((e) => isPointed(e)).length,
      total: rows.length
    };
  });
  const total = data.reduce((sum, d) => sum + d.present, 0);
  const C = 2 * Math.PI * 48;
  let offset = 0;

  const segments = data.map((d) => {
    const len = total ? (d.present / total) * C : 0;
    const seg = `<circle cx="60" cy="60" r="48" fill="none" stroke="${d.color}" stroke-width="13"
      stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-offset}"><title>${d.name} : ${d.present} présents</title></circle>`;
    offset += len;
    return seg;
  }).join('');

  el.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="60" r="48" fill="none" stroke="#F1EBDD" stroke-width="13"/>
    ${segments}
  </svg>
  <div class="donut-center"><strong>${total}</strong><span>présents</span></div>`;

  legend.innerHTML = data.map((d) => `<div class="donut-item">
    <span class="donut-swatch" style="background:${d.color}"></span>
    <span>${d.name}</span>
    <em>${d.total} pers.</em>
    <strong>${d.present}</strong>
  </div>`).join('');
}

function renderAlerts(m) {
  const list = $('#alerts-list');
  if (!list) return;
  const severe = m.rows.filter((e) => e.status === 'late' && lateMinutes(e) > 15);
  const absent = m.rows.filter((e) => e.status === 'absent' && !isAbsenceJustified(e));
  const justified = m.rows.filter((e) => e.status === 'absent' && isAbsenceJustified(e));
  const items = [];

  if (severe.length) {
    items.push({ dot: 'red', title: `${severe.length} retard${severe.length > 1 ? 's' : ''} de plus de 15 min`, sub: severe.map((e) => e.name.split(' ')[0]).join(', '), action: 'team-late' });
  } else if (m.late) {
    items.push({ dot: 'amber', title: `${m.late} retard${m.late > 1 ? 's' : ''} dans la tolérance`, sub: 'Aucune action urgente', action: 'team-late' });
  }
  if (absent.length) {
    items.push({ dot: 'red', title: `${absent.length} absence${absent.length > 1 ? 's' : ''} à justifier`, sub: absent.map((e) => e.name.split(' ')[0]).join(', '), action: 'team-unjustified' });
  } else if (justified.length) {
    items.push({ dot: 'green', title: `${justified.length} absence${justified.length > 1 ? 's' : ''} justifiée${justified.length > 1 ? 's' : ''}`, sub: 'Dossiers complets · aucune retenue', action: 'team-absent' });
  }
  if (m.otCost > 0) {
    items.push({ dot: 'amber', title: `${fmt(m.otCost)} FCFA d'heures sup`, sub: 'À valider avant la paie', action: 'payroll' });
  }
  const offlineSite = SITES[SITES.length - 1]?.name || 'Kiosque';
  items.push({ dot: 'green', title: `Kiosque ${offlineSite} hors-ligne`, sub: `${state.pendingSync} pointage${state.pendingSync > 1 ? 's' : ''} en attente · conservé${state.pendingSync > 1 ? 's' : ''}`, action: 'sync' });

  list.innerHTML = items.slice(0, 4).map((a) => `<button type="button" class="alert-item" data-alert-action="${a.action}">
    <span class="alert-dot ${a.dot}"></span>
    <div class="alert-body"><strong>${a.title}</strong><span>${a.sub}</span></div>
    <svg class="icon"><use href="#i-chevron-right"/></svg>
  </button>`).join('');

  const count = $('#alerts-count');
  if (count) count.textContent = items.length;
}

function renderInsight(m) {
  const budget = company.otBudget || 1;
  const value = $('#insight-ot');
  if (value) value.textContent = `${fmt(m.otCost)} FCFA`;
  const sub = $('#insight-ot-sub');
  if (sub) sub.textContent = `sur un budget de ${fmt(budget)} FCFA`;
  const pct = Math.min(100, Math.round((m.otCost / budget) * 100));
  const bar = $('#insight-budget-bar');
  if (bar) bar.style.width = `${pct}%`;
  const note = $('#insight-note');
  if (note) {
    if (m.otCost > budget) {
      note.innerHTML = `<svg class="icon"><use href="#i-alert"/></svg> Budget dépassé de ${fmt(m.otCost - budget)} FCFA.`;
      note.style.color = 'var(--red)';
    } else {
      note.innerHTML = `<svg class="icon"><use href="#i-check-circle"/></svg> Vous êtes à ${pct} % du budget hebdo.`;
      note.style.color = '';
    }
  }
}

/* --------------------------------------------------------------------------
   8. Rendu — équipe
   -------------------------------------------------------------------------- */

function siteFiltered() {
  return state.site === 'all' ? EMPLOYEES : EMPLOYEES.filter((e) => e.site === state.site);
}

function renderTeam() {
  const tbody = $('#team-tbody');
  if (!tbody) return;

  const base = siteFiltered();
  const counts = {
    all: base.length,
    present: base.filter((e) => e.status === 'present' || e.status === 'late').length,
    late: base.filter((e) => e.status === 'late').length,
    absent: base.filter((e) => e.status === 'absent').length,
    unjustified: base.filter((e) => e.status === 'absent' && !isAbsenceJustified(e)).length,
    leave: base.filter((e) => e.status === 'leave').length
  };
  const map = {
    'filter-all-count': counts.all,
    'filter-present-count': counts.present,
    'filter-late-count': counts.late,
    'filter-absent-count': counts.absent,
    'filter-unjustified-count': counts.unjustified,
    'filter-leave-count': counts.leave
  };
  Object.entries(map).forEach(([id, n]) => { const el = document.getElementById(id); if (el) el.textContent = n; });

  const teamCount = $('#team-count');
  if (teamCount) teamCount.textContent = `${counts.all} employé${counts.all > 1 ? 's' : ''}`;
  const navCount = $('#nav-team-count');
  if (navCount) navCount.textContent = counts.all;
  const teamSync = $('#team-sync');
  if (teamSync) {
    teamSync.textContent = state.pendingSync
      ? `${state.pendingSync} pointage${state.pendingSync > 1 ? 's' : ''} en attente`
      : 'tout est synchronisé';
  }

  let rows = base;
  if (state.teamFilter === 'present') rows = rows.filter((e) => e.status === 'present' || e.status === 'late');
  if (state.teamFilter === 'late') rows = rows.filter((e) => e.status === 'late');
  if (state.teamFilter === 'absent') rows = rows.filter((e) => e.status === 'absent');
  if (state.teamFilter === 'unjustified') rows = rows.filter((e) => e.status === 'absent' && !isAbsenceJustified(e));
  if (state.teamFilter === 'leave') rows = rows.filter((e) => e.status === 'leave');
  if (state.teamSearch) {
    const q = state.teamSearch.toLowerCase();
    rows = rows.filter((e) => `${e.name} ${e.role} ${e.site}`.toLowerCase().includes(q));
  }

  tbody.innerHTML = rows.map((e) => {
    const late = lateMinutes(e);
    return `<tr data-employee="${e.id}">
      <td><div class="emp-cell">
        ${avatarMarkup(e, 'emp-avatar')}
        <span class="emp-name"><strong>${escapeHtml(e.name)}</strong><span>${escapeHtml(e.role)}</span></span>
      </div></td>
      <td><span class="site-chip"><svg class="icon"><use href="#i-pin"/></svg> ${e.site}</span></td>
      <td class="time-cell ${e.checkIn ? '' : 'empty'}">${e.checkIn || '—'}${late ? ` <small style="color:var(--amber)">+${late}'</small>` : ''}</td>
      <td class="time-cell ${e.checkOut ? '' : 'empty'}">${e.checkOut || '—'}</td>
      <td class="num">${e.otWeek ? `<span class="hs-chip">${fmtHours(e.otWeek)}</span>` : '<span class="hs-chip zero">—</span>'}</td>
      <td><span class="status ${e.status}"><i></i>${statusLabel(e.status)}</span>${e.status === 'absent' ? `<span class="absence-tag ${isAbsenceJustified(e) ? 'ok' : 'warn'}">${isAbsenceJustified(e) ? 'Justifié' : 'À justifier'}</span>` : ''}</td>
      <td class="col-action"><span class="row-action"><svg class="icon"><use href="#i-chevron-right"/></svg></span></td>
    </tr>`;
  }).join('');

  const empty = $('#team-empty');
  if (empty) empty.hidden = rows.length > 0;
}

/* --------------------------------------------------------------------------
   9. Rendu — pré-paie
   -------------------------------------------------------------------------- */

function renderPayroll() {
  const tbody = $('#payroll-tbody');
  if (!tbody) return;

  let totalBase = 0, totalOtW = 0, totalOtM = 0, totalCost = 0, totalGross = 0;
  let totalAbsence = 0, totalSocial = 0, totalIr = 0, totalNet = 0, totalEmployer = 0;
  const people = siteFiltered();

  tbody.innerHTML = people.map((e) => {
    const rate = hourlyRate(e);
    const otMonth = e.otWeek * 4;
    const cost = monthlyOtCost(e);
    const pay = payrollParts(e);
    totalBase += e.salary;
    totalOtW += e.otWeek;
    totalOtM += otMonth;
    totalCost += cost;
    totalAbsence += pay.absence;
    totalGross += pay.gross;
    totalSocial += pay.socialEmployee;
    totalIr += pay.ir;
    totalNet += pay.net;
    totalEmployer += pay.employer;
    return `<tr data-employee="${e.id}">
      <td><div class="emp-cell">
        ${avatarMarkup(e, 'emp-avatar')}
        <span class="emp-name"><strong>${escapeHtml(e.name)}</strong><span>${escapeHtml(contractLine(e))}</span></span>
      </div></td>
      <td><span class="site-chip"><svg class="icon"><use href="#i-pin"/></svg> ${e.site}</span></td>
      <td class="num">${fmt(e.salary)}</td>
      <td class="num">${fmt(rate)}</td>
      <td class="num">${e.otWeek ? fmtHours(e.otWeek) : '—'}</td>
      <td class="num">${otMonth ? fmtHours(otMonth) : '—'}</td>
      <td class="num">${cost ? fmt(cost) : '—'}</td>
      <td class="num">${fmt(pay.gross)}</td>
      <td class="num"><strong>${fmt(pay.net)}</strong></td>
      <td class="col-action"><button class="linklike payslip-link" type="button" data-payslip="${e.id}">Bulletin <svg class="icon"><use href="#i-arrow-right"/></svg></button></td>
    </tr>`;
  }).join('');

  const set = (id, value) => { const el = document.getElementById(id); if (el) el.innerHTML = value; };
  set('payroll-total-mass', `${fmt(totalBase)} FCFA`);
  set('payroll-mass-sub', `${people.length} employé${people.length > 1 ? 's' : ''} · base mensuelle`);
  set('payroll-total-ot', `${fmtHours(totalOtM)}`);
  set('payroll-total-cost', `${fmt(totalCost)} FCFA`);
  set('payroll-total-all', `${fmt(totalGross)} FCFA`);

  set('pay-foot-base', `<strong>${fmt(totalBase)}</strong>`);
  set('pay-foot-otw', `<strong>${fmtHours(totalOtW)}</strong>`);
  set('pay-foot-otm', `<strong>${fmtHours(totalOtM)}</strong>`);
  set('pay-foot-cost', `<strong>${fmt(totalCost)}</strong>`);
  set('pay-foot-gross', `<strong>${fmt(totalGross)}</strong>`);
  set('pay-foot-net', `<strong>${fmt(totalNet)}</strong>`);

  set('pay-total-gross', `${fmt(totalGross)} FCFA`);
  set('pay-total-social', `${fmt(totalSocial)} FCFA`);
  set('pay-total-ir', `${fmt(totalIr)} FCFA`);
  set('pay-total-net', `${fmt(totalNet)} FCFA`);
  set('pay-total-employer', `${fmt(totalEmployer)} FCFA`);
  set('pay-total-cost', `${fmt(totalGross + totalEmployer)} FCFA`);
  set('pay-social-sub', `CNSS + IPRES salarié · ${people.length} bulletin${people.length > 1 ? 's' : ''}`);
  set('pay-ir-sub', 'Barème simplifié · après abattement');
  set('pay-net-sub', `${fmt(totalSocial + totalIr)} FCFA de retenues`);
  set('pay-employer-sub', `CNSS + IPRES patronal · coût total ${fmt(totalGross + totalEmployer)} FCFA`);
  set('pay-absence-sub', totalAbsence ? `${fmt(totalAbsence)} FCFA retenus sur absences non justifiées` : 'Aucune absence non justifiée');

  const period = $('#payroll-period');
  if (period) period.textContent = `Décembre 2026 · clôture le 31/12 · ${people.length} employé${people.length > 1 ? 's' : ''}${state.site === 'all' ? '' : ` · ${state.site}`}`;

  const status = $('#payroll-status');
  if (status) {
    if (state.payrollValidated) {
      status.classList.add('validated');
      status.innerHTML = '<svg class="icon" style="width:12px;height:12px"><use href="#i-check-circle"/></svg> Période validée';
    } else {
      status.classList.remove('validated');
      status.innerHTML = '<span class="pulse-dot"></span> Période ouverte';
    }
  }
}

function renderKiosk() {
  const siteLabel = $('#kiosk-site');
  const label = $('#kiosk-site-label');
  const contextSite = $('#kiosk-context-site');
  const shift = $('#kiosk-shift');
  const location = kioskLocationName();
  const name = `${company.name} · ${location}`;
  if (siteLabel) siteLabel.textContent = name;
  if (label) label.textContent = location;
  if (contextSite) contextSite.textContent = location;
  if (shift) shift.textContent = shiftLabel();

  const locationBtn = $('#btn-kiosk-location');
  if (locationBtn) {
    const editable = state.role === 'manager';
    locationBtn.disabled = !editable;
    locationBtn.classList.toggle('readonly', !editable);
    locationBtn.title = editable ? 'Changer le lieu affiché sur le kiosque' : 'Lieu défini par la direction';
  }

  const dateEl = $('#kiosk-date');
  if (dateEl) dateEl.textContent = formatDateLong(demoNow());

  const dots = $$('#kiosk-dots i');
  dots.forEach((dot, i) => dot.classList.toggle('filled', i < state.kioskInput.length));
  const instr = $('#kiosk-instruction');
  if (instr && !instr.classList.contains('error')) {
    instr.textContent = state.kioskInput.length === 4
      ? 'Appuyez sur OK pour valider'
      : kioskPrompt();
  }
}

function setKioskFlow(step = 'pin') {
  const order = ['pin', 'photo', 'done'];
  const current = Math.max(0, order.indexOf(step));
  $$('#kiosk-flow .kiosk-flow-step').forEach((el) => {
    const idx = order.indexOf(el.dataset.flow);
    el.classList.toggle('is-active', idx === current);
    el.classList.toggle('is-done', idx < current);
  });
}

function kioskPrompt() {
  return company.photo
    ? 'Saisissez votre code à 4 chiffres, puis prenez la photo'
    : 'Saisissez votre code à 4 chiffres pour pointer';
}

/* --------------------------------------------------------------------------
   10. Rendu global
   -------------------------------------------------------------------------- */

function renderAll() {
  renderDashboard();
  renderKioskLast();
  renderKiosk();
  renderTeam();
  renderSites();
  renderPayroll();
  renderReports();
  if (state.panel === 'settings') renderSettings();
}

/* --------------------------------------------------------------------------
   11. Kiosque — saisie & pointage
   -------------------------------------------------------------------------- */

function minToTime(minutes) {
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

function tickClock() {
  const scenario = demoNow();
  const p = dakarParts(scenario);
  const real = dakarParts(realNow());
  const clock = $('#kiosk-clock');
  if (clock) clock.innerHTML = `${pad(p.hour)}:${pad(p.minute)}<span>:${pad(p.second)}</span>`;
  const dateEl = $('#kiosk-date');
  if (dateEl) {
    const label = formatDateLong(scenario);
    if (dateEl.textContent !== label) dateEl.textContent = label;
  }
  const realClock = $('#real-clock');
  if (realClock) realClock.textContent = `${pad(real.hour)}:${pad(real.minute)}`;
  const miniClock = $('#mini-clock');
  if (miniClock) miniClock.textContent = `${pad(p.hour)}:${pad(p.minute)}`;
  const miniDate = $('#mini-date');
  if (miniDate) {
    const label = MINI_DATE_FMT.format(scenario);
    const pretty = label.charAt(0).toUpperCase() + label.slice(1);
    if (miniDate.textContent !== pretty) miniDate.textContent = pretty;
  }
  const scenarioPill = $('#scenario-pill');
  if (scenarioPill) scenarioPill.textContent = `Scénario · ${pad(p.hour)}:${pad(p.minute)}`;
}

function setKioskInput(value) {
  state.kioskInput = value.slice(0, 4);
  renderKiosk();
}

function kioskError(message) {
  const instr = $('#kiosk-instruction');
  if (!instr) return;
  instr.textContent = message;
  instr.classList.add('error');
  state.kioskInput = '';
  renderKiosk();
  setTimeout(() => {
    instr.classList.remove('error');
    instr.textContent = kioskPrompt();
  }, 2400);
}

function pressKey(key) {
  if (key === 'clear') { setKioskInput(''); return; }
  if (key === 'back') { setKioskInput(state.kioskInput.slice(0, -1)); return; }
  if (key === 'ok') { submitKiosk(); return; }
  if (/^\d$/.test(key) && state.kioskInput.length < 4) setKioskInput(state.kioskInput + key);
}

function submitKiosk() {
  if (state.kioskInput.length < 4) {
    kioskError('Entrez les 4 chiffres de votre code.');
    return;
  }
  const pin = state.kioskInput;
  state.kioskInput = '';
  const emp = EMPLOYEES.find((e) => e.pin === pin);
  if (!emp) {
    renderKiosk();
    kioskError('Code inconnu. Vérifiez et réessayez.');
    return;
  }
  if (emp.status === 'leave') {
    renderKiosk();
    kioskError(`${emp.name.split(' ')[0]} est en congé aujourd'hui.`);
    return;
  }
  if (emp.checkIn && emp.checkOut) {
    renderKiosk();
    kioskError(`${emp.name.split(' ')[0]} a déjà clôturé sa journée.`);
    return;
  }
  startCheckFlow(emp);
}

function startCheckFlow(emp) {
  const action = !emp.checkIn ? 'in' : 'out';
  showActionOverlay(emp, action);
}

function actionCopy(action) {
  if (action === 'out') {
    return {
      kicker: 'Code reconnu · Départ',
      title: 'Vous terminez votre journée',
      question: 'Confirmez votre départ avec la photo',
      button: 'Dépointer maintenant',
      hint: 'Le départ sera enregistré à l’heure de Dakar dès que la photo est confirmée.',
      timeLabel: 'Heure de départ · Dakar',
      icon: 'i-camera'
    };
  }
  return {
    kicker: 'Code reconnu · Arrivée',
    title: 'Vous commencez votre journée',
    question: 'Confirmez votre arrivée avec la photo',
    button: 'Pointer mon arrivée',
    hint: 'L’arrivée sera enregistrée à l’heure de Dakar dès que la photo est confirmée.',
    timeLabel: 'Heure d’arrivée · Dakar',
    icon: 'i-camera'
  };
}

function showActionOverlay(emp, action) {
  const overlay = $('#kiosk-action');
  if (!overlay) {
    if (company.photo) beginPhotoCapture(emp, action);
    else performCheck(emp, action);
    return;
  }
  closeSuccessOverlay();
  stopPhotoCapture(true);
  state.actionEmp = emp;
  state.actionKind = action;
  setKioskFlow('photo');

  const copy = actionCopy(action);
  const time = formatTime(demoNow());
  const stateLabel = action === 'out' ? 'Départ' : 'Arrivée';
  overlay.innerHTML = `<div class="action-card">
    <div class="flow-mini" aria-hidden="true">
      <span class="done"><i>1</i> Code</span><em></em>
      <span class="active"><i>2</i> Photo</span><em></em>
      <span><i>3</i> Confirmé</span>
    </div>
    <div class="action-card-head">
      <span class="action-step ${action}"><svg class="icon"><use href="#i-check"/></svg> ${copy.kicker}</span>
      <span class="action-time"><strong>${time}</strong><small>${copy.timeLabel}</small></span>
    </div>
    <div class="action-person">
      ${avatarMarkup(emp, 'action-avatar')}
      <div><h3>${greetingWord()} ${escapeHtml(emp.name.split(' ')[0])}</h3><p>${escapeHtml(emp.role)} · ${escapeHtml(emp.site)}</p></div>
      <span class="action-state ${action}">${stateLabel}</span>
    </div>
    <div class="action-location"><svg class="icon"><use href="#i-building"/></svg> Site de rattachement · <strong>${escapeHtml(emp.site)}</strong><span>Heure de Dakar</span></div>
    <p class="action-question">${copy.title}</p>
    <p class="action-hint">${copy.hint}</p>
    <button class="action-primary ${action}" type="button" data-kiosk-confirm="${action}">
      <span class="action-primary-icon"><svg class="icon"><use href="#${copy.icon}"/></svg></span>
      <span class="action-primary-text"><strong>${copy.button}</strong><small>${copy.question}</small></span>
      <svg class="icon action-primary-arrow"><use href="#i-chevron-right"/></svg>
    </button>
    <button class="action-cancel" type="button" data-kiosk-cancel>Ce n’est pas moi · Annuler</button>
  </div>`;

  overlay.classList.add('show');
  overlay.setAttribute('aria-hidden', 'false');
  overlay.querySelector('[data-kiosk-confirm]')?.addEventListener('click', () => confirmKioskAction(action));
  overlay.querySelector('[data-kiosk-cancel]')?.addEventListener('click', closeActionOverlay);
  overlay.querySelector('[data-kiosk-confirm]')?.focus();
}

function closeActionOverlay() {
  const overlay = $('#kiosk-action');
  if (overlay) {
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = '';
  }
  state.actionEmp = null;
  state.kioskInput = '';
  setKioskFlow('pin');
  renderKiosk();
}

function closeSuccessOverlay() {
  const overlay = $('#kiosk-overlay');
  if (overlay) overlay.classList.remove('show');
  document.body.classList.remove('kiosk-success');
  clearTimeout(state.overlayTimer);
  setKioskFlow('pin');
}

function confirmKioskAction(action) {
  const emp = state.actionEmp;
  if (!emp) return;
  const kind = action || state.actionKind;
  state.actionEmp = null;
  const overlay = $('#kiosk-action');
  if (overlay) {
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = '';
  }
  if (company.photo) beginPhotoCapture(emp, kind);
  else performCheck(emp, kind);
}

function performCheck(emp, action = 'in') {
  const now = demoNow();
  const time = formatTime(now);

  if (action === 'out') {
    if (!emp.checkIn || emp.checkOut) {
      kioskError(`${emp.name.split(' ')[0]} ne peut pas pointer son départ maintenant.`);
      return;
    }
    emp.checkOut = time;
    addEvent(emp, 'out');
    showOverlay(emp, 'out', now);
    toast(`${emp.name} : départ enregistré à ${time}.`, 'success');
    renderAll();
    return;
  }

  if (emp.checkIn) {
    kioskError(`${emp.name.split(' ')[0]} a déjà pointé son arrivée.`);
    return;
  }
  checkInEmployee(emp, 'auto', now);
}

function checkInEmployee(emp, mode = 'auto', now = demoNow()) {
  const time = formatTime(now);
  const minutesLate = timeToMin(time) - SHIFT_START_MIN;
  const isLate = minutesLate > LATE_TOLERANCE;

  const absence = todayAbsence(emp);
  if (absence) {
    absence.status = 'resolved';
    absence.resolvedAt = time;
    absence.resolvedNote = `Arrivée enregistrée à ${time}`;
  }

  emp.checkIn = time;
  emp.checkOut = null;
  emp.status = isLate ? 'late' : 'present';

  const kind = mode === 'call' ? 'call' : (isLate ? 'late' : 'in');
  addEvent(emp, kind);
  showOverlay(emp, mode === 'call' ? 'call' : 'in', now);
  toast(`${emp.name} : ${mode === 'call' ? 'pointage par appel manqué' : 'arrivée'} enregistré${mode === 'call' ? '' : 'e'} à ${time}.`, 'success');
  renderAll();
}

function showOverlay(emp, kind, now) {
  const overlay = $('#kiosk-overlay');
  if (!overlay) return;

  const time = formatTime(now);
  const firstName = emp.name.split(' ')[0];
  const isLate = emp.status === 'late';
  const minutesLate = timeToMin(time) - SHIFT_START_MIN;

  let kicker, title, timeLine, note, ringClass, ringIcon;

  if (kind === 'out') {
    const start = timeToMin(emp.checkIn);
    const worked = timeToMin(time) - start;
    kicker = 'Départ enregistré';
    title = `Bonne journée ${firstName} 👋`;
    timeLine = `${time} · Départ`;
    note = worked > 0 ? `${minToLabel(worked)} travaillées aujourd'hui.` : 'Départ enregistré à l’heure de Dakar.';
    ringClass = '';
    ringIcon = 'i-check';
  } else if (kind === 'call') {
    kicker = 'Appel manqué reçu';
    title = `${greetingWord()} ${firstName} 👋`;
    timeLine = `${time} · Pointage par appel`;
    note = isLate ? `Retard de ${minToLabel(minutesLate)}. Aucun smartphone nécessaire.` : 'Aucun smartphone nécessaire. Pointage enregistré.';
    ringClass = 'warn';
    ringIcon = 'i-phone';
  } else {
    kicker = 'Arrivée enregistrée';
    title = `${greetingWord()} ${firstName} 👋`;
    timeLine = isLate ? `${time} · Retard de ${minToLabel(minutesLate)}` : `${time} · À l'heure`;
    note = isLate ? 'Le responsable est informé. Bonne journée.' : `Bonne journée chez ${company.name}.`;
    ringClass = isLate ? 'warn' : '';
    ringIcon = 'i-check';
  }

  const portrait = emp.photo
    ? `<div class="success-photo-wrap">
        <img class="success-photo" src="${emp.photo}" alt="Photo de pointage de ${escapeHtml(emp.name)}">
        <span class="success-photo-check ${ringClass}"><svg class="icon"><use href="#i-check"/></svg></span>
      </div>`
    : `<div class="success-ring ${ringClass}"><svg class="icon"><use href="#${ringIcon}"/></svg></div>`;

  overlay.innerHTML = `<div class="success-card">
    <div class="flow-mini done" aria-hidden="true">
      <span class="done"><i>1</i> Code</span><em></em>
      <span class="done"><i>2</i> Photo</span><em></em>
      <span class="active"><i>3</i> Confirmé</span>
    </div>
    ${portrait}
    <p class="success-kicker ${ringClass ? 'warn' : ''}">${kicker}</p>
    <h3>${title}</h3>
    <p class="success-time">${timeLine}<span class="success-tz"><svg class="icon"><use href="#i-clock"/></svg> Heure de Dakar · GMT</span></p>
    <p class="success-location"><svg class="icon"><use href="#i-building"/></svg> ${escapeHtml(emp.site)}</p>
    <p class="success-note">${note}</p>
    <button class="btn btn-dark success-done" type="button" data-close-success><svg class="icon"><use href="#i-check"/></svg> Terminer</button>
    <p class="success-auto">Fermeture automatique dans 12 secondes.</p>
  </div>`;

  if (kind !== 'out') burstConfetti(overlay);
  setKioskFlow('done');
  overlay.classList.add('show');
  document.body.classList.add('kiosk-success');

  clearTimeout(state.overlayTimer);
  state.overlayTimer = setTimeout(() => {
    overlay.classList.remove('show');
    document.body.classList.remove('kiosk-success');
    setKioskFlow('pin');
    renderKiosk();
  }, 12000);
}

function burstConfetti(container) {
  const colors = ['#E4572E', '#E9B44C', '#1B6B52', '#2A8767', '#F7F3EA'];
  for (let i = 0; i < 26; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.style.left = `${5 + Math.random() * 90}%`;
    piece.style.top = `${-10 - Math.random() * 30}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    piece.style.animationDuration = `${1.2 + Math.random() * 0.8}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    container.appendChild(piece);
  }
  setTimeout(() => container.querySelectorAll('.confetti').forEach((c) => c.remove()), 2200);
}

function simulateMissedCall() {
  const candidates = EMPLOYEES.filter((e) => !e.checkIn && e.status !== 'leave');
  const emp = candidates.find((e) => e.noSmartphone) || candidates[0];
  if (!emp) {
    toast('Toute l’équipe a déjà pointé. Belle journée !', 'info');
    return;
  }
  if (!emp.photo) emp.photo = fallbackPortrait(emp);
  checkInEmployee(emp, 'call');
  $('#kiosk-overlay')?.classList.add('show');
}

/* --------------------------------------------------------------------------
   12. Photo de pointage
   -------------------------------------------------------------------------- */

const AVATAR_HEX = {
  terra: '#E4572E',
  gold: '#C99222',
  green: '#1B6B52',
  blue: '#2F6FED',
  mocha: '#8A5A44',
  red: '#D64545'
};

function setPhotoStatus(text) {
  const el = $('#photo-status');
  if (el) el.textContent = text;
}

function setPhotoCountdown(value) {
  const el = $('#photo-countdown');
  if (el) el.textContent = value || '';
}

function clearPhotoTimers() {
  if (state.photo.timer) {
    clearInterval(state.photo.timer);
    clearTimeout(state.photo.timer);
    state.photo.timer = null;
  }
  if (state.photo.autoTimer) {
    clearTimeout(state.photo.autoTimer);
    state.photo.autoTimer = null;
  }
  if (state.photo.startTimer) {
    clearTimeout(state.photo.startTimer);
    state.photo.startTimer = null;
  }
}

function stopCameraStream() {
  if (state.photo.stream) {
    state.photo.stream.getTracks().forEach((track) => track.stop());
    state.photo.stream = null;
  }
  const video = $('#photo-video');
  if (video) {
    video.pause();
    video.srcObject = null;
  }
}

function setPhotoMeter(percent) {
  const fill = $('#photo-meter-fill');
  if (fill) fill.style.width = `${Math.max(0, Math.min(100, percent))}%`;
}

function setPhotoButtons(primary, icon, secondary, primaryDisabled = false) {
  const capture = $('#btn-photo-capture');
  if (capture) {
    capture.disabled = primaryDisabled;
    capture.classList.toggle('is-arrival', state.photo.action === 'in');
    capture.classList.toggle('is-departure', state.photo.action === 'out');
    capture.innerHTML = `<svg class="icon"><use href="#${icon}"/></svg> ${primary}`;
  }
  const skip = $('#btn-photo-skip');
  if (skip) skip.textContent = secondary;
}

function stopPhotoCapture(immediate = false) {
  clearPhotoTimers();
  stopCameraStream();
  state.photo.emp = null;
  state.photo.busy = false;
  state.photo.preview = null;
  state.photo.captured = false;
  setPhotoCountdown('');
  setPhotoMeter(0);
  const preview = $('#photo-preview');
  if (preview) {
    preview.hidden = true;
    preview.removeAttribute('src');
  }
  const frame = $('#photo-frame');
  if (frame) {
    frame.classList.remove('previewing');
    frame.style.backgroundImage = '';
  }
  if (immediate) {
    const overlay = $('#photo-capture');
    if (overlay) {
      overlay.classList.remove('show', 'camera-live', 'camera-failed', 'previewing');
      overlay.setAttribute('aria-hidden', 'true');
    }
  }
}

function fallbackPortrait(emp) {
  const color = AVATAR_HEX[emp?.avatarClass] || '#1B6B52';
  const initials = emp?.initials || 'WK';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 360 360">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="#07251D"/></linearGradient></defs>
    <rect width="360" height="360" fill="url(#g)"/>
    <circle cx="180" cy="138" r="58" fill="rgba(247,243,234,.18)"/>
    <path d="M70 342c0-66 49-106 110-106s110 40 110 106" fill="rgba(247,243,234,.2)"/>
    <text x="180" y="168" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="62" font-weight="700" fill="#F7F3EA">${escapeHtml(initials)}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function beginPhotoCapture(emp, action = 'in') {
  const overlay = $('#photo-capture');
  if (!overlay) {
    performCheck(emp, action);
    return;
  }
  stopPhotoCapture(true);

  state.photo.emp = emp;
  state.photo.action = action;
  state.photo.mode = 'auto';
  state.photo.busy = false;
  state.photo.failed = false;
  state.photo.preview = null;
  state.photo.captured = false;

  const firstName = emp.name.split(' ')[0];
  setKioskFlow('photo');
  const personAvatar = $('#photo-person-avatar');
  if (personAvatar) personAvatar.innerHTML = avatarMarkup(emp, 'photo-person-avatar-inner');
  const personName = $('#photo-person-name');
  if (personName) personName.textContent = emp.name;
  const personMeta = $('#photo-person-meta');
  if (personMeta) personMeta.textContent = `${emp.role} · ${kioskLocationName()}`;
  const personTime = $('#photo-person-time');
  if (personTime) personTime.textContent = formatTime(demoNow());
  const kicker = $('#photo-kicker');
  if (kicker) kicker.textContent = action === 'out' ? 'Étape 2 · Photo de départ' : 'Étape 2 · Photo d’arrivée';
  const title = $('#photo-placeholder-title');
  if (title) title.textContent = `${greetingWord()} ${firstName}`;
  const note = $('#photo-placeholder-note');
  if (note) note.textContent = 'Regardez la caméra. Prenez votre temps : rien ne se ferme tout seul.';
  const icon = $('#photo-placeholder-icon');
  if (icon) icon.innerHTML = '<svg class="icon"><use href="#i-user"/></svg>';
  const frame = $('#photo-frame');
  if (frame) {
    frame.style.backgroundImage = '';
    frame.classList.remove('previewing');
  }
  const preview = $('#photo-preview');
  if (preview) {
    preview.hidden = true;
    preview.removeAttribute('src');
  }
  const video = $('#photo-video');
  if (video) video.srcObject = null;

  overlay.classList.remove('camera-live', 'camera-failed', 'previewing');
  overlay.classList.add('show');
  overlay.setAttribute('aria-hidden', 'false');
  setPhotoCountdown('…');
  setPhotoMeter(0);
  setPhotoStatus('Initialisation de la caméra…');
  setPhotoButtons('Préparation…', 'i-camera', 'Annuler', true);

  let cameraBlocked = false;
  try { cameraBlocked = sessionStorage.getItem('wakhtu.camera.blocked') === '1'; } catch (err) { /* ignoré */ }
  if (cameraBlocked) {
    cameraFailed();
    return;
  }

  state.photo.startTimer = setTimeout(() => {
    if (state.photo.emp && !state.photo.stream) cameraFailed();
  }, 6000);

  startCameraCapture();
}

async function startCameraCapture() {
  const emp = state.photo.emp;
  if (!emp) return;
  const video = $('#photo-video');
  if (!navigator.mediaDevices?.getUserMedia || !video) {
    cameraFailed();
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 720 } },
      audio: false
    });
    if (!state.photo.emp || state.photo.emp.id !== emp.id || state.photo.failed) {
      stream.getTracks().forEach((track) => track.stop());
      return;
    }
    if (state.photo.startTimer) {
      clearTimeout(state.photo.startTimer);
      state.photo.startTimer = null;
    }
    state.photo.stream = stream;
    video.srcObject = stream;
    await video.play().catch(() => {});
    const overlay = $('#photo-capture');
    overlay?.classList.add('camera-live');
    overlay?.classList.remove('camera-failed', 'previewing');
    setPhotoCountdown('10');
    setPhotoMeter(100);
    setPhotoStatus('Cadrez votre visage. La photo se prend automatiquement dans 10 s — ou cliquez quand vous êtes prêt.');
    setPhotoButtons('Prendre la photo maintenant', 'i-camera', 'Annuler');

    let count = 10;
    state.photo.timer = setInterval(() => {
      count -= 1;
      if (count <= 0) {
        clearInterval(state.photo.timer);
        state.photo.timer = null;
        capturePhoto();
      } else {
        setPhotoCountdown(String(count));
        setPhotoMeter((count / 10) * 100);
        setPhotoStatus(`Photo automatique dans ${count} s… vous pouvez cliquer à tout moment.`);
      }
    }, 1000);
  } catch (err) {
    cameraFailed();
  }
}

function cameraFailed() {
  if (!state.photo.emp) return;
  state.photo.failed = true;
  try { sessionStorage.setItem('wakhtu.camera.blocked', '1'); } catch (err) { /* ignoré */ }
  clearPhotoTimers();
  stopCameraStream();
  const overlay = $('#photo-capture');
  overlay?.classList.remove('camera-live');
  overlay?.classList.add('camera-failed');

  const emp = state.photo.emp;
  if (!emp) return;
  const portrait = fallbackPortrait(emp);
  const actionLabel = state.photo.action === 'out' ? 'Dépointer maintenant' : 'Pointer mon arrivée';
  showPhotoPreview(portrait, true);
  setPhotoCountdown('Portrait prêt');
  setPhotoStatus(`Caméra indisponible. Vérifiez le portrait de secours, puis cliquez sur « ${actionLabel} ».`);
  setPhotoButtons(actionLabel, 'i-check', 'Réessayer la caméra');
}

function capturePhoto() {
  const emp = state.photo.emp;
  const video = $('#photo-video');
  const canvas = $('#photo-canvas');
  if (!emp) return;
  if (!video || !canvas || !video.videoWidth || video.readyState < 2) {
    cameraFailed();
    return;
  }

  try {
    const size = 360;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const side = Math.min(video.videoWidth, video.videoHeight);
    const sx = (video.videoWidth - side) / 2;
    const sy = (video.videoHeight - side) / 2;
    ctx.save();
    ctx.translate(size, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, sx, sy, side, side, 0, 0, size, size);
    ctx.restore();
    const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
    const flash = $('#photo-flash');
    if (flash) {
      flash.classList.add('on');
      setTimeout(() => flash.classList.remove('on'), 340);
    }
    clearPhotoTimers();
    setPhotoStatus('Photo prise. Vérifiez-la avant de confirmer.');
    setTimeout(() => showPhotoPreview(dataUrl, false), 180);
  } catch (err) {
    cameraFailed();
  }
}

function showPhotoPreview(dataUrl, fallback = false) {
  const emp = state.photo.emp;
  if (!emp) return;
  clearPhotoTimers();
  stopCameraStream();

  state.photo.preview = dataUrl;
  state.photo.captured = true;

  const overlay = $('#photo-capture');
  if (overlay) {
    overlay.classList.remove('camera-live');
    overlay.classList.add('previewing');
    if (fallback) overlay.classList.add('camera-failed');
    else overlay.classList.remove('camera-failed');
  }
  const frame = $('#photo-frame');
  if (frame) frame.classList.add('previewing');
  const preview = $('#photo-preview');
  if (preview) {
    preview.src = dataUrl;
    preview.hidden = false;
  }
  const personTime = $('#photo-person-time');
  if (personTime) personTime.textContent = formatTime(demoNow());
  setPhotoCountdown(fallback ? 'Portrait prêt' : 'Photo prête');
  setPhotoMeter(100);
  const actionLabel = state.photo.action === 'out' ? 'Dépointer maintenant' : 'Pointer mon arrivée';
  setPhotoStatus(fallback
    ? `Portrait de secours prêt. Cliquez sur « ${actionLabel} » pour enregistrer.`
    : `Vérifiez votre photo, puis cliquez sur « ${actionLabel} ».`);
  setPhotoButtons(actionLabel, 'i-check', fallback ? 'Réessayer la caméra' : 'Reprendre la photo');
}

function confirmPhoto() {
  const emp = state.photo.emp;
  const action = state.photo.action;
  const dataUrl = state.photo.preview;
  if (!emp || !dataUrl) return;
  if (dataUrl) emp.photo = dataUrl;
  const fallback = !!state.photo.failed;
  stopPhotoCapture(true);
  setTimeout(() => {
    if (!$('#view-app')?.classList.contains('active')) return;
    performCheck(emp, action);
  }, 140);
  if (fallback) toast(`Caméra indisponible : portrait de secours utilisé pour ${emp.name}.`, 'info');
}

function retryPhoto() {
  const emp = state.photo.emp;
  const action = state.photo.action;
  if (!emp) return;
  try { sessionStorage.removeItem('wakhtu.camera.blocked'); } catch (err) { /* ignoré */ }
  beginPhotoCapture(emp, action);
}

function cancelPhoto() {
  const emp = state.photo.emp;
  const action = state.photo.action;
  stopPhotoCapture(true);
  if (emp) showActionOverlay(emp, action);
  else renderKiosk();
}

function photoAction() {
  if (!state.photo.emp) return;
  if (state.photo.preview) {
    confirmPhoto();
    return;
  }
  capturePhoto();
}

function skipPhoto() {
  if (!state.photo.emp) return;
  if (state.photo.preview) {
    retryPhoto();
    return;
  }
  cancelPhoto();
}

/* --------------------------------------------------------------------------
   13. Équipe — fiche & correction
   -------------------------------------------------------------------------- */

function weekData(emp) {
  const labels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
  const todayIdx = dakarWeekdayIndex(demoNow());
  return labels.map((label, i) => {
    if (i > todayIdx) return { label, in: '—', out: '—', future: true, today: false };
    if (i === todayIdx) return { label, in: emp.checkIn || '—', out: emp.checkOut || '—', future: false, today: true };
    const baseIn = SHIFT_START_MIN + ((emp.name.length * 7 + i * 11) % 14) - 6;
    const baseOut = 1020 + ((emp.name.length * 5 + i * 13) % 18) - 8;
    return { label, in: minToTime(baseIn), out: minToTime(baseOut), future: false, today: false };
  });
}

function absenceMeta(status) {
  if (status === 'justified') return { label: 'Justifiée', tone: 'ok' };
  if (status === 'resolved') return { label: 'Levée', tone: 'neutral' };
  return { label: 'À justifier', tone: 'warn' };
}

function employeeDocuments(emp) {
  return [
    { type: 'Contrat de travail', name: `contrat-${emp.id}.pdf`, date: emp.since, status: 'Signé' },
    { type: 'Attestation CNSS', name: `attestation-cnss-${emp.id}.pdf`, date: 'janvier 2026', status: 'À jour' },
    { type: 'Dernier bulletin', name: `bulletin-novembre-2026-${emp.id}.pdf`, date: '30 novembre 2026', status: 'Disponible' },
    { type: "Pièce d'identité", name: `cni-${emp.id}.pdf`, date: 'vérifiée', status: 'Vérifiée' }
  ];
}

function employeeHeader(emp) {
  return `<div class="emp-modal-head">
    ${avatarMarkup(emp, 'emp-modal-avatar')}
    <div>
      <span class="emp-modal-kicker">Dossier salarié</span>
      <h2 id="emp-modal-title">${escapeHtml(emp.name)}</h2>
      <p>${escapeHtml(emp.role)} · ${escapeHtml(emp.site)}${emp.noSmartphone ? ' · sans smartphone' : ''}</p>
    </div>
    <span class="emp-modal-status"><span class="status ${emp.status}"><i></i>${statusLabel(emp.status)}</span></span>
  </div>`;
}

function employeeTabs(emp) {
  const current = todayAbsence(emp);
  const pending = current && current.status !== 'justified' ? 1 : 0;
  return `<div class="emp-tabs" role="tablist" aria-label="Sections du dossier salarié">
    <button class="emp-tab ${state.employeeTab === 'overview' ? 'active' : ''}" type="button" data-emp-tab="overview">Aperçu</button>
    <button class="emp-tab ${state.employeeTab === 'absences' ? 'active' : ''}" type="button" data-emp-tab="absences">Absences ${pending ? '<span class="tab-count warn">1</span>' : ''}</button>
    <button class="emp-tab ${state.employeeTab === 'pay' ? 'active' : ''}" type="button" data-emp-tab="pay">Paie &amp; documents</button>
  </div>`;
}

function employeeOverview(emp) {
  const days = weekData(emp);
  const late = lateMinutes(emp);
  return `
    ${emp.photo ? `<div class="emp-photo-proof">
      <img src="${emp.photo}" alt="Photo de pointage de ${escapeHtml(emp.name)}">
      <div><strong>Preuve de pointage</strong><span>Dernière photo liée à ${emp.checkOut ? 'un départ' : 'une arrivée'} · ${escapeHtml(emp.checkOut || emp.checkIn || '—')}</span></div>
    </div>` : ''}

    <div class="emp-facts">
      <div class="emp-fact"><span>Téléphone</span><strong>${emp.phone}</strong></div>
      <div class="emp-fact"><span>Contrat</span><strong>${emp.contract}</strong></div>
      <div class="emp-fact"><span>Site</span><strong>${escapeHtml(emp.site)}</strong></div>
      <div class="emp-fact"><span>Responsable</span><strong>${escapeHtml(siteManager(emp.site))}</strong></div>
      <div class="emp-fact"><span>Ancienneté</span><strong>Depuis ${emp.since}</strong></div>
      ${emp.until ? `<div class="emp-fact"><span>Fin de contrat</span><strong>${emp.until}</strong></div>` : ''}
      <div class="emp-fact"><span>Taux horaire</span><strong>${fmt(hourlyRate(emp))} FCFA</strong></div>
      <div class="emp-fact"><span>Heures sup / sem.</span><strong>${emp.otWeek ? fmtHours(emp.otWeek) : '—'}</strong></div>
      <div class="emp-fact"><span>Arrivée du jour</span><strong>${emp.checkIn || '—'}${late ? ` (+${late} min)` : ''}</strong></div>
      <div class="emp-fact"><span>Congés restants</span><strong>${emp.leaveBalance} j</strong></div>
      <div class="emp-fact"><span>À prévenir</span><strong>${emp.emergencyPhone}</strong></div>
      <div class="emp-fact"><span>Paiement</span><strong>${emp.paymentMethod}</strong></div>
    </div>

    <div class="emp-week">
      <h4>Cette semaine</h4>
      <div class="week-days">
        ${days.map((d) => `<div class="week-day ${d.today ? 'today' : ''}">
          <span>${d.label}</span>
          <strong>${d.in}</strong>
          <em>${d.out}</em>
        </div>`).join('')}
      </div>
    </div>

    <div class="emp-correction">
      <h4>Corriger l'arrivée</h4>
      <p>La correction est horodatée et conservée dans le journal. En cas de contrôle, la preuve reste.</p>
      <div class="correction-row">
        <input type="time" id="correction-time" value="${emp.checkIn || '08:00'}">
        <button class="btn btn-dark btn-sm" data-save-correction="${emp.id}"><svg class="icon"><use href="#i-check"/></svg> Enregistrer</button>
      </div>
    </div>`;
}

function employeeAbsences(emp) {
  const current = todayAbsence(emp);
  const history = (emp.absences || []).slice().sort((a, b) => b.date.localeCompare(a.date));
  const leavePct = emp.leaveAcquired ? Math.min(100, Math.round((emp.leaveTaken / emp.leaveAcquired) * 100)) : 0;
  const currentMeta = current ? absenceMeta(current.status) : null;

  return `
    ${current ? `<article class="absence-card ${currentMeta.tone}">
      <div class="absence-card-head">
        <span class="absence-icon"><svg class="icon"><use href="#i-calendar"/></svg></span>
        <div><strong>${escapeHtml(current.type)}</strong><span>${dayLabel(current.date)} · ${current.status === 'justified' ? 'justificatif reçu' : 'en attente de justificatif'}</span></div>
        <span class="absence-tag ${currentMeta.tone}">${currentMeta.label}</span>
      </div>
      <p>${escapeHtml(current.reason)}</p>
      ${current.document ? `<div class="absence-doc"><svg class="icon"><use href="#i-shield"/></svg><span>${escapeHtml(current.document)}</span><em>Reçu à ${escapeHtml(current.submittedAt || '—')}</em></div>` : ''}
      <div class="absence-actions">
        ${current.status === 'justified'
          ? `<span class="absence-ok"><svg class="icon"><use href="#i-check-circle"/></svg> Dossier complet${current.reviewedBy ? ` · validé par ${escapeHtml(current.reviewedBy)}` : ''}</span>`
          : `<button class="btn btn-dark btn-sm" type="button" data-justify-absence="${emp.id}"><svg class="icon"><use href="#i-check"/></svg> Justifier l'absence</button>`}
      </div>
    </article>` : `<div class="absence-empty">
      <span class="absence-empty-icon"><svg class="icon"><use href="#i-check-circle"/></svg></span>
      <div><strong>Aucune absence aujourd'hui</strong><p>Le salarié est présent ou en congé. Vous pouvez tout de même enregistrer un justificatif.</p></div>
      <button class="btn btn-light btn-sm" type="button" data-justify-absence="${emp.id}">Déclarer</button>
    </div>`}

    <div class="leave-card">
      <div class="leave-head"><span>Congés payés 2026</span><strong>${emp.leaveBalance} jours restants</strong></div>
      <div class="leave-meter"><span style="width:${leavePct}%"></span></div>
      <div class="leave-legend"><span>${emp.leaveTaken} jours pris</span><span>${emp.leaveAcquired} jours acquis</span></div>
    </div>

    <div class="absence-history">
      <h4>Historique des absences</h4>
      ${history.length ? history.map((a) => {
        const meta = absenceMeta(a.status);
        return `<div class="absence-history-item">
          <span class="absence-history-date">${dayLabel(a.date)}</span>
          <div><strong>${escapeHtml(a.type)}</strong><span>${escapeHtml(a.reason)}</span></div>
          <span class="absence-tag ${meta.tone}">${meta.label}</span>
          ${a.document ? `<button class="icon-btn" type="button" data-demo-doc="${escapeHtml(a.document)}" title="Voir ${escapeHtml(a.document)}" aria-label="Voir ${escapeHtml(a.document)}"><svg class="icon"><use href="#i-download"/></svg></button>` : ''}
        </div>`;
      }).join('') : '<p class="absence-history-empty">Aucun antécédent enregistré.</p>'}
    </div>`;
}

function employeePay(emp) {
  const pay = payrollParts(emp);
  const docs = employeeDocuments(emp);
  const line = (label, value, cls = '') => `<div class="pay-breakdown-row ${cls}"><span>${label}</span><strong>${value}</strong></div>`;
  return `
    <div class="pay-breakdown">
      ${line('Salaire de base', `${fmt(pay.base)} FCFA`)}
      ${pay.absence ? line('Retenue absence non justifiée', `− ${fmt(pay.absence)} FCFA`, 'deduction') : ''}
      ${line(`Heures sup (${fmtHours(emp.otWeek * 4)})`, `${fmt(pay.ot)} FCFA`)}
      ${line('Brut mensuel', `${fmt(pay.gross)} FCFA`, 'total')}
      ${line('CNSS salarié · 5,6 %', `− ${fmt(pay.cnssEmployee)} FCFA`)}
      ${line('IPRES salarié · 5,6 %', `− ${fmt(pay.ipresEmployee)} FCFA`)}
      ${line(`Impôt sur le revenu${pay.familyRate ? ` · ${Math.round(pay.familyRate * 100)} % de réduction` : ''}`, `− ${fmt(pay.ir)} FCFA`)}
      ${line('Net à payer', `${fmt(pay.net)} FCFA`, 'net')}
    </div>

    ${pay.exempt ? '<p class="pay-exempt-note"><svg class="icon"><use href="#i-alert"/></svg> Stage ou prestation : pas de cotisations sociales dans cette simulation.</p>' : ''}

    <div class="pay-admin-grid">
      <div><span>N° CNSS</span><strong>${emp.cnssNumber}</strong></div>
      <div><span>N° IPRES</span><strong>${emp.ipresNumber}</strong></div>
      <div><span>Personnes à charge</span><strong>${emp.dependents}</strong></div>
      <div><span>Mode de paiement</span><strong>${emp.paymentMethod}</strong></div>
      <div><span>CNSS patronale</span><strong>${fmt(pay.cnssEmployer)} FCFA</strong></div>
      <div><span>IPRES patronale</span><strong>${fmt(pay.ipresEmployer)} FCFA</strong></div>
    </div>

    <div class="pay-employer-total">
      <span>Coût employeur</span>
      <strong>${fmt(pay.cost)} FCFA</strong>
      <small>Brut + charges patronales</small>
    </div>

    <div class="doc-list">
      <h4>Documents du dossier</h4>
      ${docs.map((d) => `<div class="doc-item">
        <span class="doc-icon"><svg class="icon"><use href="#i-shield"/></svg></span>
        <div><strong>${d.type}</strong><span>${d.name} · ${d.date}</span></div>
        <span class="doc-state">${d.status}</span>
        <button class="icon-btn" type="button" data-demo-doc="${escapeHtml(d.name)}" title="Télécharger ${escapeHtml(d.name)}" aria-label="Télécharger ${escapeHtml(d.name)}"><svg class="icon"><use href="#i-download"/></svg></button>
      </div>`).join('')}
    </div>

    <p class="pay-legal-note"><svg class="icon"><use href="#i-shield"/></svg> Simulation pédagogique : taux CNSS/IPRES indicatifs, plafond de 432 000 FCFA et barème IR simplifié — hypothèses de démonstration. À valider avec un expert-comptable avant usage réel.</p>`;
}

function renderEmployeeModal(emp) {
  const body = $('#employee-modal-body');
  if (!body) return;
  const content = state.employeeTab === 'absences'
    ? employeeAbsences(emp)
    : state.employeeTab === 'pay'
      ? employeePay(emp)
      : employeeOverview(emp);

  body.innerHTML = `
    ${employeeHeader(emp)}
    ${employeeTabs(emp)}
    <div class="emp-tab-panel">${content}</div>
    <div class="modal-actions">
      <button class="btn btn-light" data-close-modal>Fermer</button>
      <button class="btn btn-light" type="button" data-payslip="${emp.id}"><svg class="icon"><use href="#i-wallet"/></svg> Bulletin</button>
      <button class="btn btn-terra" data-open-app="kiosk">Tester sur le kiosque <svg class="icon"><use href="#i-arrow-right"/></svg></button>
    </div>`;

  $$('#employee-modal-body [data-emp-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.employeeTab = btn.dataset.empTab;
      renderEmployeeModal(emp);
      const dialog = body.closest('.modal-dialog');
      if (dialog) dialog.scrollTop = 0;
    });
  });

  $('#employee-modal-body [data-save-correction]')?.addEventListener('click', () => {
    const input = $('#correction-time');
    if (!input || !input.value) return;
    const absence = todayAbsence(emp);
    if (absence) {
      absence.status = 'resolved';
      absence.resolvedAt = input.value;
      absence.resolvedNote = `Arrivée corrigée à ${input.value}`;
    }
    emp.checkIn = input.value;
    emp.checkOut = null;
    const mins = timeToMin(input.value) - SHIFT_START_MIN;
    emp.status = mins > LATE_TOLERANCE ? 'late' : 'present';
    addEvent(emp, 'correction');
    renderAll();
    renderEmployeeModal(emp);
    toast(`Pointage de ${emp.name} corrigé à ${input.value}. Correction tracée.`, 'success');
  });
}

function openEmployee(id, tab = 'overview') {
  const emp = employeeById(id);
  if (!emp) return;
  state.employeeCurrent = id;
  state.employeeTab = ['overview', 'absences', 'pay'].includes(tab) ? tab : 'overview';
  renderEmployeeModal(emp);
  openModal('modal-employee');
}

function openAbsenceForm(id) {
  const emp = employeeById(id);
  if (!emp) return;
  state.absenceEmp = id;
  const current = todayAbsence(emp);
  setText('absence-employee', `${emp.name} · ${emp.site}`);
  const type = $('#absence-type');
  if (type) type.value = current?.type || 'Maladie';
  const date = $('#absence-date');
  if (date) date.value = current?.date || dayKey(0);
  const reference = $('#absence-reference');
  if (reference) reference.value = current?.document || '';
  const reason = $('#absence-reason');
  if (reason) reason.value = current?.reason || '';
  const file = $('#absence-file');
  if (file) file.value = '';
  openModal('modal-absence');
  setTimeout(() => type?.focus(), 120);
}

function submitAbsenceForm(event) {
  event.preventDefault();
  const emp = employeeById(state.absenceEmp);
  if (!emp) return;
  const type = String($('#absence-type')?.value || 'Autre');
  const date = String($('#absence-date')?.value || dayKey(0));
  const reference = String($('#absence-reference')?.value || '').trim();
  const reason = String($('#absence-reason')?.value || '').trim();
  const fileName = $('#absence-file')?.files?.[0]?.name || '';
  const document = fileName || reference || 'justificatif-demo.pdf';
  const existing = (emp.absences || []).find((a) => a.date === date);

  if (existing) {
    Object.assign(existing, {
      type,
      status: 'justified',
      reason: reason || existing.reason,
      document,
      submittedAt: formatTime(demoNow()),
      reviewedBy: company.manager
    });
  } else {
    emp.absences = [{
      id: `abs-${emp.id}-${Date.now()}`,
      date,
      type,
      status: 'justified',
      reason: reason || 'Justificatif enregistré par la direction.',
      document,
      submittedAt: formatTime(demoNow()),
      reviewedBy: company.manager
    }, ...(emp.absences || [])];
  }

  logAudit(`Justificatif d'absence enregistré pour ${emp.name} (${type}).`, 'correction', emp.site);
  renderAll();
  closeModals();
  toast(`Justificatif de ${emp.name} enregistré. ${date === dayKey(0) ? 'La retenue d’absence est annulée.' : ''}`, 'success');
  if (state.employeeCurrent === emp.id) openEmployee(emp.id, 'absences');
}

function payslipRow(label, base, rate, amount, cls = '') {
  return `<tr class="${cls}">
    <td>${label}</td>
    <td class="num">${base}</td>
    <td class="num">${rate}</td>
    <td class="num">${amount}</td>
  </tr>`;
}

function openPayslip(id) {
  const emp = employeeById(id);
  if (!emp) return;
  const pay = payrollParts(emp);
  const body = $('#payslip-body');
  if (!body) return;
  const absence = todayAbsence(emp);

  body.innerHTML = `<div class="payslip">
    <header class="payslip-head">
      <div class="payslip-brand-block">
        <span class="payslip-logo">wakhtu<span>.</span></span>
        <strong>${escapeHtml(company.name)}</strong>
        <span>${escapeHtml(company.sector)} · Dakar, Sénégal</span>
      </div>
      <div class="payslip-title">
        <span>Bulletin de paie simplifié</span>
        <strong>Décembre 2026</strong>
        <small>Simulation · ${escapeHtml(company.manager)}</small>
      </div>
    </header>

    <div class="payslip-person">
      <div class="payslip-person-main">
        ${avatarMarkup(emp, 'payslip-avatar')}
        <div><strong>${escapeHtml(emp.name)}</strong><span>${escapeHtml(emp.role)} · ${escapeHtml(emp.site)}</span></div>
      </div>
      <div><span>Contrat</span><strong>${escapeHtml(contractLine(emp))}</strong></div>
      <div><span>N° CNSS</span><strong>${emp.cnssNumber}</strong></div>
      <div><span>N° IPRES</span><strong>${emp.ipresNumber}</strong></div>
      <div><span>Personnes à charge</span><strong>${emp.dependents}</strong></div>
      <div><span>Mode de paiement</span><strong>${emp.paymentMethod}</strong></div>
    </div>

    <div class="payslip-table-wrap">
    <table class="payslip-table">
      <thead><tr><th>Éléments</th><th class="num">Base</th><th class="num">Taux</th><th class="num">Montant</th></tr></thead>
      <tbody>
        <tr class="section"><td colspan="4">Gains</td></tr>
        ${payslipRow('Salaire de base', `${fmt(pay.base)}`, '—', `${fmt(pay.base)} FCFA`)}
        ${pay.absence ? payslipRow('Retenue absence non justifiée', `${fmt(pay.absence)}`, '1/30', `− ${fmt(pay.absence)} FCFA`, 'deduction') : ''}
        ${payslipRow(`Heures supplémentaires (${fmtHours(emp.otWeek * 4)})`, `${fmt(pay.ot)}`, 'CCNI 2019', `${fmt(pay.ot)} FCFA`)}
        ${payslipRow('Total brut', '', '', `${fmt(pay.gross)} FCFA`, 'total')}

        <tr class="section"><td colspan="4">Retenues salariales</td></tr>
        ${pay.exempt
          ? payslipRow('Stage / prestation', '', '', 'Non soumis', 'muted')
          : payslipRow('CNSS · part salariale', `${fmt(pay.capped)}`, '5,6 %', `− ${fmt(pay.cnssEmployee)} FCFA`)}
        ${pay.exempt ? '' : payslipRow('IPRES · part salariale', `${fmt(pay.capped)}`, '5,6 %', `− ${fmt(pay.ipresEmployee)} FCFA`)}
        ${pay.exempt ? '' : payslipRow('Impôt sur le revenu', `${fmt(pay.taxable)}`, 'barème simplifié', `− ${fmt(pay.ir)} FCFA`)}
        ${payslipRow('Net à payer', '', '', `${fmt(pay.net)} FCFA`, 'net')}

        <tr class="section"><td colspan="4">Charges patronales</td></tr>
        ${pay.exempt
          ? payslipRow('Charges patronales', '', '', 'Non applicables', 'muted')
          : payslipRow('CNSS · part patronale', `${fmt(pay.capped)}`, '10,8 %', `${fmt(pay.cnssEmployer)} FCFA`)}
        ${pay.exempt ? '' : payslipRow('IPRES · part patronale', `${fmt(pay.capped)}`, '2,8 %', `${fmt(pay.ipresEmployer)} FCFA`)}
        ${payslipRow('Coût employeur', '', '', `${fmt(pay.cost)} FCFA`, 'employer')}
      </tbody>
    </table>
    </div>

    <div class="payslip-foot">
      <div>
        <strong>${absence ? `Absence du jour : ${escapeHtml(absence.type)} · ${absenceMeta(absence.status).label}` : 'Aucune absence signalée aujourd’hui'}</strong>
        <span>Congés : ${emp.leaveBalance} jours restants · ${emp.leaveTaken}/${emp.leaveAcquired} pris</span>
      </div>
      <p>Document de démonstration. Taux CNSS/IPRES indicatifs et barème IR simplifiés : hypothèses pédagogiques à valider avec un expert-comptable avant toute paie réelle.</p>
    </div>

    <div class="modal-actions">
      <button class="btn btn-light" data-close-modal>Fermer</button>
      <button class="btn btn-dark" type="button" data-export-payslip="${emp.id}"><svg class="icon"><use href="#i-download"/></svg> Exporter le bulletin</button>
    </div>
  </div>`;

  openModal('modal-payslip');
}

function exportPayslip(emp) {
  const pay = payrollParts(emp);
  const rows = [
    ['Bulletin de paie simplifié', company.name],
    ['Période', 'Décembre 2026'],
    ['Salarié', emp.name],
    ['Poste', emp.role],
    ['Site', emp.site],
    ['N° CNSS', emp.cnssNumber],
    ['N° IPRES', emp.ipresNumber],
    [],
    ['Élément', 'Base', 'Taux', 'Montant FCFA'],
    ['Salaire de base', Math.round(pay.base), '', Math.round(pay.base)],
    ['Retenue absence', Math.round(pay.absence), '', -Math.round(pay.absence)],
    ['Heures sup', Math.round(pay.ot), 'CCNI 2019', Math.round(pay.ot)],
    ['Total brut', '', '', Math.round(pay.gross)],
    ['CNSS salarié', Math.round(pay.capped), '5,6 %', -Math.round(pay.cnssEmployee)],
    ['IPRES salarié', Math.round(pay.capped), '5,6 %', -Math.round(pay.ipresEmployee)],
    ['Impôt sur le revenu', Math.round(pay.taxable), 'barème', -Math.round(pay.ir)],
    ['Net à payer', '', '', Math.round(pay.net)],
    ['CNSS patronale', Math.round(pay.capped), '10,8 %', Math.round(pay.cnssEmployer)],
    ['IPRES patronale', Math.round(pay.capped), '2,8 %', Math.round(pay.ipresEmployer)],
    ['Coût employeur', '', '', Math.round(pay.cost)],
    [],
    ['Document de démonstration', 'Taux et barème simplifiés']
  ];
  downloadCsv(`wakhtu-bulletin-${emp.id}-${fileDate()}.csv`, rows);
  toast(`Bulletin de ${emp.name} exporté.`, 'success');
}

function downloadDemoDoc(name) {
  logAudit(`Document de démonstration consulté : ${name}.`, 'info');
  toast(`« ${name} » est un document de démonstration. Aucun fichier réel n’est stocké.`, 'info');
}

/* --------------------------------------------------------------------------
   12b. Démonstration guidée — visite, scénarios, mode 5 minutes
   -------------------------------------------------------------------------- */

const TOUR_STEPS = [
  {
    panel: 'dashboard', target: '.kpi-grid', duration: '40 s',
    title: 'La vue consolidée',
    text: 'Présence, retards, absences et heures sup sur un seul écran. Tous les chiffres viennent des mêmes données.'
  },
  {
    panel: 'dashboard', target: '#alerts-list', duration: '35 s',
    title: 'Des priorités actionnables',
    text: 'Chaque alerte ouvre directement la bonne action : filtrer les retards, justifier une absence, préparer la paie ou synchroniser un kiosque.'
  },
  {
    panel: 'kiosk', target: '#kiosk-flow', duration: '50 s',
    title: 'Le kiosque en 2 secondes',
    text: 'Code à 4 chiffres, photo de preuve, heure de Dakar. Le salarié ne voit ni les salaires, ni les autres sites, ni les rapports.'
  },
  {
    panel: 'team', target: '#team-tbody tr', duration: '50 s',
    title: 'Un dossier salarié complet',
    text: 'Contrat, absences, justificatifs, congés, CNSS, IPRES et documents : tout est au même endroit, avec une trace de chaque correction.'
  },
  {
    panel: 'payroll', target: '.pay-social', duration: '50 s',
    title: 'Du brut au net',
    text: 'CNSS, IPRES et impôt sur le revenu sont estimés, puis résumés dans un bulletin simplifié. Le net à payer et le coût employeur sont visibles.'
  },
  {
    panel: 'reports', target: '#report-kpis', duration: '40 s',
    title: 'La preuve, pas l’intuition',
    text: 'Présence, ponctualité, heures sup par site et journal d’audit. Une lecture simple pour décider et pour répondre à un contrôle.'
  },
  {
    panel: 'settings', target: '#settings-identity-form', duration: '35 s',
    title: 'Votre entreprise, votre Wakhtu',
    text: 'Nom, sites, budget d’heures sup et code direction. La personnalisation reste sur cet appareil et s’applique partout.'
  }
];

function updateTourTimer() {
  const timer = $('#tour-timer');
  if (!timer) return;
  if (state.tour.mode !== 'presentation') {
    timer.textContent = '';
    return;
  }
  const seconds = Math.max(0, state.tour.remaining);
  timer.textContent = `${Math.floor(seconds / 60)}:${pad(seconds % 60)}`;
}

function placeTourBox(target) {
  if (!state.tour.active) return;
  const spot = $('#tour-spotlight');
  const card = $('#tour-card');
  if (!spot || !card) return;
  const margin = 16;
  const pad = 7;
  const rect = target ? target.getBoundingClientRect() : null;

  if (!rect || rect.width < 4 || rect.height < 4) {
    spot.style.display = 'none';
    const cardRect = card.getBoundingClientRect();
    card.style.left = `${Math.max(margin, (window.innerWidth - cardRect.width) / 2)}px`;
    card.style.top = `${Math.max(margin, (window.innerHeight - cardRect.height) / 2)}px`;
    return;
  }

  spot.style.display = 'block';
  spot.style.left = `${Math.max(8, rect.left - pad)}px`;
  spot.style.top = `${Math.max(8, rect.top - pad)}px`;
  spot.style.width = `${Math.min(window.innerWidth - 16, rect.width + pad * 2)}px`;
  spot.style.height = `${Math.min(window.innerHeight - 16, rect.height + pad * 2)}px`;

  const cardRect = card.getBoundingClientRect();
  let left = rect.left + rect.width / 2 - cardRect.width / 2;
  left = Math.max(margin, Math.min(window.innerWidth - cardRect.width - margin, left));
  let top = rect.bottom + 18;
  if (top + cardRect.height > window.innerHeight - margin) {
    const above = rect.top - cardRect.height - 18;
    top = above >= margin ? above : Math.max(margin, window.innerHeight - cardRect.height - margin);
  }
  if (top < margin) top = margin;
  card.style.left = `${left}px`;
  card.style.top = `${top}px`;
}

function placeTour() {
  if (!state.tour.active) return;
  const step = TOUR_STEPS[state.tour.index];
  const target = step?.target ? document.querySelector(step.target) : null;
  if (target) target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'auto' });
  setTimeout(() => placeTourBox(target), 60);
}

function renderTourStep() {
  if (!state.tour.active) return;
  const step = TOUR_STEPS[state.tour.index];
  if (!step) { endTour(true); return; }
  if (step.panel) {
    setPanel(step.panel);
    setHash(`#demo/${step.panel}`);
  }
  const kicker = $('#tour-kicker');
  if (kicker) {
    const mode = state.tour.mode === 'presentation' ? 'Présentation' : 'Visite guidée';
    kicker.textContent = `${mode} · ${state.tour.index + 1}/${TOUR_STEPS.length}${step.duration ? ` · ${step.duration}` : ''}`;
  }
  setText('tour-title', step.title);
  setText('tour-text', step.text);
  const progress = $('#tour-progress-bar');
  if (progress) progress.style.width = `${Math.round(((state.tour.index + 1) / TOUR_STEPS.length) * 100)}%`;
  const prev = $('#btn-tour-prev');
  if (prev) prev.disabled = state.tour.index === 0;
  const next = $('#btn-tour-next');
  if (next) next.textContent = state.tour.index === TOUR_STEPS.length - 1 ? 'Terminer' : 'Suivant';
  updateTourTimer();
  setTimeout(placeTour, 40);
}

function startTour(mode = 'tour') {
  if (state.role !== 'manager') {
    openManagerAccess('dashboard');
    toast('Ouvrez d’abord l’espace direction pour lancer la visite.', 'info');
    return;
  }
  closeModals();
  state.tour.active = true;
  state.tour.index = 0;
  state.tour.mode = mode;
  state.tour.remaining = mode === 'presentation' ? 300 : 0;
  const root = $('#tour-root');
  if (root) root.hidden = false;
  clearInterval(state.tourTimer);
  state.tourTimer = null;
  if (mode === 'presentation') {
    state.tourTimer = setInterval(() => {
      state.tour.remaining -= 1;
      updateTourTimer();
      if (state.tour.remaining <= 0) {
        clearInterval(state.tourTimer);
        state.tourTimer = null;
        endTour(true);
        toast('Les 5 minutes sont écoulées. Vous pouvez relancer la présentation.', 'info');
      }
    }, 1000);
  }
  renderTourStep();
  toast(mode === 'presentation' ? 'Présentation 5 minutes lancée. Suivez les 7 étapes.' : 'Visite guidée lancée. Suivez les 7 étapes.', 'info');
}

function endTour(silent = false) {
  state.tour.active = false;
  clearInterval(state.tourTimer);
  state.tourTimer = null;
  const root = $('#tour-root');
  if (root) root.hidden = true;
  if (!silent) toast('Visite terminée. Vous pouvez continuer librement.', 'info');
}

function tourNext() {
  if (!state.tour.active) return;
  if (state.tour.index >= TOUR_STEPS.length - 1) { endTour(); return; }
  state.tour.index += 1;
  renderTourStep();
}

function tourPrev() {
  if (!state.tour.active || state.tour.index <= 0) return;
  state.tour.index -= 1;
  renderTourStep();
}

function runScenario(name) {
  if (state.role !== 'manager') return;
  if (name === 'retard') {
    state.site = 'all';
    renderSiteSelect();
    setPanel('kiosk');
    setHash('#demo/kiosk');
    state.kioskInput = '7913';
    renderKiosk();
    toast('Khady Faye : code 7913 chargé. Appuyez sur OK pour enregistrer son arrivée à 08:32.', 'info');
    return;
  }
  if (name === 'absence') {
    setPanel('team');
    setHash('#demo/team');
    state.teamFilter = 'unjustified';
    $$('.filter').forEach((f) => f.classList.toggle('active', f.dataset.filter === 'unjustified'));
    renderTeam();
    openEmployee('samba-gaye', 'absences');
    toast('Dossier de Samba Gaye ouvert. Enregistrez son justificatif pour annuler la retenue.', 'info');
    return;
  }
  if (name === 'paie') {
    setPanel('payroll');
    setHash('#demo/payroll');
    setTimeout(() => openPayslip('awa-diop'), 260);
    toast('Bulletin d’Awa Diop ouvert : brut, CNSS, IPRES, IR et net à payer.', 'info');
  }
}

/* --------------------------------------------------------------------------
   13. Exports CSV
   -------------------------------------------------------------------------- */

function csvCell(value) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

function downloadCsv(filename, rows) {
  const csv = rows.map((row) => row.map(csvCell).join(';')).join('\r\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function fileDate() {
  const p = dakarParts(demoNow());
  return `${p.year}-${pad(p.month)}-${pad(p.day)}`;
}

function exportDay() {
  const rows = [
    ['Employé', 'Poste', 'Site', 'Statut', 'Arrivée', 'Départ', 'Retard (min)', 'HS semaine (h)', 'Absence du jour', 'Justificatif']
  ];
  siteFiltered().forEach((e) => {
    const absence = todayAbsence(e);
    const absenceLabel = absence ? `${absence.type} · ${absenceMeta(absence.status).label}` : '';
    rows.push([
      e.name, e.role, e.site, statusLabel(e.status), e.checkIn || '', e.checkOut || '', lateMinutes(e),
      String(e.otWeek).replace('.', ','), absenceLabel, absence?.document || ''
    ]);
  });
  downloadCsv(`wakhtu-pointage-${fileDate()}.csv`, rows);
  toast(`Pointage du jour exporté (${siteFiltered().length} employés).`, 'success');
}

function exportPayroll() {
  const rows = [
    ['Employé', 'Poste', 'Site', 'Contrat', 'Salaire base', 'HS mois', 'Coût HS', 'Retenue absence', 'Brut', 'CNSS salarié', 'IPRES salarié', 'IR', 'Net à payer', 'CNSS patronale', 'IPRES patronale', 'Coût employeur']
  ];
  let totalNet = 0;
  let totalCost = 0;
  const people = siteFiltered();
  people.forEach((e) => {
    const pay = payrollParts(e);
    totalNet += pay.net;
    totalCost += pay.cost;
    rows.push([
      e.name, e.role, e.site, e.contract, Math.round(pay.base), String(e.otWeek * 4).replace('.', ','),
      Math.round(pay.ot), Math.round(pay.absence), Math.round(pay.gross), Math.round(pay.cnssEmployee),
      Math.round(pay.ipresEmployee), Math.round(pay.ir), Math.round(pay.net), Math.round(pay.cnssEmployer),
      Math.round(pay.ipresEmployer), Math.round(pay.cost)
    ]);
  });
  rows.push(['TOTAL', '', '', '', '', '', '', '', '', '', '', '', Math.round(totalNet), '', '', Math.round(totalCost)]);
  const siteSlug = state.site.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const suffix = state.site === 'all' ? '' : `-${siteSlug}`;
  downloadCsv(`wakhtu-prepaie-decembre-2026${suffix}.csv`, rows);
  toast(`Pré-paie exportée (${people.length} employés). Net à payer : ${fmt(totalNet)} FCFA.`, 'success');
}

/* --------------------------------------------------------------------------
   14. Actions de démonstration
   -------------------------------------------------------------------------- */

function syncKiosks() {
  if (!state.pendingSync) {
    toast('Tous les kiosques sont déjà synchronisés.', 'info');
    return;
  }
  const count = state.pendingSync;
  state.pendingSync = 0;
  const pending = $('#pending-sync');
  if (pending) pending.textContent = '0';
  logAudit(`${count} pointage${count > 1 ? 's' : ''} synchronisé${count > 1 ? 's' : ''} depuis les kiosques hors-ligne.`, 'correction');
  renderAlerts(metrics());
  renderTeam();
  renderSites();
  renderReports();
  toast(`${count} pointage${count > 1 ? 's' : ''} synchronisé${count > 1 ? 's' : ''}. Rien n'a été perdu.`, 'success');
}

function validatePayroll() {
  if (state.payrollValidated) {
    toast('Cette période est déjà validée.', 'info');
    return;
  }
  state.payrollValidated = true;
  logAudit(`Période de pré-paie validée par ${company.manager}.`, 'correction');
  renderPayroll();
  renderReports();
  toast('Période validée. Les heures sont prêtes pour la paie.', 'success');
}

async function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) {
      await $('#view-app').requestFullscreen();
      toast('Mode plein écran activé. Appuyez sur Échap pour sortir.', 'info');
    } else {
      await document.exitFullscreen();
    }
  } catch (err) {
    toast('Le plein écran n’est pas disponible dans ce navigateur.', 'warn');
  }
}

function copyPitch() {
  const steps = $$('.pitch-step').map((step) => {
    const time = step.querySelector('.pitch-time')?.textContent || '';
    const label = step.querySelector('strong')?.textContent || '';
    const text = step.querySelector('p')?.textContent || '';
    return `${time} — ${label}\n${text}`;
  }).join('\n\n');
  const full = `PITCH WAKHTU (90 secondes)\n\n${steps}\n\n— Wakhtu, le pointage qui tient compte de votre réalité.`;

  const done = () => toast('Script copié. Vous pouvez le coller dans vos notes.', 'success');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(full).then(done).catch(() => fallbackCopy(full, done));
  } else {
    fallbackCopy(full, done);
  }
}

function fallbackCopy(text, done) {
  const area = document.createElement('textarea');
  area.value = text;
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  try { document.execCommand('copy'); done(); } catch (err) { toast('Copie impossible. Sélectionnez le texte manuellement.', 'warn'); }
  area.remove();
}

/* --------------------------------------------------------------------------
   15. Initialisation & événements
   -------------------------------------------------------------------------- */

function resetDemo() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(KIOSK_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem('wakhtu.camera.blocked');
  } catch (err) { /* ignoré */ }
  toast('Réinitialisation complète de la démo…', 'info');
  setTimeout(() => window.location.reload(), 350);
}

function bindEvents() {
  document.addEventListener('click', (e) => {
    const alert = e.target.closest('[data-alert-action]');
    if (alert) {
      e.preventDefault();
      const action = alert.dataset.alertAction;
      if (action === 'sync') { syncKiosks(); return; }
      if (action === 'payroll') { setPanel('payroll'); setHash('#demo/payroll'); return; }
      if (action === 'team-late' || action === 'team-absent' || action === 'team-unjustified') {
        state.teamFilter = action === 'team-late' ? 'late' : action === 'team-absent' ? 'absent' : 'unjustified';
        setPanel('team');
        setHash('#demo/team');
        return;
      }
    }
    const justify = e.target.closest('[data-justify-absence]');
    if (justify) {
      e.preventDefault();
      const id = justify.dataset.justifyAbsence;
      closeModals();
      openAbsenceForm(id);
      return;
    }
    const payslip = e.target.closest('[data-payslip]');
    if (payslip) {
      e.preventDefault();
      openPayslip(payslip.dataset.payslip);
      return;
    }
    const exportSlip = e.target.closest('[data-export-payslip]');
    if (exportSlip) {
      e.preventDefault();
      const emp = employeeById(exportSlip.dataset.exportPayslip);
      if (emp) exportPayslip(emp);
      return;
    }
    const demoDoc = e.target.closest('[data-demo-doc]');
    if (demoDoc) {
      e.preventDefault();
      downloadDemoDoc(demoDoc.dataset.demoDoc);
      return;
    }
    const demoAction = e.target.closest('[data-demo-action]');
    if (demoAction) {
      e.preventDefault();
      const action = demoAction.dataset.demoAction;
      const panel = action === 'absence' ? 'team' : action === 'paie' ? 'payroll' : action === 'retard' ? 'kiosk' : 'dashboard';
      closeModals();
      openManagerAccess(panel, action);
      return;
    }
    const open = e.target.closest('[data-open-app]');
    if (open) {
      e.preventDefault();
      closeModals();
      openManagerAccess(open.dataset.openApp);
      return;
    }
    const employee = e.target.closest('[data-open-employee]');
    if (employee) {
      e.preventDefault();
      openEmployeeSpace();
      return;
    }
    const setup = e.target.closest('[data-open-setup]');
    if (setup) {
      e.preventDefault();
      closeModals();
      openSetup(state.role === 'manager');
      return;
    }
    const siteAssign = e.target.closest('[data-site-assign]');
    if (siteAssign) {
      e.preventDefault();
      openAddEmployee(siteAssign.dataset.siteAssign);
      return;
    }
    const siteFilter = e.target.closest('[data-site-filter]');
    if (siteFilter) {
      e.preventDefault();
      filterBySite(siteFilter.dataset.siteFilter);
      return;
    }
    const siteKiosk = e.target.closest('[data-site-kiosk]');
    if (siteKiosk) {
      e.preventDefault();
      openSiteKiosk(siteKiosk.dataset.siteKiosk);
      return;
    }
    const removeSiteBtn = e.target.closest('[data-remove-site]');
    if (removeSiteBtn) {
      e.preventDefault();
      removeSite(removeSiteBtn.dataset.removeSite);
      return;
    }
    const exit = e.target.closest('[data-exit-demo], #btn-exit');
    if (exit) {
      e.preventDefault();
      closeApp();
      return;
    }
    if (e.target.closest('[data-close-modal]')) {
      closeModals();
      return;
    }
    if (e.target.closest('[data-open-pitch]')) {
      openModal('modal-pitch');
      return;
    }
    if (e.target.closest('[data-open-contact]')) {
      openModal('modal-contact');
      return;
    }
    const sidebar = $('#sidebar');
    if (sidebar?.classList.contains('open') && !e.target.closest('#sidebar') && !e.target.closest('#btn-mobile-menu')) {
      sidebar.classList.remove('open');
    }
  });

  $$('.side-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      setPanel(btn.dataset.panel);
      setHash(`#demo/${btn.dataset.panel}`);
    });
  });

  $('#btn-company')?.addEventListener('click', () => openSetup(true));

  $('#site-select')?.addEventListener('change', (e) => {
    state.site = e.target.value;
    state.teamFilter = 'all';
    $$('.filter').forEach((f) => f.classList.toggle('active', f.dataset.filter === 'all'));
    renderAll();
    if (state.panel === 'kiosk') renderKiosk();
    const scope = state.site === 'all' ? 'tous les sites' : state.site;
    toast(`Vue filtrée sur ${scope}.`, 'info');
  });

  $('#btn-mobile-menu')?.addEventListener('click', () => {
    $('#sidebar')?.classList.toggle('open');
  });

  $('#btn-sync')?.addEventListener('click', syncKiosks);
  $('#btn-validate-payroll')?.addEventListener('click', validatePayroll);
  $('#btn-export-payroll')?.addEventListener('click', exportPayroll);
  $('#btn-export-day')?.addEventListener('click', exportDay);
  $('#btn-team-export')?.addEventListener('click', exportDay);
  $('#btn-fullscreen')?.addEventListener('click', toggleFullscreen);
  $('#btn-copy-pitch')?.addEventListener('click', copyPitch);

  $('#btn-kiosk-location')?.addEventListener('click', openKioskLocation);
  $('#kiosk-location-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const custom = String($('#kiosk-location-custom')?.value || '').trim();
    const site = String($('#kiosk-location-site')?.value || '').trim();
    if (!custom && !site) {
      toast('Choisissez un site ou saisissez un nom de lieu.', 'warn');
      return;
    }
    setKioskLocation(custom || site);
    closeModals();
  });
  $('#btn-kiosk-location-default')?.addEventListener('click', () => {
    setKioskLocation('');
    closeModals();
  });

  $('#btn-bell')?.addEventListener('click', () => {
    const m = metrics();
    toast(`Aujourd'hui : ${m.present} présents, ${m.late} retards, ${m.absent} absents. ${fmt(m.otCost)} FCFA d'heures sup.`, 'info');
  });

  $('#btn-add-employee')?.addEventListener('click', openAddEmployee);

  $('#btn-reset-demo')?.addEventListener('click', resetDemo);
  $('#btn-settings-reset')?.addEventListener('click', resetDemo);

  $('#btn-tour')?.addEventListener('click', () => startTour('tour'));
  $('#btn-presentation')?.addEventListener('click', () => startTour('presentation'));
  $('#btn-tour-next')?.addEventListener('click', tourNext);
  $('#btn-tour-prev')?.addEventListener('click', tourPrev);
  $('#btn-tour-skip')?.addEventListener('click', () => endTour());
  $$('[data-scenario]').forEach((btn) => {
    btn.addEventListener('click', () => runScenario(btn.dataset.scenario));
  });
  window.addEventListener('resize', () => placeTour());
  window.addEventListener('scroll', () => placeTour(), true);

  document.addEventListener('keydown', (e) => {
    if (!state.tour.active) return;
    if (e.key === 'Escape') { endTour(); return; }
    if (e.key === 'ArrowRight') tourNext();
    if (e.key === 'ArrowLeft') tourPrev();
  });

  $('#keypad')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-key]');
    if (btn) pressKey(btn.dataset.key);
  });
  $('#btn-kiosk-clear')?.addEventListener('click', () => setKioskInput(''));
  $('#btn-kiosk-help')?.addEventListener('click', () => {
    toast('Code oublié ? Le responsable du site peut vous aider, ou appelez le 77 000 00 00.', 'info');
  });

  $$('[data-demo-pin]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setKioskInput(btn.dataset.demoPin);
      setTimeout(() => submitKiosk(), 280);
    });
  });

  $$('[data-demo-call]').forEach((btn) => {
    btn.addEventListener('click', simulateMissedCall);
  });

  $('#kiosk-overlay')?.addEventListener('click', (e) => {
    const dismiss = e.target.closest('[data-close-success]') || e.target.id === 'kiosk-overlay';
    if (!dismiss) return;
    $('#kiosk-overlay')?.classList.remove('show');
    document.body.classList.remove('kiosk-success');
    clearTimeout(state.overlayTimer);
    setKioskFlow('pin');
    renderKiosk();
  });

  $('#btn-photo-capture')?.addEventListener('click', photoAction);
  $('#btn-photo-skip')?.addEventListener('click', skipPhoto);

  $('#btn-employee-exit')?.addEventListener('click', closeApp);

  $('#btn-access-demo')?.addEventListener('click', () => unlockManager(state.pendingPanel, true));
  $('#btn-access-setup')?.addEventListener('click', () => {
    closeModals();
    openSetup(false);
  });
  $('#btn-access-reset')?.addEventListener('click', () => {
    if (window.confirm('Réinitialiser la démo et revenir à Teranga Market ?')) resetDemo();
  });

  $('#access-code')?.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
    const error = $('#access-error');
    if (error) error.hidden = true;
  });

  $('#access-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#access-code');
    const error = $('#access-error');
    const value = String(input?.value || '').trim();
    if (!validCode(value)) {
      if (error) { error.hidden = false; error.textContent = 'Entrez les 4 chiffres du code direction.'; }
      input?.focus();
      return;
    }
    if (value !== company.code) {
      if (error) { error.hidden = false; error.textContent = 'Code incorrect. Réessayez ou utilisez la démo.'; }
      if (input) { input.value = ''; input.focus(); }
      return;
    }
    if (error) error.hidden = true;
    unlockManager(state.pendingPanel);
  });

  $('#setup-form')?.addEventListener('submit', submitSetup);

  $('#btn-setup-demo')?.addEventListener('click', () => {
    fillSetupForm(DEFAULT_COMPANY);
    toast('Teranga Market chargé. Modifiez-le ou créez votre propre espace.', 'info');
  });

  $('#btn-add-setup-site')?.addEventListener('click', () => {
    const rows = $$('#setup-sites .site-input-row').map((row) => ({
      name: row.querySelector('.setup-site-name')?.value || '',
      manager: row.querySelector('.setup-site-manager')?.value || ''
    }));
    if (rows.length >= 6) { toast('La démo est limitée à 6 sites.', 'warn'); return; }
    rows.push({ name: '', manager: '' });
    renderSetupSites(rows);
  });

  $('#setup-sites')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-setup-site]');
    if (!btn) return;
    const allRows = $$('#setup-sites .site-input-row');
    const rows = allRows.map((row) => ({
      name: row.querySelector('.setup-site-name')?.value || '',
      manager: row.querySelector('.setup-site-manager')?.value || ''
    }));
    if (rows.length <= 1) return;
    rows.splice(allRows.indexOf(btn.closest('.site-input-row')), 1);
    renderSetupSites(rows);
  });

  $('#settings-identity-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const name = String(data.get('company') || '').trim();
    const manager = String(data.get('manager') || '').trim();
    if (!name || !manager) { toast('Le nom de l’entreprise et le responsable sont obligatoires.', 'warn'); return; }
    company.name = name.slice(0, 40);
    company.sector = String(data.get('sector') || company.sector);
    company.manager = manager.slice(0, 40);
    company.managerRole = String(data.get('managerRole') || '').trim().slice(0, 40) || 'Responsable';
    applyCompany();
    logAudit(`Identité mise à jour : ${company.name}.`, 'correction');
    toast('Identité de l’entreprise enregistrée.', 'success');
  });

  $('#settings-pointage-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const code = String(data.get('code') || '').trim();
    if (!validCode(code)) { toast('Le code direction doit contenir 4 chiffres.', 'warn'); return; }
    company.photo = data.get('photo') === 'on';
    company.otBudget = Math.max(0, Math.round(Number(data.get('otBudget') || 0)));
    company.code = code;
    applyCompany();
    logAudit(`Réglages de pointage mis à jour (photo ${company.photo ? 'activée' : 'désactivée'}).`, 'correction');
    toast('Réglages de pointage et d’accès enregistrés.', 'success');
  });

  $('#btn-settings-add-site')?.addEventListener('click', () => {
    const nameInput = $('#settings-new-site');
    const managerInput = $('#settings-new-site-manager');
    if (addSite(nameInput?.value || '', managerInput?.value || '')) {
      if (nameInput) nameInput.value = '';
      if (managerInput) managerInput.value = '';
    }
  });

  $('#btn-settings-open-setup')?.addEventListener('click', () => openSetup(true));
  $('#btn-settings-export-json')?.addEventListener('click', exportDataJson);
  $('#btn-settings-export-all')?.addEventListener('click', exportPayroll);

  $('#btn-sites-add')?.addEventListener('click', () => {
    const form = $('#site-form');
    if (form) form.reset();
    openModal('modal-site');
  });
  $('#site-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    if (addSite(data.get('name'), data.get('manager'))) closeModals();
  });

  $('#btn-sites-export')?.addEventListener('click', exportReport);
  $('#btn-report-export')?.addEventListener('click', exportReport);
  $('#report-period')?.addEventListener('change', (e) => {
    state.reportPeriod = e.target.value === 'month' ? 'month' : 'week';
    renderReports();
  });

  $('#add-employee-form')?.addEventListener('submit', submitEmployee);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if ($('.modal.show')) closeModals();
      else $('#sidebar')?.classList.remove('open');
      return;
    }
    if (!$('#view-app')?.classList.contains('active')) return;
    if (state.panel !== 'kiosk') return;
    if ($('#photo-capture')?.classList.contains('show')) return;
    const tag = document.activeElement?.tagName;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
    if (/^\d$/.test(e.key)) { e.preventDefault(); pressKey(e.key); }
    else if (e.key === 'Backspace') { e.preventDefault(); pressKey('back'); }
    else if (e.key === 'Enter') { e.preventDefault(); pressKey('ok'); }
  });

  $('#team-filters')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter');
    if (!btn) return;
    state.teamFilter = btn.dataset.filter;
    $$('.filter').forEach((f) => f.classList.toggle('active', f === btn));
    renderTeam();
  });

  $('#team-search')?.addEventListener('input', (e) => {
    state.teamSearch = e.target.value.trim();
    renderTeam();
  });

  $('#team-tbody')?.addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-employee]');
    if (row) openEmployee(row.dataset.employee);
  });

  $('#payroll-tbody')?.addEventListener('click', (e) => {
    const slip = e.target.closest('[data-payslip]');
    if (slip) {
      e.stopPropagation();
      openPayslip(slip.dataset.payslip);
      return;
    }
    const row = e.target.closest('tr[data-employee]');
    if (row) openEmployee(row.dataset.employee);
  });

  $('#absence-form')?.addEventListener('submit', submitAbsenceForm);

  $('#sites-tbody')?.addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-site-row]');
    if (row) filterBySite(row.dataset.siteRow);
  });

  $('#contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const name = String(data.get('name') || '').trim();
    const companyName = String(data.get('company') || '').trim();
    e.target.reset();
    closeModals();
    toast(`Merci ${name || 'à vous'} ! La demande pour ${companyName || 'votre entreprise'} est enregistrée (démo).`, 'success');
  });

  $$('.modal').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModals();
    });
  });
}

function init() {
  tickClock();
  setInterval(tickClock, 1000);
  applyCompanyUI();
  setKioskFlow('pin');
  renderAll();
  bindEvents();

  const hash = window.location.hash;
  if (hash.startsWith('#employee')) {
    openEmployeeSpace();
  } else if (hash.startsWith('#demo')) {
    const panel = hash.split('/')[1] || 'dashboard';
    if (state.managerUnlocked) openApp(panel);
    else openManagerAccess(panel);
  }

  if (window.matchMedia('(max-width: 980px)').matches) {
    $('#sidebar')?.classList.remove('open');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

