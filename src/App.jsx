import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';

const STORAGE_KEY = 'baitul_ulum_academy_state_v7';

const readEnvVar = (keys) => {
  for (const key of keys) {
    if (typeof window !== 'undefined' && window.__ENV__ && window.__ENV__[key]) {
      return window.__ENV__[key];
    }
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
      return process.env[key];
    }
  }
  return '';
};

const ENV_SUPABASE_URL = readEnvVar(['NEXT_PUBLIC_SUPABASE_URL', 'VITE_SUPABASE_URL', 'REACT_APP_SUPABASE_URL']);
const ENV_SUPABASE_ANON_KEY = readEnvVar([
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'VITE_SUPABASE_ANON_KEY',
  'REACT_APP_SUPABASE_ANON_KEY',
]);

const OFFICIAL_LOGO_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 210" width="720" height="210">
  <defs>
    <linearGradient id="navyGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#032E4A"/>
      <stop offset="100%" stop-color="#06456E"/>
    </linearGradient>
    <linearGradient id="tealGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#045D68"/>
      <stop offset="100%" stop-color="#077A88"/>
    </linearGradient>
  </defs>
  <rect width="720" height="210" fill="none"/>
  <g transform="translate(24,14)">
    <path d="M98 10 L166 56 L166 106 L146 101 L146 66 L98 33 L50 66 L50 101 L30 106 L30 56 Z" fill="url(#navyGrad)"/>
    <rect x="81" y="64" width="14" height="14" rx="2" fill="#C69F5A"/>
    <rect x="101" y="64" width="14" height="14" rx="2" fill="#C69F5A"/>
    <rect x="81" y="84" width="14" height="14" rx="2" fill="#C69F5A"/>
    <rect x="101" y="84" width="14" height="14" rx="2" fill="#C69F5A"/>
    <path d="M12 118 Q56 108 98 134 Q140 108 184 118 L184 134 Q140 124 98 150 Q56 124 12 134 Z" fill="url(#tealGrad)"/>
    <path d="M4 142 Q52 130 98 162 Q144 130 192 142 L192 158 Q144 146 98 178 Q52 146 4 158 Z" fill="url(#navyGrad)"/>
  </g>
  <text x="245" y="76" font-family="Traditional Arabic, Amiri, serif" font-size="52" font-weight="bold" fill="#202B32">بَيْتُ الْعُلُوْمِ</text>
  <text x="245" y="138" font-family="Arial, Helvetica, sans-serif" font-size="48" font-weight="900" letter-spacing="1" fill="#045D68">BAITUL ULUM</text>
  <text x="248" y="176" font-family="Arial, Helvetica, sans-serif" font-size="25" font-weight="700" letter-spacing="14" fill="#C69F5A">ACADEMY</text>
</svg>`);

const DEFAULT_CONFIG = {
  institutionName: 'Baitul Ulum Academy',
  programName: 'Program Tahsin Surah Al-Fatihah Pemula Gratis',
  programTagline: 'Kelas Online Pembenahan Bacaan Surah Al-Fatihah Khusus Pemula — 100% Gratis',
  programDescription:
    'Program pembinaan intensif khusus pemula untuk menyempurnakan makharijul huruf, sifatul huruf, ketepatan harakat, dan kaidah tajwid pada Surah Al-Fatihah secara bertahap bersama pengajar.',
  scheduleInfo: 'Setiap Sabtu & Ahad • Pukul 20.00 – 21.00 WIB (Via Zoom / Google Meet)',
  adminWhatsapp: '082298992916',
  instagramHandle: '@baitululum_academy',
  registrationUrl: 'https://baitul-ulum-academy.vercel.app/pendaftaran/tahsin-al-fatihah',
  isRegistrationOpen: true,
  quota: 20,
  maxFileSizeMb: 5,
  requiredShareCount: 1,
  maxShareCount: 5,
  passingScore: 75,
  teacherPasscode: 'guru1234',
  adminPasscode: 'admin1234',
  logoUrl: OFFICIAL_LOGO_SVG,
  supabaseEnabled: Boolean(ENV_SUPABASE_URL && ENV_SUPABASE_ANON_KEY),
  supabaseUrl: ENV_SUPABASE_URL,
  supabaseAnonKey: ENV_SUPABASE_ANON_KEY,
  googleSheetsEnabled: false,
  googleSheetsWebAppUrl: '',
};

const DEFAULT_CRITERIA = [
  { id: 'makhraj', label: 'Makhorijul Huruf', weight: 30 },
  { id: 'tajwid', label: 'Tajwid', weight: 30 },
  { id: 'kelancaran', label: 'Kelancaran', weight: 25 },
  { id: 'kehadiran', label: 'Kehadiran', weight: 15 },
];

const INITIAL_REGISTRANTS = [
  {
    id: 'reg-1',
    regNumber: 'BUA-2026-1001',
    participantNumber: 'TAF-2026-001',
    registeredAt: '2026-12-01',
    fullName: 'Ahmad Fauzan',
    gender: 'Laki-laki',
    age: 24,
    domicile: 'Medan',
    whatsapp: '081234567890',
    readingAbility: 'Sudah lancar membaca, tetapi belum paham hukum tajwid.',
    willingFourMeetings: true,
    followProof: { name: 'bukti_follow_ahmad.jpg', url: OFFICIAL_LOGO_SVG },
    shareProofs: [
      { name: 'share_grup_1.jpg', url: OFFICIAL_LOGO_SVG },
      { name: 'share_grup_2.jpg', url: OFFICIAL_LOGO_SVG },
      { name: 'share_grup_3.jpg', url: OFFICIAL_LOGO_SVG },
    ],
    status: 'Diterima',
    adminNote: 'Persyaratan lengkap. Selamat bergabung di kelas Tahsin Al-Fatihah.',
    syncStatus: 'Tersinkron',
    scores: {
      makhraj: 85,
      tajwid: 84,
      kelancaran: 86,
      kehadiran: 100,
    },
    teacherNotes: 'Bacaan sudah baik, pertahankan ketepatan makhraj huruf ha dan ain.',
  },
];

function formatWaIntl(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  if (digits.startsWith('62')) return digits;
  return '62' + digits;
}

function computeWeightedScore(scores, criteriaList) {
  if (!scores || Object.keys(scores).length === 0) return 0;
  let total = 0;
  let totalWeight = 0;
  criteriaList.forEach((c) => {
    const val = Number(scores[c.id] ?? 0);
    const w = Number(c.weight ?? 0);
    total += val * w;
    totalWeight += w;
  });
  return totalWeight > 0 ? Math.round((total / totalWeight) * 10) / 10 : 0;
}

function buildDirectPdfBlob(lines, isLandscape = false, extraOps = []) {
  const pageW = isLandscape ? 842 : 595;
  const pageH = isLandscape ? 595 : 842;
  const escapePdfText = (str) =>
    String(str || '')
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');

  const ops = [];
  ops.push('0.992 0.988 0.976 rg');
  ops.push(`18 18 ${pageW - 36} ${pageH - 36} re f`);

  ops.push('0.012 0.180 0.290 RG 3.5 w');
  ops.push(`22 22 ${pageW - 44} ${pageH - 44} re S`);
  ops.push('0.776 0.624 0.353 RG 1.4 w');
  ops.push(`29 29 ${pageW - 58} ${pageH - 58} re S`);
  ops.push('0.016 0.365 0.408 RG 0.7 w');
  ops.push(`33 33 ${pageW - 66} ${pageH - 66} re S`);

  const corners = [
    [29, 29],
    [pageW - 29, 29],
    [29, pageH - 29],
    [pageW - 29, pageH - 29],
  ];
  ops.push('0.776 0.624 0.353 rg');
  corners.forEach(([cx, cy]) => {
    ops.push(`${cx} ${cy + 6} m ${cx + 6} ${cy} l ${cx} ${cy - 6} l ${cx - 6} ${cy} l h f`);
  });

  const headerH = 68;
  ops.push('0.012 0.180 0.290 rg');
  ops.push(`33 ${pageH - 33 - headerH} ${pageW - 66} ${headerH} re f`);
  ops.push('0.016 0.365 0.408 rg');
  ops.push(`33 ${pageH - 33 - headerH} ${Math.round((pageW - 66) * 0.38)} ${headerH} re f`);
  ops.push('0.776 0.624 0.353 rg');
  ops.push(`33 ${pageH - 36 - headerH} ${pageW - 66} 3 re f`);

  if (Array.isArray(extraOps) && extraOps.length > 0) {
    ops.push(...extraOps);
  }

  lines.forEach((item) => {
    const font = item.bold ? '/F2' : '/F1';
    const size = item.size || 11;
    const [r, g, b] = item.color || [0.125, 0.169, 0.196];
    ops.push(`BT ${font} ${size} Tf ${r} ${g} ${b} rg ${item.x} ${item.y} Td (${escapePdfText(item.text)}) Tj ET`);
  });

  const streamContent = ops.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj',
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj`,
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + '\n';
  }
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) {
    bytes[i] = pdf.charCodeAt(i) & 0xff;
  }
  return new Blob([bytes], { type: 'application/pdf' });
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export default function App() {
  const [activePortal, setActivePortal] = useState('pendaftaran');
  const [adminTab, setAdminTab] = useState('pendaftaran');
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [criteria, setCriteria] = useState(DEFAULT_CRITERIA);
  const [registrants, setRegistrants] = useState(INITIAL_REGISTRANTS);
  const [activityLogs, setActivityLogs] = useState([
    {
      id: 'log-1',
      time: '07/12/2026 10:00',
      text: 'Sistem pendaftaran Baitul Ulum Academy siap menerima pendaftar.',
    },
  ]);

  const [isSyncingDb, setIsSyncingDb] = useState(false);

  // Auth states for Teacher & Admin portals
  const [isTeacherAuthenticated, setIsTeacherAuthenticated] = useState(false);
  const [teacherPassInput, setTeacherPassInput] = useState('');
  const [teacherAuthError, setTeacherAuthError] = useState('');

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPassInput, setAdminPassInput] = useState('');
  const [adminAuthError, setAdminAuthError] = useState('');

  // Registration Form States
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [domicile, setDomicile] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [readingAbility, setReadingAbility] = useState('');
  const [willingFourMeetings, setWillingFourMeetings] = useState(false);
  const [followFile, setFollowFile] = useState(null);
  const [shareFiles, setShareFiles] = useState([]);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [showRecordingModal, setShowRecordingModal] = useState(false);

  // Admin Filter & Detail States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedDetailId, setSelectedDetailId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [adminNoteInput, setAdminNoteInput] = useState('');

  // Teacher Evaluation States
  const [evalStudentId, setEvalStudentId] = useState('');
  const [evalScores, setEvalScores] = useState({});
  const [evalNotes, setEvalNotes] = useState('');

  // Private Student Lookup States
  const [lookupRegNumber, setLookupRegNumber] = useState('BUA-2026-1001');
  const [lookupWhatsapp, setLookupWhatsapp] = useState('081234567890');
  const [verifiedStudentId, setVerifiedStudentId] = useState(null);
  const [lookupError, setLookupError] = useState('');
  const [manualDownloadLink, setManualDownloadLink] = useState(null);

  // Toast Notification
  const [toast, setToast] = useState(null);

  const notify = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4500);
  };

  const addLog = (text) => {
    const now = new Date().toLocaleString('id-ID');
    setActivityLogs((prev) => [{ id: `log-${Date.now()}`, time: now, text }, ...prev.slice(0, 49)]);
  };

  const getSupabaseCreds = (cfg = config) => {
    const url = (cfg.supabaseUrl || ENV_SUPABASE_URL || '').trim().replace(/\/$/, '');
    const key = (cfg.supabaseAnonKey || ENV_SUPABASE_ANON_KEY || '').trim();
    const enabled = Boolean((cfg.supabaseEnabled || (ENV_SUPABASE_URL && ENV_SUPABASE_ANON_KEY)) && url && key);
    return { enabled, url, key };
  };

  // Load state from localStorage + pull latest records & settings from Supabase
  const loadFromDatabase = async (cfgOverride) => {
    const creds = getSupabaseCreds(cfgOverride || config);
    if (!creds.enabled) return;
    setIsSyncingDb(true);
    try {
      const [regRes, cfgRes] = await Promise.all([
        fetch(`${creds.url}/rest/v1/registrations?select=*&order=created_at.desc`, {
          headers: {
            apikey: creds.key,
            Authorization: `Bearer ${creds.key}`,
          },
        }),
        fetch(`${creds.url}/rest/v1/app_config?id=eq.main&select=*`, {
          headers: {
            apikey: creds.key,
            Authorization: `Bearer ${creds.key}`,
          },
        }),
      ]);

      if (regRes.ok) {
        const rows = await regRes.json();
        if (Array.isArray(rows) && rows.length > 0) {
          const mapped = rows.map((row) => ({
            id: row.id || `reg-${row.registration_number}`,
            regNumber: row.registration_number,
            participantNumber: row.participant_number || '',
            registeredAt: row.registered_at || new Date().toISOString().slice(0, 10),
            fullName: row.full_name,
            email: row.email || '',
            gender: row.gender,
            age: row.age,
            domicile: row.domicile,
            whatsapp: row.whatsapp,
            readingAbility: row.reading_ability,
            willingFourMeetings: row.willing_four_meetings ?? true,
            followProof: row.follow_proof_url
              ? { name: row.follow_proof_path || 'bukti_follow.jpg', url: row.follow_proof_url }
              : row.follow_proof_path
              ? { name: row.follow_proof_path, url: OFFICIAL_LOGO_SVG }
              : null,
            shareProofs: Array.isArray(row.share_proof_paths)
              ? row.share_proof_paths.map((item, i) =>
                  typeof item === 'string'
                    ? { name: item, url: OFFICIAL_LOGO_SVG }
                    : { name: item?.name || `share_${i + 1}.jpg`, url: item?.url || OFFICIAL_LOGO_SVG }
                )
              : [],
            status: row.status || 'Pendaftaran baru',
            adminNote: row.admin_note || '',
            syncStatus: 'Tersinkron Cloud',
            scores: row.scores || {},
            teacherNotes: row.teacher_notes || '',
          }));
          setRegistrants(mapped);
        }
      }

      if (cfgRes.ok) {
        const cfgRows = await cfgRes.json();
        if (Array.isArray(cfgRows) && cfgRows[0]?.settings) {
          setConfig((prev) => ({
            ...prev,
            ...cfgRows[0].settings,
            supabaseEnabled: true,
            supabaseUrl: creds.url,
            supabaseAnonKey: creds.key,
          }));
        }
      }
    } catch (e) {
      // Retain local data if offline
    } finally {
      setIsSyncingDb(false);
    }
  };

  useEffect(() => {
    let loadedCfg = DEFAULT_CONFIG;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.config) {
          loadedCfg = {
            ...DEFAULT_CONFIG,
            ...parsed.config,
            supabaseUrl: parsed.config.supabaseUrl || ENV_SUPABASE_URL,
            supabaseAnonKey: parsed.config.supabaseAnonKey || ENV_SUPABASE_ANON_KEY,
            supabaseEnabled:
              parsed.config.supabaseEnabled || Boolean(ENV_SUPABASE_URL && ENV_SUPABASE_ANON_KEY),
          };
          setConfig(loadedCfg);
        }
        if (parsed.criteria) setCriteria(parsed.criteria);
        if (parsed.registrants) setRegistrants(parsed.registrants);
        if (parsed.activityLogs) setActivityLogs(parsed.activityLogs);
      }
    } catch (e) {
      // Ignore parse error
    }
    loadFromDatabase(loadedCfg);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ config, criteria, registrants, activityLogs })
      );
    } catch (e) {
      // Ignore quota exceeded
    }
  }, [config, criteria, registrants, activityLogs]);

  const acceptedRegistrants = useMemo(
    () => registrants.filter((r) => r.status === 'Diterima'),
    [registrants]
  );

  const stats = useMemo(() => {
    return {
      total: registrants.length,
      baru: registrants.filter((r) => r.status === 'Pendaftaran baru').length,
      menunggu: registrants.filter((r) => r.status === 'Menunggu verifikasi').length,
      diterima: acceptedRegistrants.length,
      perbaikan: registrants.filter((r) => r.status === 'Perlu perbaikan').length,
      ditolak: registrants.filter((r) => r.status === 'Ditolak').length,
    };
  }, [registrants, acceptedRegistrants]);

  const filteredRegistrants = useMemo(() => {
    return registrants.filter((r) => {
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        r.fullName.toLowerCase().includes(q) ||
        r.whatsapp.toLowerCase().includes(q) ||
        r.regNumber.toLowerCase().includes(q) ||
        r.domicile.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'Semua' || r.status === statusFilter;
      const matchDate = !dateFilter || r.registeredAt === dateFilter;
      return matchQuery && matchStatus && matchDate;
    });
  }, [registrants, searchQuery, statusFilter, dateFilter]);

  const verifiedStudent = useMemo(
    () => registrants.find((r) => r.id === verifiedStudentId) || null,
    [registrants, verifiedStudentId]
  );

  const selectedDetail = useMemo(
    () => registrants.find((r) => r.id === selectedDetailId) || null,
    [registrants, selectedDetailId]
  );

  useEffect(() => {
    if (registrants.length > 0 && !evalStudentId) {
      const first = registrants[0];
      setEvalStudentId(first.id);
      setEvalScores(first.scores || {});
      setEvalNotes(first.teacherNotes || '');
    }
  }, [registrants, evalStudentId]);

  const validateImageFile = (file) => {
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      notify('error', 'Format file harus JPG, JPEG, PNG, atau WEBP.');
      return false;
    }
    const maxBytes = Number(config.maxFileSizeMb || 5) * 1024 * 1024;
    if (file.size > maxBytes) {
      notify('error', `Ukuran gambar maksimal ${config.maxFileSizeMb} MB.`);
      return false;
    }
    return true;
  };

  const fileToDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleFollowUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !validateImageFile(file)) return;
    const url = await fileToDataUrl(file);
    setFollowFile({ name: file.name, url });
  };

  const handleShareUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const validItems = [];
    for (const f of files) {
      if (validateImageFile(f)) {
        const url = await fileToDataUrl(f);
        validItems.push({ name: f.name, url });
      }
    }
    if (validItems.length) {
      setShareFiles((prev) => {
        const combined = [...prev, ...validItems];
        const maxAllowed = Number(config.maxShareCount || 5);
        if (combined.length > maxAllowed) {
          notify('error', `Maksimal unggah ${maxAllowed} gambar bukti share poster.`);
          return combined.slice(0, maxAllowed);
        }
        return combined;
      });
    }
  };

  const syncRegistrantToSupabase = async (item) => {
    const creds = getSupabaseCreds();
    if (!creds.enabled) return false;
    try {
      const res = await fetch(
        `${creds.url}/rest/v1/registrations?on_conflict=registration_number`,
        {
          method: 'POST',
          headers: {
            apikey: creds.key,
            Authorization: `Bearer ${creds.key}`,
            'Content-Type': 'application/json',
            Prefer: 'resolution=merge-duplicates,return=minimal',
          },
          body: JSON.stringify({
            registration_number: item.regNumber,
            participant_number: item.participantNumber || null,
            registered_at: item.registeredAt,
            full_name: item.fullName,
            email: item.email || '',
            gender: item.gender,
            age: Number(item.age),
            domicile: item.domicile,
            whatsapp: item.whatsapp,
            reading_ability: item.readingAbility,
            willing_four_meetings: Boolean(item.willingFourMeetings),
            follow_proof_path: item.followProof?.name || '',
            share_proof_paths: (item.shareProofs || []).map((s) => s.name),
            status: item.status,
            admin_note: item.adminNote || '',
            scores: item.scores || {},
            teacher_notes: item.teacherNotes || '',
          }),
        }
      );
      return res.ok;
    } catch (err) {
      return false;
    }
  };

  const deleteRegistrantFromSupabase = async (regNumber) => {
    const creds = getSupabaseCreds();
    if (!creds.enabled || !regNumber) return;
    try {
      await fetch(
        `${creds.url}/rest/v1/registrations?registration_number=eq.${encodeURIComponent(regNumber)}`,
        {
          method: 'DELETE',
          headers: {
            apikey: creds.key,
            Authorization: `Bearer ${creds.key}`,
          },
        }
      );
    } catch (err) {
      // Ignore if offline
    }
  };

  const syncConfigToSupabase = async (nextConfig) => {
    const creds = getSupabaseCreds(nextConfig);
    if (!creds.enabled) return false;
    try {
      const { supabaseAnonKey, ...safeSettings } = nextConfig;
      const res = await fetch(`${creds.url}/rest/v1/app_config?on_conflict=id`, {
        method: 'POST',
        headers: {
          apikey: creds.key,
          Authorization: `Bearer ${creds.key}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=minimal',
        },
        body: JSON.stringify({
          id: 'main',
          settings: safeSettings,
          updated_at: new Date().toISOString(),
        }),
      });
      return res.ok;
    } catch (err) {
      return false;
    }
  };

  const syncRegistrantToSheets = async (item) => {
    if (!config.googleSheetsEnabled || !config.googleSheetsWebAppUrl) return;
    try {
      await fetch(config.googleSheetsWebAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          row: {
            'Nomor Pendaftaran': item.regNumber,
            'Tanggal Pendaftaran': item.registeredAt,
            'Nama Lengkap': item.fullName,
            'Jenis Kelamin': item.gender,
            Usia: item.age,
            Domisili: item.domicile,
            'Nomor WhatsApp': item.whatsapp,
            "Kemampuan Membaca Al-Qur'an": item.readingAbility,
            'Link Bukti Follow Instagram': item.followProof?.name || '-',
            'Link Bukti Share Grup WhatsApp 1': item.shareProofs?.[0]?.name || '-',
            'Link Bukti Share Grup WhatsApp 2': item.shareProofs?.[1]?.name || '-',
            'Link Bukti Share Grup WhatsApp 3': item.shareProofs?.[2]?.name || '-',
            'Status Verifikasi': item.status,
            'Catatan Admin': item.adminNote || '',
          },
        }),
      });
    } catch (err) {
      // Retain local record
    }
  };

  const handleSubmitRegistration = async (e) => {
    e.preventDefault();
    if (!config.isRegistrationOpen) {
      notify('error', 'Maaf, pendaftaran program sedang ditutup oleh admin.');
      return;
    }
    if (!fullName.trim() || !email.trim() || !gender || !age || !domicile.trim() || !whatsapp.trim() || !readingAbility) {
      notify('error', 'Harap lengkapi seluruh kolom biodata yang wajib diisi.');
      return;
    }
    if (!willingFourMeetings) {
      notify('error', 'Harap centang pernyataan kesediaan mengikuti 4 kali pertemuan.');
      return;
    }
    if (!/^\d+$/.test(String(age).trim())) {
      notify('error', 'Usia hanya boleh diisi dengan angka.');
      return;
    }
    if (!followFile) {
      notify('error', 'Harap unggah screenshot bukti follow akun Instagram Baitul Ulum Academy.');
      return;
    }
    const minShare = Number(config.requiredShareCount || 1);
    if (shareFiles.length < minShare) {
      notify('error', `Harap unggah minimal ${minShare} screenshot bukti share poster.`);
      return;
    }

    const regNumber = `BUA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const today = new Date().toISOString().slice(0, 10);

    const newRecord = {
      id: `reg-${Date.now()}`,
      regNumber,
      participantNumber: '',
      registeredAt: today,
      fullName: fullName.trim(),
      email: email.trim(),
      gender,
      age: Number(age),
      domicile: domicile.trim(),
      whatsapp: whatsapp.trim(),
      readingAbility,
      willingFourMeetings: true,
      followProof: followFile,
      shareProofs: shareFiles,
      status: 'Pendaftaran baru',
      adminNote: '',
      syncStatus: 'Tersimpan',
      scores: {},
      teacherNotes: '',
    };

    setRegistrants((prev) => [newRecord, ...prev]);
    setSubmittedRecord(newRecord);
    setShowRecordingModal(true);
    addLog(`Pendaftaran baru diterima: ${regNumber} (${newRecord.fullName}).`);
    notify(
      'success',
      'Pendaftaran berhasil! Silahkan chat admin untuk mengirim rekaman bacaan surat Al-Fatihah.'
    );

    await Promise.all([
      syncRegistrantToSupabase(newRecord),
      syncRegistrantToSheets(newRecord),
    ]);

    setFullName('');
    setEmail('');
    setGender('');
    setAge('');
    setDomicile('');
    setWhatsapp('');
    setReadingAbility('');
    setWillingFourMeetings(false);
    setFollowFile(null);
    setShareFiles([]);
  };

  const updateRegistrantStatus = async (id, nextStatus, noteText = '') => {
    const current = registrants.find((r) => r.id === id);
    if (!current) return;

    if (nextStatus === 'Diterima' && current.status !== 'Diterima') {
      const currentAcceptedCount = registrants.filter((r) => r.status === 'Diterima').length;
      if (currentAcceptedCount >= Number(config.quota || 20)) {
        notify(
          'error',
          `Kuota diterima sudah penuh (${currentAcceptedCount}/${config.quota} peserta). Naikkan kuota terlebih dahulu jika ingin menerima lagi.`
        );
        return;
      }
    }

    let updatedItem = null;
    setRegistrants((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const pNum =
          nextStatus === 'Diterima'
            ? item.participantNumber || `TAF-${new Date().getFullYear()}-${String(prev.length).padStart(3, '0')}`
            : item.participantNumber;
        updatedItem = {
          ...item,
          status: nextStatus,
          participantNumber: pNum,
          adminNote: noteText !== '' ? noteText : item.adminNote,
        };
        return updatedItem;
      })
    );

    if (updatedItem) {
      addLog(`Status ${updatedItem.regNumber} (${updatedItem.fullName}) diubah menjadi: ${nextStatus}.`);
      const dbOk = await syncRegistrantToSupabase(updatedItem);
      await syncRegistrantToSheets(updatedItem);
      notify(
        'success',
        `Status ${updatedItem.fullName}: ${nextStatus}${dbOk ? ' (Tersimpan ke Database Cloud)' : ''}`
      );
    }
  };

  const handleSaveEvaluation = async (e) => {
    e.preventDefault();
    if (!evalStudentId) return;
    let updatedItem = null;
    setRegistrants((prev) =>
      prev.map((item) => {
        if (item.id !== evalStudentId) return item;
        updatedItem = {
          ...item,
          scores: { ...evalScores },
          teacherNotes: evalNotes.trim(),
        };
        return updatedItem;
      })
    );
    if (updatedItem) {
      addLog(`Nilai evaluasi akhir disimpan untuk ${updatedItem.fullName} (${updatedItem.regNumber}).`);
      await syncRegistrantToSupabase(updatedItem);
      notify('success', `Nilai evaluasi ${updatedItem.fullName} berhasil disimpan.`);
    }
  };

  const handleDeleteRegistrant = async (id) => {
    const target = registrants.find((r) => r.id === id);
    if (!target) return;
    setRegistrants((prev) => prev.filter((r) => r.id !== id));
    if (selectedDetailId === id) setSelectedDetailId(null);
    if (verifiedStudentId === id) setVerifiedStudentId(null);
    if (deleteConfirmId === id) setDeleteConfirmId(null);
    addLog(`Peserta ${target.regNumber} (${target.fullName}) dihapus oleh admin.`);
    await deleteRegistrantFromSupabase(target.regNumber);
    notify('success', `Data peserta ${target.fullName} berhasil dihapus.`);
  };

  const handleDownloadStudentPdf = async (student, type = 'kartu') => {
    if (!student) return;
    try {
      const finalScore = computeWeightedScore(student.scores, criteria);
      const hasScores = Object.keys(student.scores || {}).length > 0;
      const isGraduated =
        hasScores && finalScore >= Number(config.passingScore || 75);

      let pdfBlob;
      let fileName;

      if (type === 'sertifikat' && hasScores) {
        const extraOps = [
          '0.965 0.976 0.978 rg 52 385 738 66 re f',
          '0.776 0.624 0.353 RG 1 w 52 385 738 66 re S',
          '0.016 0.365 0.408 rg 52 345 738 24 re f',
          '0.012 0.180 0.290 rg 52 195 738 36 re f',
          '0.776 0.624 0.353 RG 1.2 w 52 195 738 36 re S',
        ];

        const lines = [
          { x: 54, y: 526, size: 15, bold: true, color: [1, 1, 1], text: config.institutionName.toUpperCase() },
          { x: 54, y: 508, size: 9.5, bold: false, color: [0.95, 0.88, 0.72], text: "LEMBAGA PENDIDIKAN AL-QUR'AN & BAHASA ARAB" },
          { x: 54, y: 466, size: 20, bold: true, color: [0.012, 0.180, 0.290], text: isGraduated ? 'LAPORAN HASIL EVALUASI & SERTIFIKAT KELULUSAN' : 'LAPORAN HASIL STUDI & EVALUASI AKHIR' },
          { x: 66, y: 432, size: 10, bold: false, color: [0.35, 0.4, 0.45], text: 'Laporan resmi capaian pembelajaran diberikan kepada:' },
          { x: 66, y: 412, size: 16, bold: true, color: [0.016, 0.365, 0.408], text: student.fullName.toUpperCase() },
          { x: 66, y: 394, size: 9.5, bold: false, color: [0.2, 0.25, 0.3], text: `No. Pendaftaran: ${student.regNumber}   |   No. Peserta: ${student.participantNumber || '-'}   |   Domisili: ${student.domicile}` },
          { x: 64, y: 353, size: 10.5, bold: true, color: [1, 1, 1], text: 'ASPEK PENILAIAN EVALUASI' },
          { x: 470, y: 353, size: 10.5, bold: true, color: [1, 1, 1], text: 'BOBOT' },
          { x: 590, y: 353, size: 10.5, bold: true, color: [1, 1, 1], text: 'NILAI' },
          { x: 685, y: 353, size: 10.5, bold: true, color: [1, 1, 1], text: 'PREDIKAT' },
        ];

        let cursorY = 324;
        criteria.forEach((c, idx) => {
          const val = Number(student.scores?.[c.id] ?? 0);
          const predikat = val >= 85 ? 'Mumtaz' : val >= 75 ? 'Jayyid Jiddan' : val >= 60 ? 'Jayyid' : 'Perlu Latihan';
          if (idx % 2 === 0) {
            extraOps.push(`0.96 0.97 0.98 rg 52 ${cursorY - 6} 738 22 re f`);
          }
          lines.push(
            { x: 64, y: cursorY, size: 10.5, bold: true, text: `${idx + 1}. ${c.label}` },
            { x: 476, y: cursorY, size: 10.5, bold: false, text: `${c.weight}%` },
            { x: 594, y: cursorY, size: 10.5, bold: true, color: [0.016, 0.365, 0.408], text: `${student.scores?.[c.id] ?? '-'}` },
            { x: 685, y: cursorY, size: 10, bold: false, text: predikat }
          );
          cursorY -= 26;
        });

        lines.push({
          x: 66,
          y: 208,
          size: 12.5,
          bold: true,
          color: [0.95, 0.88, 0.72],
          text: `NILAI AKHIR TERBOBOT: ${finalScore} / 100     |     STATUS: ${isGraduated ? 'LULUS (MUMTAZ / JAYYID)' : 'SELESAI EVALUASI'}`,
        });

        if (student.teacherNotes) {
          lines.push({
            x: 54,
            y: 162,
            size: 10,
            bold: false,
            color: [0.15, 0.2, 0.25],
            text: `Catatan Koreksi Pengajar: "${student.teacherNotes.slice(0, 105)}"`,
          });
        }

        lines.push(
          { x: 54, y: 94, size: 9.5, bold: false, color: [0.35, 0.4, 0.45], text: `Program: ${config.programName}` },
          { x: 54, y: 76, size: 9.5, bold: true, color: [0.012, 0.180, 0.290], text: `Diterbitkan resmi oleh ${config.institutionName} - ${new Date().toLocaleDateString('id-ID')}` }
        );

        pdfBlob = buildDirectPdfBlob(lines, true, extraOps);
        fileName = `Laporan_Evaluasi_${student.regNumber}.pdf`;
      } else {
        const cardExtraOps = [
          '0.965 0.976 0.978 rg 48 455 499 215 re f',
          '0.776 0.624 0.353 RG 1.2 w 48 455 499 215 re S',
        ];

        const cardLines = [
          { x: 50, y: 774, size: 15, bold: true, color: [1, 1, 1], text: config.institutionName.toUpperCase() },
          { x: 50, y: 756, size: 9.5, bold: false, color: [0.95, 0.88, 0.72], text: 'KARTU TANDA PESERTA RESMI' },
          { x: 50, y: 702, size: 13.5, bold: true, color: [0.012, 0.180, 0.290], text: config.programName },
          { x: 64, y: 642, size: 11, bold: true, color: [0.016, 0.365, 0.408], text: `Status Kepesertaan   : ${student.status.toUpperCase()}` },
          { x: 64, y: 616, size: 11, bold: false, text: `Nomor Pendaftaran    : ${student.regNumber}` },
          { x: 64, y: 590, size: 11, bold: true, color: [0.012, 0.180, 0.290], text: `Nomor Induk Peserta  : ${student.participantNumber || '-'}` },
          { x: 64, y: 564, size: 12, bold: true, color: [0.012, 0.180, 0.290], text: `Nama Lengkap         : ${student.fullName}` },
          { x: 64, y: 538, size: 11, bold: false, text: `Jenis Kelamin / Usia : ${student.gender} (${student.age} Tahun)` },
          { x: 64, y: 512, size: 11, bold: false, text: `Domisili             : ${student.domicile}` },
          { x: 64, y: 486, size: 11, bold: false, text: `Nomor WhatsApp       : ${student.whatsapp}` },
          {
            x: 50,
            y: 422,
            size: 9.5,
            bold: false,
            color: [0.35, 0.4, 0.45],
            text: `Kartu ini berlaku sebagai identitas resmi peserta ${config.institutionName}.`,
          },
        ];

        pdfBlob = buildDirectPdfBlob(cardLines, false, cardExtraOps);
        fileName = `Kartu_Peserta_${student.regNumber}.pdf`;
      }

      const dataUrl = await blobToDataUrl(pdfBlob);
      const blobUrl = URL.createObjectURL(pdfBlob);
      setManualDownloadLink({ url: dataUrl, blobUrl, fileName });

      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = dataUrl;
      a.setAttribute('download', fileName);
      document.body.appendChild(a);
      a.click();

      setTimeout(() => {
        if (a.parentNode) document.body.removeChild(a);
      }, 2000);

      notify('success', `Berkas ${fileName} berhasil dibuat dan diunduh.`);
    } catch (err) {
      notify('error', 'Gagal membuat dokumen PDF. Silakan coba lagi.');
    }
  };

  const handleStudentLookup = (e) => {
    e.preventDefault();
    const regQ = lookupRegNumber.trim().toUpperCase();
    const waDigits = lookupWhatsapp.replace(/\D/g, '');
    const found = registrants.find(
      (r) =>
        r.regNumber.toUpperCase() === regQ &&
        r.whatsapp.replace(/\D/g, '') === waDigits
    );
    if (!found) {
      setVerifiedStudentId(null);
      setLookupError('Data tidak ditemukan. Periksa kembali Nomor Pendaftaran dan Nomor WhatsApp Anda.');
      return;
    }
    setLookupError('');
    setVerifiedStudentId(found.id);
  };

  const handleExportCsv = () => {
    const headers = [
      'Nomor Pendaftaran',
      'Tanggal Pendaftaran',
      'Nama Lengkap',
      'Jenis Kelamin',
      'Usia',
      'Domisili',
      'Nomor WhatsApp',
      "Kemampuan Membaca Al-Qur'an",
      'Status Verifikasi',
      'Nomor Peserta',
      'Catatan Admin',
    ];
    const rows = filteredRegistrants.map((r) => [
      r.regNumber,
      r.registeredAt,
      `"${r.fullName.replace(/"/g, '""')}"`,
      r.gender,
      r.age,
      `"${r.domicile.replace(/"/g, '""')}"`,
      `"${r.whatsapp}"`,
      `"${r.readingAbility.replace(/"/g, '""')}"`,
      r.status,
      r.participantNumber || '-',
      `"${(r.adminNote || '').replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Baitul_Ulum_Pendaftaran_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify('success', 'Data pendaftar berhasil diunduh (CSV / Excel).');
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !validateImageFile(file)) return;
    const url = await fileToDataUrl(file);
    setConfig((prev) => ({ ...prev, logoUrl: url }));
    notify('success', 'Logo lembaga berhasil diperbarui.');
  };

  const handleManualFullSync = async () => {
    const creds = getSupabaseCreds();
    if (!creds.enabled) {
      notify('error', 'Isi Supabase Project URL dan Anon Public Key terlebih dahulu.');
      return;
    }
    setIsSyncingDb(true);
    let okCount = 0;
    for (const item of registrants) {
      const ok = await syncRegistrantToSupabase(item);
      if (ok) okCount += 1;
    }
    const cfgOk = await syncConfigToSupabase(config);
    setIsSyncingDb(false);
    if (okCount > 0 || cfgOk) {
      notify('success', `Sinkronisasi berhasil: ${okCount} data peserta & pengaturan tersimpan ke Supabase.`);
    } else {
      notify('error', 'Gagal terhubung ke Supabase. Periksa URL, Anon Key, atau tabel SQL.');
    }
  };

  const adminWaIntl = formatWaIntl(config.adminWhatsapp);
  const isCloudConnected = getSupabaseCreds().enabled;

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#202B32] flex flex-col">
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 max-w-md rounded-2xl px-4 py-3 text-xs font-semibold text-white shadow-xl border ${
            toast.type === 'success'
              ? 'bg-[#045D68] border-[#C69F5A]'
              : 'bg-red-700 border-red-300'
          }`}
        >
          {toast.message}
        </div>
      )}

      {showRecordingModal && submittedRecord && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border-2 border-[#045D68] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900">
                <CheckCircle2 className="w-4 h-4 text-[#045D68]" />
                Pendaftaran Berhasil
              </span>
              <button
                type="button"
                onClick={() => setShowRecordingModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-lg font-extrabold text-[#032E4A]">
              Alhamdulillah, Pendaftaran Terkirim!
            </h3>
            <div className="p-3.5 rounded-2xl bg-[#F7F7F7] border border-[#C69F5A]/50 text-xs space-y-1">
              <div>
                Nomor Pendaftaran: <strong className="text-[#045D68]">{submittedRecord.regNumber}</strong>
              </div>
              <div>
                Nama Peserta: <strong>{submittedRecord.fullName}</strong>
              </div>
            </div>
            <p className="text-sm font-semibold text-[#032E4A] bg-amber-50 border border-amber-300 rounded-xl p-3.5 leading-relaxed">
              Silahkan chat admin untuk mengirim rekaman bacaan surat Al-Fatihah ke nomor{' '}
              <span className="underline font-bold">{config.adminWhatsapp}</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <a
                href={`https://wa.me/${adminWaIntl}?text=${encodeURIComponent(
                  `Assalamu'alaikum Admin ${config.institutionName},\nSaya telah mendaftar program ${config.programName}.\nNomor Pendaftaran: ${submittedRecord.regNumber}\nNama: ${submittedRecord.fullName}\n\nBerikut saya kirimkan rekaman bacaan Surah Al-Fatihah saya:`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#045D68] hover:bg-[#034a53]"
              >
                <MessageCircle className="w-4 h-4" />
                Chat Admin ({config.adminWhatsapp})
              </a>
              <button
                type="button"
                onClick={() => setShowRecordingModal(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="bg-white rounded-2xl p-4 max-w-2xl w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#032E4A]">{lightboxImage.title}</span>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="p-1 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={lightboxImage.url}
              alt={lightboxImage.title}
              className="max-h-[70vh] w-auto mx-auto rounded-xl border"
            />
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white border-b-2 border-[#045D68] shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 p-1.5 rounded-2xl border border-[#032E4A]/20 bg-gradient-to-r from-[#032E4A]/[0.03] via-white to-[#045D68]/[0.04]">
            <img
              src={config.logoUrl}
              alt={config.institutionName}
              className="h-12 w-auto object-contain"
            />
          </div>

          <nav className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'pendaftaran', label: 'Pendaftaran', icon: FileText },
              { id: 'peserta', label: 'Cek Status & Nilai', icon: UserCheck },
              { id: 'guru', label: 'Dashboard Guru', icon: GraduationCap },
              { id: 'admin', label: 'Dashboard Admin', icon: ShieldCheck },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activePortal === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivePortal(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    active
                      ? 'bg-[#045D68] text-white shadow-sm ring-2 ring-[#C69F5A]/60'
                      : 'bg-white text-[#032E4A] border border-slate-200 hover:border-[#045D68]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {activePortal === 'pendaftaran' && (
        <main className="max-w-4xl mx-auto w-full px-4 py-8 space-y-6 flex-1">
          <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border-2 border-[#032E4A]/15 relative overflow-hidden">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#032E4A] via-[#045D68] to-[#C69F5A] absolute top-0 left-0" />
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#045D68] text-white">
                  100% GRATIS
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#C69F5A]/20 text-[#032E4A] border border-[#C69F5A]">
                  Kuota Diterima: {config.quota} Peserta
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    config.isRegistrationOpen
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {config.isRegistrationOpen ? 'Pendaftaran Dibuka' : 'Pendaftaran Ditutup'}
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-extrabold text-[#032E4A] leading-tight">
                {config.programName}
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">{config.programDescription}</p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(config.registrationUrl);
                    notify('success', 'Link pendaftaran berhasil disalin.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#032E4A]/20 text-[#032E4A] hover:bg-slate-50"
                >
                  <Copy className="w-3.5 h-3.5 text-[#045D68]" />
                  Salin Link Pendaftaran
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Assalamu'alaikum, mari bergabung di ${config.programName} - ${config.institutionName}. Daftar gratis di: ${config.registrationUrl}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#045D68]/30 text-[#045D68] hover:bg-[#045D68]/5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Bagikan ke WhatsApp
                </a>
              </div>
            </div>
          </section>

          {submittedRecord && (
            <div className="bg-white rounded-2xl p-5 border-2 border-[#C69F5A] shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-extrabold uppercase text-[#045D68]">
                  Alhamdulillah, Pendaftaran Berhasil Dikirim • {submittedRecord.regNumber}
                </div>
                <p className="text-xs text-[#202B32] font-medium">
                  Silahkan chat admin untuk mengirim rekaman bacaan surat Al-Fatihah ke{' '}
                  <strong>{config.adminWhatsapp}</strong>.
                </p>
              </div>
              <a
                href={`https://wa.me/${adminWaIntl}?text=${encodeURIComponent(
                  `Assalamu'alaikum Admin ${config.institutionName}, saya ${submittedRecord.fullName} (No. Pendaftaran: ${submittedRecord.regNumber}) ingin mengirim rekaman bacaan Surah Al-Fatihah.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#045D68]"
              >
                <MessageCircle className="w-4 h-4" />
                Chat Admin Sekarang
              </a>
            </div>
          )}

          <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-[#032E4A]">
                Formulir Pendaftaran Peserta
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Seluruh persyaratan di bawah ini wajib diisi dengan lengkap.
              </p>
            </div>

            <form onSubmit={handleSubmitRegistration} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#032E4A] mb-1.5">
                    1. Nama Lengkap Peserta <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Contoh: Ahmad Fauzan"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#045D68] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#032E4A] mb-1.5">
                    2. Alamat Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Contoh: peserta@email.com"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#045D68] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#032E4A] mb-1.5">
                    3. Jenis Kelamin <span className="text-red-600">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Laki-laki', 'Perempuan'].map((opt) => (
                      <label
                        key={opt}
                        className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                          gender === opt
                            ? 'border-[#045D68] bg-[#045D68]/10 text-[#032E4A]'
                            : 'border-slate-300 text-slate-700'
                        }`}
                      >
                        <input
                          type="radio"
                          name="gender"
                          value={opt}
                          checked={gender === opt}
                          onChange={(e) => setGender(e.target.value)}
                          required
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#032E4A] mb-1.5">
                    4. Usia (Tahun) <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value.replace(/\D/g, ''))}
                    placeholder="Contoh: 25"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#045D68] focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-[#032E4A] mb-1.5">
                    5. Domisili (Kota/Kabupaten) <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={domicile}
                    onChange={(e) => setDomicile(e.target.value)}
                    placeholder="Contoh: Medan / Jakarta Selatan"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#045D68] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#032E4A] mb-1">
                  6. Nomor WhatsApp Aktif <span className="text-red-600">*</span>
                </label>
                <p className="text-[11px] text-slate-500 mb-1.5">
                  Pastikan nomor WhatsApp yang Anda masukkan aktif dan dapat dihubungi untuk keperluan konfirmasi serta dimasukkan ke grup kelas.
                </p>
                <input
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="Contoh: 081234567890"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#045D68] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#032E4A] mb-1.5">
                  7. Kemampuan Membaca Al-Qur&apos;an Saat Ini <span className="text-red-600">*</span>
                </label>
                <div className="space-y-2">
                  {[
                    'Masih terbata-bata / baru belajar huruf.',
                    'Sudah lancar membaca, tetapi belum paham hukum tajwid.',
                    'Sudah cukup lancar, ingin menyempurnakan bacaan Al-Fatihah.',
                  ].map((opt) => (
                    <label
                      key={opt}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-medium cursor-pointer ${
                        readingAbility === opt
                          ? 'border-[#045D68] bg-[#045D68]/10 text-[#032E4A] font-semibold'
                          : 'border-slate-300 text-slate-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="readingAbility"
                        value={opt}
                        checked={readingAbility === opt}
                        onChange={(e) => setReadingAbility(e.target.value)}
                        required
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F7F7F7] border border-slate-200 space-y-2.5">
                <label className="block text-xs font-bold text-[#032E4A]">
                  8. Upload Bukti Follow Akun Instagram {config.instagramHandle}{' '}
                  <span className="text-red-600">*</span>
                </label>
                <p className="text-[11px] text-slate-600">
                  Unggah screenshot bukti bahwa Anda telah mengikuti akun Instagram resmi Baitul Ulum Academy (JPG, JPEG, PNG, WEBP • Maks. {config.maxFileSizeMb} MB).
                </p>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  onChange={handleFollowUpload}
                  className="block w-full text-xs text-slate-600"
                />
                {followFile && (
                  <div className="flex items-center gap-3 pt-1">
                    <img
                      src={followFile.url}
                      alt="Preview Follow"
                      className="h-20 w-20 object-cover rounded-xl border bg-white"
                    />
                    <div className="text-xs space-y-1">
                      <div className="font-semibold text-[#032E4A]">{followFile.name}</div>
                      <button
                        type="button"
                        onClick={() => setFollowFile(null)}
                        className="text-red-600 underline text-[11px]"
                      >
                        Hapus / Ganti Gambar
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-[#F7F7F7] border border-slate-200 space-y-2.5">
                <label className="block text-xs font-bold text-[#032E4A]">
                  9. Upload Bukti Share Poster Informasi ke 3 Grup atau Teman{' '}
                  <span className="text-red-600">*</span>
                </label>
                <p className="text-[11px] text-slate-600">
                  Unggah screenshot bukti telah membagikan poster informasi program ke 3 grup WhatsApp atau teman (JPG, JPEG, PNG, WEBP • Maks. {config.maxFileSizeMb} MB per gambar).
                </p>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  multiple
                  onChange={handleShareUpload}
                  className="block w-full text-xs text-slate-600"
                />
                {shareFiles.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                    {shareFiles.map((item, idx) => (
                      <div key={idx} className="p-2 rounded-xl bg-white border space-y-1.5">
                        <img
                          src={item.url}
                          alt={`Bukti Share ${idx + 1}`}
                          className="h-20 w-full object-cover rounded-lg border"
                        />
                        <div className="flex items-center justify-between gap-1 text-[11px]">
                          <span className="truncate font-medium text-[#032E4A]">{item.name}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setShareFiles((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="text-red-600 underline shrink-0"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-[#FFFDF9] border-2 border-[#C69F5A]/70">
                <label className="flex items-start gap-3 text-xs font-bold text-[#032E4A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={willingFourMeetings}
                    onChange={(e) => setWillingFourMeetings(e.target.checked)}
                    required
                    className="mt-0.5 h-4 w-4 rounded border-[#045D68] text-[#045D68]"
                  />
                  <span>
                    Bersedia mengikuti 4 kali pertemuan pembelajaran secara penuh sesuai jadwal yang ditentukan oleh {config.institutionName}. <span className="text-red-600">*</span>
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl text-sm font-extrabold text-white bg-[#045D68] hover:bg-[#034a53] shadow-md transition"
              >
                DAFTAR SEKARANG – GRATIS
              </button>
            </form>
          </section>
        </main>
      )}

      {activePortal === 'peserta' && (
        <main className="max-w-3xl mx-auto w-full px-4 py-8 space-y-6 flex-1">
          <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 space-y-5">
            <div>
              <h2 className="text-xl font-extrabold text-[#032E4A]">
                Cek Status Seleksi, Kartu Peserta & Nilai Akhir
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Masukkan Nomor Pendaftaran dan Nomor WhatsApp Anda untuk melihat data pribadi Anda secara aman.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#FFFDF9] border border-[#C69F5A]/60 text-xs">
              <span className="text-[#032E4A]">
                Ingin melihat pratinjau desain <strong>Kartu Peserta</strong> &amp; <strong>Transkrip Evaluasi</strong>?
              </span>
              <button
                type="button"
                onClick={() => {
                  const sample = registrants.find((r) => r.id === 'reg-1') || registrants[0];
                  if (sample) {
                    setLookupRegNumber(sample.regNumber);
                    setLookupWhatsapp(sample.whatsapp);
                    setLookupError('');
                    setVerifiedStudentId(sample.id);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold bg-[#032E4A] text-white hover:bg-[#045D68] transition"
              >
                <Eye className="w-3.5 h-3.5 text-[#C69F5A]" />
                Lihat Contoh Kartu &amp; Evaluasi
              </button>
            </div>

            <form onSubmit={handleStudentLookup} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={lookupRegNumber}
                onChange={(e) => setLookupRegNumber(e.target.value)}
                placeholder="No. Pendaftaran (BUA-2026-...)"
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs focus:border-[#045D68] focus:outline-none"
              />
              <input
                type="tel"
                required
                value={lookupWhatsapp}
                onChange={(e) => setLookupWhatsapp(e.target.value)}
                placeholder="Nomor WhatsApp Terdaftar"
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs focus:border-[#045D68] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl px-4 py-2.5 text-xs font-bold text-white bg-[#045D68] hover:bg-[#034a53]"
              >
                Cek Data Saya
              </button>
            </form>

            {lookupError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                {lookupError}
              </div>
            )}

            {verifiedStudent && (
              <div className="space-y-8 pt-2">
                {manualDownloadLink && (
                  <div className="p-3.5 rounded-2xl bg-emerald-50 border border-[#045D68] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#032E4A]">
                      Berkas siap! Klik tombol berikut untuk menyimpan atau membuka PDF:
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={manualDownloadLink.url}
                        download={manualDownloadLink.fileName}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-white bg-[#045D68]"
                      >
                        <Download className="w-3.5 h-3.5 text-[#C69F5A]" />
                        Unduh {manualDownloadLink.fileName}
                      </a>
                      <a
                        href={manualDownloadLink.blobUrl || manualDownloadLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold border border-[#032E4A] text-[#032E4A] bg-white"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Buka PDF
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-500">
                    Dokumen Resmi Peserta Terverifikasi
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setVerifiedStudentId(null);
                      setManualDownloadLink(null);
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 text-slate-600 hover:bg-slate-50"
                  >
                    Tutup Data
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-[#032E4A] uppercase tracking-wider">
                      1. Kartu Tanda Peserta Resmi
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleDownloadStudentPdf(verifiedStudent, 'kartu')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#032E4A] to-[#045D68] shadow-sm hover:opacity-95"
                    >
                      <Download className="w-3.5 h-3.5 text-[#C69F5A]" />
                      Unduh Kartu Peserta (.PDF)
                    </button>
                  </div>

                  <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-[#032E4A] via-[#C69F5A] to-[#045D68] shadow-xl">
                    <div className="rounded-[22px] overflow-hidden bg-[#FFFDF9]">
                      <div className="relative bg-gradient-to-r from-[#032E4A] via-[#045D68] to-[#032E4A] text-white px-6 py-5 border-b-4 border-[#C69F5A]">
                        <div
                          className="absolute inset-0 opacity-15 pointer-events-none"
                          style={{
                            backgroundImage:
                              'radial-gradient(circle at 20% 50%, #C69F5A 1.5px, transparent 1.5px), radial-gradient(circle at 80% 50%, #C69F5A 1.5px, transparent 1.5px)',
                            backgroundSize: '22px 22px',
                          }}
                        />
                        <div className="relative flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={config.logoUrl}
                              alt={config.institutionName}
                              className="h-12 bg-white px-3 py-1.5 rounded-xl shadow-md border border-[#C69F5A]"
                            />
                          </div>
                          <div className="text-right">
                            <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold tracking-widest uppercase bg-[#C69F5A] text-[#032E4A]">
                              Kartu Peserta Resmi
                            </span>
                            <div className="text-sm font-extrabold tracking-wide mt-1">
                              {config.programName}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-dashed border-[#C69F5A]/70">
                          <div>
                            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">
                              Nama Lengkap Peserta
                            </span>
                            <h4 className="text-2xl font-extrabold text-[#032E4A] tracking-tight">
                              {verifiedStudent.fullName}
                            </h4>
                          </div>
                          <span
                            className={`px-4 py-1.5 rounded-full text-xs font-extrabold border ${
                              verifiedStudent.status === 'Diterima'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                : verifiedStudent.status === 'Ditolak'
                                ? 'bg-red-50 text-red-800 border-red-300'
                                : 'bg-amber-50 text-amber-800 border-amber-300'
                            }`}
                          >
                            {verifiedStudent.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                          <div className="p-3.5 rounded-2xl bg-white border border-[#032E4A]/15 shadow-xs">
                            <span className="text-[11px] text-slate-400 block">Nomor Pendaftaran</span>
                            <strong className="text-sm text-[#045D68] font-extrabold tracking-wide">
                              {verifiedStudent.regNumber}
                            </strong>
                          </div>
                          <div className="p-3.5 rounded-2xl bg-white border border-[#032E4A]/15 shadow-xs">
                            <span className="text-[11px] text-slate-400 block">Nomor Induk Peserta</span>
                            <strong className="text-sm text-[#032E4A] font-extrabold tracking-wide">
                              {verifiedStudent.participantNumber || 'Menunggu Verifikasi'}
                            </strong>
                          </div>
                          <div className="p-3.5 rounded-2xl bg-white border border-[#032E4A]/15 shadow-xs">
                            <span className="text-[11px] text-slate-400 block">Jenis Kelamin &amp; Usia</span>
                            <strong className="text-[#202B32]">
                              {verifiedStudent.gender} • {verifiedStudent.age} Tahun
                            </strong>
                          </div>
                          <div className="p-3.5 rounded-2xl bg-white border border-[#032E4A]/15 shadow-xs">
                            <span className="text-[11px] text-slate-400 block">Domisili &amp; WhatsApp</span>
                            <strong className="text-[#202B32]">
                              {verifiedStudent.domicile} • {verifiedStudent.whatsapp}
                            </strong>
                          </div>
                        </div>

                        {verifiedStudent.adminNote && (
                          <div className="p-3.5 rounded-2xl bg-amber-50/90 border border-[#C69F5A] text-xs text-[#032E4A]">
                            <strong className="text-[#045D68]">Catatan Administrator:</strong>{' '}
                            {verifiedStudent.adminNote}
                          </div>
                        )}
                      </div>

                      <div className="px-6 py-3 bg-[#032E4A] text-white flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="font-semibold text-[#F4DFB6]">{config.institutionName}</span>
                        <span>Terdaftar: {verifiedStudent.registeredAt}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {(() => {
                  const hasScores = Object.keys(verifiedStudent.scores || {}).length > 0;
                  const finalScore = computeWeightedScore(verifiedStudent.scores, criteria);
                  const passed =
                    hasScores && finalScore >= Number(config.passingScore || 75);
                  const gradeLabel =
                    finalScore >= 90
                      ? 'Mumtaz Murtafi’'
                      : finalScore >= 85
                      ? 'Mumtaz'
                      : finalScore >= 75
                      ? 'Jayyid Jiddan'
                      : finalScore >= 60
                      ? 'Jayyid'
                      : 'Maqbul';

                  return (
                    <div className="space-y-3 pt-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-extrabold text-[#032E4A] uppercase tracking-wider">
                          2. Laporan Hasil Evaluasi (Rapor Akhir)
                        </h3>
                        {hasScores && (
                          <button
                            type="button"
                            onClick={() => handleDownloadStudentPdf(verifiedStudent, 'sertifikat')}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#045D68] to-[#032E4A] shadow-sm hover:opacity-95"
                          >
                            <Download className="w-3.5 h-3.5 text-[#C69F5A]" />
                            Unduh Rapor Evaluasi (.PDF)
                          </button>
                        )}
                      </div>

                      <div className="rounded-3xl border-2 border-[#C69F5A] bg-white shadow-xl overflow-hidden">
                        <div className="px-6 py-5 bg-gradient-to-r from-[#FFFDF9] via-white to-[#F7F7F7] border-b-2 border-[#045D68] flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-3.5">
                            <img
                              src={config.logoUrl}
                              alt={config.institutionName}
                              className="h-12 w-auto object-contain"
                            />
                          </div>
                          <div className="text-right">
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-[#032E4A] text-[#F4DFB6]">
                              <Award className="w-3 h-3 text-[#C69F5A]" />
                              Laporan Hasil Evaluasi
                            </span>
                            <div className="text-xs font-bold text-[#045D68] mt-1">
                              {config.programName}
                            </div>
                          </div>
                        </div>

                        <div className="px-6 py-3.5 bg-[#032E4A] text-white flex flex-wrap items-center justify-between gap-4 text-xs">
                          <div>
                            <span className="text-[#F4DFB6] text-[10px] uppercase block">Nama Peserta</span>
                            <strong className="text-sm font-extrabold">{verifiedStudent.fullName}</strong>
                          </div>
                          <div>
                            <span className="text-[#F4DFB6] text-[10px] uppercase block">No. Peserta</span>
                            <strong>{verifiedStudent.participantNumber || verifiedStudent.regNumber}</strong>
                          </div>
                          <div className="flex items-center gap-3 bg-white/10 px-3.5 py-1.5 rounded-xl border border-[#C69F5A]/60">
                            <div>
                              <span className="text-[10px] uppercase text-[#F4DFB6] block">Nilai Akhir</span>
                              <span className="text-xl font-black text-white leading-none">
                                {hasScores ? finalScore : '-'}
                              </span>
                            </div>
                            {hasScores && (
                              <span className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-[#C69F5A] text-[#032E4A]">
                                {gradeLabel}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="p-6 space-y-5">
                          <div className="overflow-hidden rounded-2xl border border-slate-200">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="bg-[#045D68] text-white">
                                  <th className="p-3">Aspek Penilaian</th>
                                  <th className="p-3 text-center">Bobot</th>
                                  <th className="p-3">Capaian</th>
                                  <th className="p-3 text-right">Nilai</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200">
                                {criteria.map((c) => {
                                  const rawScore = verifiedStudent.scores?.[c.id];
                                  const numericScore = Number(rawScore || 0);
                                  return (
                                    <tr key={c.id} className="bg-white hover:bg-[#FFFDF9]">
                                      <td className="p-3 font-bold text-[#032E4A]">{c.label}</td>
                                      <td className="p-3 text-center text-slate-500 font-semibold">
                                        {c.weight}%
                                      </td>
                                      <td className="p-3 w-40">
                                        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                                          <div
                                            className="h-full rounded-full bg-gradient-to-r from-[#045D68] to-[#C69F5A]"
                                            style={{ width: `${Math.min(100, Math.max(0, numericScore))}%` }}
                                          />
                                        </div>
                                      </td>
                                      <td className="p-3 text-right font-extrabold text-sm text-[#045D68]">
                                        {rawScore ?? '-'}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>

                          {verifiedStudent.teacherNotes && (
                            <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#C69F5A] text-xs space-y-1">
                              <div className="font-extrabold text-[#032E4A] flex items-center gap-1.5">
                                <GraduationCap className="w-4 h-4 text-[#045D68]" />
                                Catatan &amp; Evaluasi Pengajar
                              </div>
                              <p className="text-slate-700 leading-relaxed italic">
                                &ldquo;{verifiedStudent.teacherNotes}&rdquo;
                              </p>
                            </div>
                          )}

                          {hasScores ? (
                            <div
                              className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
                                passed
                                  ? 'bg-emerald-50/70 border-[#045D68]/40 text-[#032E4A]'
                                  : 'bg-amber-50/70 border-[#C69F5A] text-[#032E4A]'
                              }`}
                            >
                              <div className="text-xs space-y-0.5">
                                <div className="font-extrabold text-sm text-[#045D68]">
                                  {passed
                                    ? `Status Kelulusan: LULUS (Standar Minimum ${config.passingScore})`
                                    : `Status Evaluasi: SELESAI PENILAIAN (Standar Kelulusan ${config.passingScore})`}
                                </div>
                                <p className="text-slate-600">
                                  Dokumen rapor resmi ini diterbitkan oleh {config.institutionName}.
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleDownloadStudentPdf(verifiedStudent, 'sertifikat')}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#032E4A] to-[#045D68] shadow-sm hover:opacity-95"
                              >
                                <Download className="w-4 h-4 text-[#C69F5A]" />
                                Unduh Rapor Evaluasi (.PDF)
                              </button>
                            </div>
                          ) : (
                            <div className="p-4 rounded-2xl bg-[#F7F7F7] border border-dashed border-slate-300 text-xs text-slate-500 text-center">
                              Nilai evaluasi pertemuan terakhir belum diinput oleh pengajar. Silakan cek kembali setelah sesi evaluasi selesai.
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </section>
        </main>
      )}

      {activePortal === 'guru' && (
        <main className="max-w-3xl mx-auto w-full px-4 py-8 flex-1">
          {!isTeacherAuthenticated ? (
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 max-w-md mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#045D68]">
                <Lock className="w-4 h-4" />
                Akses Terbatas Pengajar
              </div>
              <h2 className="text-xl font-extrabold text-[#032E4A]">Login Dashboard Guru</h2>
              <p className="text-xs text-slate-500">
                Masukkan sandi pengajar untuk mengisi nilai evaluasi pertemuan terakhir peserta.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (teacherPassInput === config.teacherPasscode) {
                    setIsTeacherAuthenticated(true);
                    setTeacherAuthError('');
                    setTeacherPassInput('');
                  } else {
                    setTeacherAuthError('Sandi guru tidak sesuai.');
                  }
                }}
                className="space-y-3"
              >
                <input
                  type="password"
                  required
                  value={teacherPassInput}
                  onChange={(e) => setTeacherPassInput(e.target.value)}
                  placeholder="Masukkan sandi guru"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                {teacherAuthError && (
                  <p className="text-xs text-red-600 font-semibold">{teacherAuthError}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-[#045D68]"
                >
                  Masuk Dashboard Guru
                </button>
              </form>
            </div>
          ) : (
            <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-extrabold text-[#032E4A]">
                    Input Nilai Evaluasi Pertemuan Terakhir
                  </h2>
                  <p className="text-xs text-slate-500">
                    Pilih peserta untuk mengisi nilai evaluasi akhir dan catatan koreksi.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsTeacherAuthenticated(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-300 text-slate-700"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Keluar
                </button>
              </div>

              {registrants.length === 0 ? (
                <p className="text-xs text-slate-500 py-4">
                  Belum ada peserta terdaftar untuk dinilai.
                </p>
              ) : (
                <form onSubmit={handleSaveEvaluation} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#032E4A] mb-1">
                      Pilih Peserta
                    </label>
                    <select
                      value={evalStudentId}
                      onChange={(e) => {
                        const id = e.target.value;
                        setEvalStudentId(id);
                        const found = registrants.find((r) => r.id === id);
                        setEvalScores(found?.scores || {});
                        setEvalNotes(found?.teacherNotes || '');
                      }}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs"
                    >
                      {registrants.map((st) => (
                        <option key={st.id} value={st.id}>
                          {st.participantNumber || st.regNumber} — {st.fullName} ({st.status})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {criteria.map((c) => (
                      <div key={c.id} className="p-3 rounded-xl bg-[#F7F7F7] border">
                        <label className="block text-xs font-bold text-[#032E4A] mb-1">
                          {c.label} (Bobot {c.weight}%)
                        </label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          required
                          value={evalScores[c.id] ?? ''}
                          onChange={(e) =>
                            setEvalScores({ ...evalScores, [c.id]: Number(e.target.value) })
                          }
                          placeholder="0 - 100"
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#032E4A] mb-1">
                      Catatan Koreksi Bacaan Al-Fatihah
                    </label>
                    <textarea
                      rows={3}
                      value={evalNotes}
                      onChange={(e) => setEvalNotes(e.target.value)}
                      placeholder="Tuliskan catatan perbaikan makhraj, sifat, atau tajwid peserta..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="text-xs">
                      Perkiraan Nilai Akhir:{' '}
                      <strong className="text-sm text-[#045D68]">
                        {computeWeightedScore(evalScores, criteria)}
                      </strong>
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#045D68]"
                    >
                      Simpan Nilai Evaluasi
                    </button>
                  </div>
                </form>
              )}
            </section>
          )}
        </main>
      )}

      {activePortal === 'admin' && (
        <main className="max-w-6xl mx-auto w-full px-4 py-8 flex-1">
          {!isAdminAuthenticated ? (
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 max-w-md mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#045D68]">
                <Lock className="w-4 h-4" />
                Akses Khusus Administrator
              </div>
              <h2 className="text-xl font-extrabold text-[#032E4A]">Login Dashboard Admin</h2>
              <p className="text-xs text-slate-500">
                Masukkan sandi admin untuk memverifikasi pendaftar, mengatur kuota, dan mengelola aplikasi.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (adminPassInput === config.adminPasscode) {
                    setIsAdminAuthenticated(true);
                    setAdminAuthError('');
                    setAdminPassInput('');
                  } else {
                    setAdminAuthError('Sandi admin tidak sesuai.');
                  }
                }}
                className="space-y-3"
              >
                <input
                  type="password"
                  required
                  value={adminPassInput}
                  onChange={(e) => setAdminPassInput(e.target.value)}
                  placeholder="Masukkan sandi admin"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                {adminAuthError && (
                  <p className="text-xs text-red-600 font-semibold">{adminAuthError}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-[#032E4A]"
                >
                  Masuk Dashboard Admin
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'pendaftaran', label: 'Manajemen Pendaftaran & Kuota' },
                    { id: 'pengaturan', label: 'Pengaturan & Sandi' },
                    { id: 'log', label: 'Riwayat Aktivitas' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAdminTab(item.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
                        adminTab === item.id
                          ? 'bg-[#032E4A] text-white'
                          : 'bg-[#F7F7F7] text-[#032E4A] hover:bg-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      isCloudConnected
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {isCloudConnected ? 'Cloud DB Aktif' : 'Mode Lokal (Browser)'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsAdminAuthenticated(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-red-50 text-red-700 border border-red-200"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Keluar Admin
                  </button>
                </div>
              </div>

              {adminTab === 'pendaftaran' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
                    <div className="bg-white p-3.5 rounded-2xl border shadow-sm">
                      <span className="text-[11px] text-slate-500">Total Pendaftar</span>
                      <div className="text-xl font-extrabold text-[#032E4A]">{stats.total}</div>
                    </div>
                    <div className="bg-white p-3.5 rounded-2xl border shadow-sm">
                      <span className="text-[11px] text-slate-500">Pendaftaran Baru</span>
                      <div className="text-xl font-extrabold text-amber-600">{stats.baru}</div>
                    </div>
                    <div className="bg-white p-3.5 rounded-2xl border shadow-sm">
                      <span className="text-[11px] text-slate-500">Diterima</span>
                      <div className="text-xl font-extrabold text-[#045D68]">
                        {stats.diterima} / {config.quota}
                      </div>
                    </div>
                    <div className="bg-white p-3.5 rounded-2xl border shadow-sm">
                      <span className="text-[11px] text-slate-500">Perlu Perbaikan</span>
                      <div className="text-xl font-extrabold text-orange-600">{stats.perbaikan}</div>
                    </div>
                    <div className="bg-white p-3.5 rounded-2xl border shadow-sm">
                      <span className="text-[11px] text-slate-500">Ditolak</span>
                      <div className="text-xl font-extrabold text-red-600">{stats.ditolak}</div>
                    </div>
                    <div className="bg-white p-3.5 rounded-2xl border border-[#C69F5A] shadow-sm space-y-1">
                      <span className="text-[11px] font-bold text-[#032E4A] block">Atur Kuota</span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            const next = { ...config, quota: Math.max(1, Number(config.quota) - 1) };
                            setConfig(next);
                            syncConfigToSupabase(next);
                          }}
                          className="px-2 py-0.5 rounded bg-slate-200 text-xs font-bold"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={config.quota}
                          onChange={(e) => {
                            const next = { ...config, quota: Math.max(1, Number(e.target.value)) };
                            setConfig(next);
                            syncConfigToSupabase(next);
                          }}
                          className="w-12 text-center border rounded py-0.5 text-xs font-bold"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = { ...config, quota: Number(config.quota) + 1 };
                            setConfig(next);
                            syncConfigToSupabase(next);
                          }}
                          className="px-2 py-0.5 rounded bg-[#045D68] text-white text-xs font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2 flex-1">
                        <div className="relative flex-1 min-w-[200px]">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari nama, WA, no. pendaftaran, domisili..."
                            className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs"
                          />
                        </div>
                        <select
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value)}
                          className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        >
                          <option value="Semua">Semua Status</option>
                          <option value="Pendaftaran baru">Pendaftaran baru</option>
                          <option value="Menunggu verifikasi">Menunggu verifikasi</option>
                          <option value="Diterima">Diterima</option>
                          <option value="Perlu perbaikan">Perlu perbaikan</option>
                          <option value="Ditolak">Ditolak</option>
                        </select>
                        <input
                          type="date"
                          value={dateFilter}
                          onChange={(e) => setDateFilter(e.target.value)}
                          className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {isCloudConnected && (
                          <button
                            type="button"
                            onClick={() => loadFromDatabase()}
                            disabled={isSyncingDb}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-[#045D68] text-[#045D68] hover:bg-[#045D68]/5"
                          >
                            <RefreshCw className={`w-3.5 h-3.5 ${isSyncingDb ? 'animate-spin' : ''}`} />
                            Muat Ulang DB
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={handleExportCsv}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#045D68]"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5" />
                          Download CSV / Excel
                        </button>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-[#032E4A] text-white">
                            <th className="p-3 rounded-tl-xl">No. Daftar</th>
                            <th className="p-3">Nama & Domisili</th>
                            <th className="p-3">WhatsApp</th>
                            <th className="p-3">Bukti Follow & Share</th>
                            <th className="p-3">Status</th>
                            <th className="p-3 rounded-tr-xl">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {filteredRegistrants.map((r) => (
                            <tr key={r.id} className="hover:bg-slate-50">
                              <td className="p-3 font-bold text-[#032E4A]">
                                {r.regNumber}
                                <span className="block text-[10px] text-slate-400 font-normal">
                                  {r.registeredAt}
                                </span>
                              </td>
                              <td className="p-3">
                                <div className="font-bold">{r.fullName}</div>
                                <div className="text-slate-500">
                                  {r.gender} • {r.age} Thn • {r.domicile}
                                </div>
                              </td>
                              <td className="p-3">
                                <a
                                  href={`https://wa.me/${formatWaIntl(r.whatsapp)}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-[#045D68] font-semibold underline"
                                >
                                  {r.whatsapp}
                                </a>
                              </td>
                              <td className="p-3">
                                <div className="flex flex-wrap gap-1">
                                  {r.followProof && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setLightboxImage({
                                          title: `Bukti Follow - ${r.fullName}`,
                                          url: r.followProof.url,
                                        })
                                      }
                                      className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[11px] font-semibold"
                                    >
                                      Lihat Follow
                                    </button>
                                  )}
                                  {(r.shareProofs || []).map((sp, idx) => (
                                    <button
                                      key={idx}
                                      type="button"
                                      onClick={() =>
                                        setLightboxImage({
                                          title: `Bukti Share #${idx + 1} - ${r.fullName}`,
                                          url: sp.url,
                                        })
                                      }
                                      className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[11px] font-semibold"
                                    >
                                      Share {idx + 1}
                                    </button>
                                  ))}
                                </div>
                              </td>
                              <td className="p-3">
                                <span
                                  className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                                    r.status === 'Diterima'
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : r.status === 'Ditolak'
                                      ? 'bg-red-100 text-red-800'
                                      : 'bg-amber-100 text-amber-800'
                                  }`}
                                >
                                  {r.status}
                                </span>
                              </td>
                              <td className="p-3">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => updateRegistrantStatus(r.id, 'Diterima')}
                                    className="px-2.5 py-1 rounded-lg bg-[#045D68] text-white font-bold"
                                  >
                                    Terima
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedDetailId(r.id);
                                      setAdminNoteInput(r.adminNote || '');
                                    }}
                                    className="px-2.5 py-1 rounded-lg bg-amber-600 text-white font-bold"
                                  >
                                    Perbaikan
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => updateRegistrantStatus(r.id, 'Ditolak')}
                                    className="px-2.5 py-1 rounded-lg bg-red-700 text-white font-bold"
                                  >
                                    Tolak
                                  </button>
                                  {deleteConfirmId === r.id ? (
                                    <div className="inline-flex items-center gap-1">
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteRegistrant(r.id)}
                                        className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-bold"
                                      >
                                        Ya, Hapus
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setDeleteConfirmId(null)}
                                        className="px-2 py-1 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold"
                                      >
                                        Batal
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => setDeleteConfirmId(r.id)}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-red-300 bg-red-50 text-red-700 font-bold hover:bg-red-100"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                      Hapus
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {selectedDetail && (
                      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#032E4A]">
                            Catatan Perbaikan untuk {selectedDetail.fullName} ({selectedDetail.regNumber})
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedDetailId(null)}
                            className="text-xs text-slate-500"
                          >
                            Tutup
                          </button>
                        </div>
                        <input
                          type="text"
                          value={adminNoteInput}
                          onChange={(e) => setAdminNoteInput(e.target.value)}
                          placeholder="Contoh: Mohon kirim ulang screenshot bukti share ke grup WhatsApp."
                          className="w-full rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            updateRegistrantStatus(selectedDetail.id, 'Perlu perbaikan', adminNoteInput);
                            setSelectedDetailId(null);
                          }}
                          className="px-4 py-1.5 rounded-xl bg-amber-700 text-white text-xs font-bold"
                        >
                          Simpan Status Perlu Perbaikan
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {adminTab === 'pengaturan' && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
                  <h3 className="text-lg font-extrabold text-[#032E4A]">
                    Pengaturan Program, Logo, Sandi & Koneksi Database
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-bold mb-1">Nama Lembaga</label>
                      <input
                        type="text"
                        value={config.institutionName}
                        onChange={(e) =>
                          setConfig({ ...config, institutionName: e.target.value })
                        }
                        className="w-full rounded-xl border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">Nama Program</label>
                      <input
                        type="text"
                        value={config.programName}
                        onChange={(e) => setConfig({ ...config, programName: e.target.value })}
                        className="w-full rounded-xl border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">Nomor WhatsApp Admin</label>
                      <input
                        type="text"
                        value={config.adminWhatsapp}
                        onChange={(e) => setConfig({ ...config, adminWhatsapp: e.target.value })}
                        className="w-full rounded-xl border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">Status Pendaftaran</label>
                      <select
                        value={config.isRegistrationOpen ? 'open' : 'closed'}
                        onChange={(e) =>
                          setConfig({ ...config, isRegistrationOpen: e.target.value === 'open' })
                        }
                        className="w-full rounded-xl border px-3 py-2"
                      >
                        <option value="open">Dibuka</option>
                        <option value="closed">Ditutup</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold mb-1">Sandi Dashboard Guru</label>
                      <input
                        type="text"
                        value={config.teacherPasscode}
                        onChange={(e) =>
                          setConfig({ ...config, teacherPasscode: e.target.value })
                        }
                        className="w-full rounded-xl border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">Sandi Dashboard Admin</label>
                      <input
                        type="text"
                        value={config.adminPasscode}
                        onChange={(e) => setConfig({ ...config, adminPasscode: e.target.value })}
                        className="w-full rounded-xl border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">Minimal Bukti Share Poster (1–5)</label>
                      <select
                        value={config.requiredShareCount || 1}
                        onChange={(e) =>
                          setConfig({ ...config, requiredShareCount: Number(e.target.value) })
                        }
                        className="w-full rounded-xl border px-3 py-2"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            Minimal {n} Gambar
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold mb-1">Maksimal Bukti Share Poster</label>
                      <select
                        value={config.maxShareCount || 5}
                        onChange={(e) =>
                          setConfig({ ...config, maxShareCount: Number(e.target.value) })
                        }
                        className="w-full rounded-xl border px-3 py-2"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            Maksimal {n} Gambar
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block font-bold mb-1">Ganti Logo Lembaga</label>
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        onChange={handleLogoUpload}
                        className="block w-full text-xs"
                      />
                    </div>
                    <div className="md:col-span-2 p-4 rounded-xl bg-[#F7F7F7] border space-y-3">
                      <label className="flex items-center gap-2 font-bold text-[#032E4A]">
                        <input
                          type="checkbox"
                          checked={config.supabaseEnabled}
                          onChange={(e) =>
                            setConfig({ ...config, supabaseEnabled: e.target.checked })
                          }
                        />
                        Aktifkan Sinkronisasi Permanen ke Supabase (Database Cloud)
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={config.supabaseUrl}
                          onChange={(e) => setConfig({ ...config, supabaseUrl: e.target.value })}
                          placeholder="Supabase Project URL (https://xxx.supabase.co)"
                          className="rounded-xl border bg-white px-3 py-2"
                        />
                        <input
                          type="password"
                          value={config.supabaseAnonKey}
                          onChange={(e) =>
                            setConfig({ ...config, supabaseAnonKey: e.target.value })
                          }
                          placeholder="Supabase Anon Public Key"
                          className="rounded-xl border bg-white px-3 py-2"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={handleManualFullSync}
                          disabled={isSyncingDb}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#045D68]"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${isSyncingDb ? 'animate-spin' : ''}`} />
                          Simpan & Sinkronkan Semua Data ke Cloud
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {adminTab === 'log' && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
                  <h3 className="text-lg font-extrabold text-[#032E4A]">Riwayat Aktivitas Sistem</h3>
                  <div className="divide-y text-xs">
                    {activityLogs.map((log) => (
                      <div key={log.id} className="py-2.5 flex justify-between gap-4">
                        <span>{log.text}</span>
                        <span className="text-slate-400 shrink-0">{log.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      )}
    </div>
  );
}
