export const CHUYEN_LIST = [
  'SÁNG',
  'TRƯA',
  'CHIỀU',
  'TỐI',
  'PHÂN BỔ',
  'KHAI TRƯƠNG',
  'GIAO KHÁCH',
];

export const CHUYEN_STYLES = {
  'SÁNG': {
    badge: 'text-emerald-700 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-300 shadow-sm',
    iconColor: 'text-emerald-500',
    chartColor: '#10b981',
    icon: 'sunrise',
  },
  'TRƯA': {
    badge: 'text-red-700 bg-gradient-to-r from-red-50 to-rose-50 border border-red-300 shadow-sm',
    iconColor: 'text-red-500',
    chartColor: '#f97316',
    icon: 'sun',
  },
  'CHIỀU': {
    badge: 'text-yellow-700 bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-300 shadow-sm',
    iconColor: 'text-yellow-500',
    chartColor: '#eab308',
    icon: 'sunset',
  },
  'TỐI': {
    badge: 'text-indigo-700 bg-gradient-to-r from-indigo-50 to-slate-100 border border-indigo-300 shadow-sm',
    iconColor: 'text-indigo-500',
    chartColor: '#6366f1',
    icon: 'moon',
  },
  'PHÂN BỔ': {
    badge: 'text-cyan-700 bg-gradient-to-r from-cyan-50 to-sky-50 border border-cyan-300 shadow-sm',
    iconColor: 'text-cyan-500',
    chartColor: '#06b6d4',
    icon: 'boxes',
  },
  'KHAI TRƯƠNG': {
    badge: 'text-purple-700 bg-gradient-to-r from-purple-50 to-fuchsia-50 border border-purple-300 shadow-sm',
    iconColor: 'text-purple-500',
    chartColor: '#a855f7',
    icon: 'sparkles',
  },
  'GIAO KHÁCH': {
    badge: 'text-rose-700 bg-gradient-to-r from-rose-50 to-red-50 border border-rose-300 shadow-sm',
    iconColor: 'text-rose-500',
    chartColor: '#e11d48',
    icon: 'truck',
  },
};

export const TRANG_THAI_LIST = ['Chưa soạn', 'Đang soạn', 'Hoàn thành'];

export const TRANG_THAI_STYLES = {
  'Chưa soạn': {
    badge: 'text-slate-600 bg-slate-100 border border-slate-200 shadow-sm',
    dot: 'bg-slate-400',
    pulse: false,
    chartColor: '#94a3b8',
  },
  'Đang soạn': {
    badge: 'text-amber-700 bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-300 shadow-sm',
    dot: 'bg-amber-500',
    pulse: true,
    chartColor: '#f59e0b',
  },
  'Hoàn thành': {
    badge: 'text-emerald-700 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-300 shadow-sm',
    dot: 'bg-emerald-500',
    pulse: false,
    chartColor: '#10b981',
  },
};

export const BOOK_XE_LIST = ['Chờ Book', 'Chờ Xe', 'Hoàn thành'];

export const BOOK_XE_STYLES = {
  'Chờ Book': {
    badge: 'text-orange-700 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-300 shadow-sm',
    dot: 'bg-orange-500',
    pulse: true,
  },
  'Chờ Xe': {
    badge: 'text-blue-700 bg-gradient-to-r from-blue-50 to-sky-50 border border-blue-300 shadow-sm',
    dot: 'bg-blue-500',
    pulse: true,
  },
  'Hoàn thành': {
    badge: 'text-emerald-700 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-300 shadow-sm',
    dot: 'bg-emerald-500',
    pulse: false,
  },
};

export const CHAINS = {
  CS: { code: 'CS', label: 'Co.op Smile / CS', prefix: 'SO', color: '#0ea5e9' },
  CF: { code: 'CF', label: 'Co.op Food / CF', prefix: 'TO', color: '#16a34a' },
  KHAC: { code: 'KHAC', label: 'Khác', prefix: '', color: '#94a3b8' },
};

export const detectChain = (soDonHang = '') => {
  const s = String(soDonHang).trim().toUpperCase();
  if (s.startsWith('SO')) return 'CS';
  if (s.startsWith('TO')) return 'CF';
  return 'KHAC';
};

export const normalizeChuyen = (raw = '') => {
  const upper = String(raw).trim().toUpperCase().normalize('NFC');
  return CHUYEN_LIST.find((c) => upper.includes(c)) || 'SÁNG';
};

export const formatDateTime = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const mo = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${hh}:${mm} ${dd}/${mo}/${yyyy}`;
};

export const toDateInput = (date = new Date()) => {
  const d = new Date(date);
  const yyyy = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mo}-${dd}`;
};

export const formatDateVN = (ymd) => {
  if (!ymd) return '';
  const parts = String(ymd).split('-');
  if (parts.length !== 3) return ymd;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

export const daysAgoInput = (days) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return toDateInput(d);
};

export const evaluateOrderKPI = (order) => {
  if (!order.tgImport) return 'Đang soạn (còn hạn)';
  const importTime = new Date(order.tgImport).getTime();
  const deadline = importTime + 24 * 3600 * 1000;
  if (order.trangThai === 'Hoàn thành') {
    const doneTime = order.tgHoanThanh ? new Date(order.tgHoanThanh).getTime() : Date.now();
    return doneTime <= deadline ? 'Đạt KPI' : 'Không đạt KPI';
  }
  return Date.now() <= deadline ? 'Đang soạn (còn hạn)' : 'Không đạt KPI';
};
