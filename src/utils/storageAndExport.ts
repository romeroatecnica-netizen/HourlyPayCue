import {
  DEFAULT_INPUT,
  HourlyPayCalculationResult,
  HourlyPayInput,
  sanitizeHourlyInput,
} from './hourlyPayEngine';
import { CANONICAL_ORIGIN } from './seo';
import { SupportedLang, TranslationBundle } from '../i18n/translations';

const STORAGE_PREFS_KEY = 'hourlypaycue_prefs_v1';
const STORAGE_NOTES_KEY = 'hourlypaycue_notes_v1';
const STORAGE_SCENARIOS_KEY = 'hourlypaycue_scenarios_v1';

export interface SavedScenario {
  id: string;
  name: string;
  savedAt: string;
  input: HourlyPayInput;
  notes: string;
}

export function loadPersistedState(): {
  input: HourlyPayInput;
  notes: string;
  scenarios: SavedScenario[];
} {
  let input = { ...DEFAULT_INPUT };
  let notes = '';
  let scenarios: SavedScenario[] = [];

  if (typeof window === 'undefined') {
    return { input, notes, scenarios };
  }

  try {
    const rawPrefs = window.localStorage.getItem(STORAGE_PREFS_KEY);
    if (rawPrefs) {
      input = sanitizeHourlyInput(JSON.parse(rawPrefs));
    }
    const rawNotes = window.localStorage.getItem(STORAGE_NOTES_KEY);
    if (rawNotes !== null) {
      notes = rawNotes;
    }
    const rawScenarios = window.localStorage.getItem(STORAGE_SCENARIOS_KEY);
    if (rawScenarios) {
      const parsed = JSON.parse(rawScenarios);
      if (Array.isArray(parsed)) {
        scenarios = parsed.filter(
          (item) => item && typeof item.id === 'string' && typeof item.name === 'string' && item.input
        );
      }
    }
  } catch {
    // Ignore corrupted storage
  }

  // URL hash (#h=...) overrides localStorage if present
  const hash = window.location.hash;
  if (hash && hash.startsWith('#h=')) {
    const decoded = decodeHashPayload(hash.slice(3));
    if (decoded) {
      input = sanitizeHourlyInput(decoded.input);
      if (typeof decoded.notes === 'string') {
        notes = decoded.notes;
      }
    }
  }

  return { input, notes, scenarios };
}

export function persistPreferences(input: HourlyPayInput, notes: string) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_PREFS_KEY, JSON.stringify(input));
    window.localStorage.setItem(STORAGE_NOTES_KEY, notes);
  } catch {
    // ignore quota errors
  }
}

export function persistScenarios(scenarios: SavedScenario[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_SCENARIOS_KEY, JSON.stringify(scenarios));
  } catch {
    // ignore quota errors
  }
}

export function resetPersistedPreferences(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_PREFS_KEY);
    window.localStorage.removeItem(STORAGE_NOTES_KEY);
  } catch {
    // ignore
  }
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeShareHash(input: HourlyPayInput, notes: string): string {
  const compact = {
    r: input.hourlyRate,
    rh: input.regularHoursPerWeek,
    w: input.weeksPerYear,
    oh: input.overtimeHoursPerWeek,
    om: input.overtimeMultiplier,
    st: input.stateCode,
    fs: input.filingStatus,
    pf: input.payFrequency,
    km: input.k401Mode,
    kv: input.k401Value,
    hsa: input.hsaAnnual,
    fsa: input.fsaAnnual,
    med: input.medicalPreTaxAnnual,
    n: notes.slice(0, 240),
  };
  return `#h=${toBase64Url(JSON.stringify(compact))}`;
}

export function decodeHashPayload(
  encoded: string
): { input: Partial<HourlyPayInput>; notes?: string } | null {
  try {
    const json = fromBase64Url(encoded);
    const data = JSON.parse(json);
    if (!data || typeof data !== 'object') return null;
    return {
      input: {
        hourlyRate: data.r,
        regularHoursPerWeek: data.rh,
        weeksPerYear: data.w,
        overtimeHoursPerWeek: data.oh,
        overtimeMultiplier: data.om,
        stateCode: data.st,
        filingStatus: data.fs,
        payFrequency: data.pf,
        k401Mode: data.km,
        k401Value: data.kv,
        hsaAnnual: data.hsa,
        fsaAnnual: data.fsa,
        medicalPreTaxAnnual: data.med,
      },
      notes: typeof data.n === 'string' ? data.n : undefined,
    };
  } catch {
    return null;
  }
}

export function buildShareUrl(input: HourlyPayInput, notes: string, lang: SupportedLang): string {
  const hash = encodeShareHash(input, notes);
  const query = lang === 'en' ? '' : `?lang=${lang}`;
  return `${CANONICAL_ORIGIN}/${query}${hash}`;
}

export function buildWhatsAppShareUrl(
  result: HourlyPayCalculationResult,
  notes: string,
  lang: SupportedLang
): string {
  const { sanitizedInput, trueNetHourlyRateWithOT, full, overtimeNetContributionAnnual } = result;
  const shareUrl = buildShareUrl(sanitizedInput, notes, lang);
  const text = [
    `HourlyPayCue (${sanitizedInput.stateCode})`,
    `$${sanitizedInput.hourlyRate.toFixed(2)}/h · ${sanitizedInput.regularHoursPerWeek}h + ${sanitizedInput.overtimeHoursPerWeek}h OT (${sanitizedInput.overtimeMultiplier}x) · ${sanitizedInput.weeksPerYear} wks`,
    `Annual Net: $${Math.round(full.annualNetPay).toLocaleString('en-US')}`,
    `True Net Hourly: $${trueNetHourlyRateWithOT.toFixed(2)}/hr`,
    sanitizedInput.overtimeHoursPerWeek > 0
      ? `Net OT Boost: +$${Math.round(overtimeNetContributionAnnual).toLocaleString('en-US')}/yr`
      : '',
    shareUrl,
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function exportBreakdownCsv(
  result: HourlyPayCalculationResult,
  t: TranslationBundle
): string {
  const headers = [
    t.table.period,
    t.table.regularGross,
    t.table.overtimeGross,
    t.table.totalGross,
    t.table.preTax,
    t.table.federal,
    t.table.fica,
    t.table.state,
    t.table.netPay,
  ];

  const periodNames: Record<string, string> = {
    weekly: t.inputs.weekly,
    biweekly: t.inputs.biweekly,
    semimonthly: t.inputs.semimonthly,
    monthly: t.inputs.monthly,
    annual: t.inputs.annual,
  };

  const rows = result.periods.map((row) => [
    periodNames[row.period] ?? row.period,
    row.regularGross.toFixed(2),
    row.overtimeGross.toFixed(2),
    row.totalGross.toFixed(2),
    row.preTaxDeductions.toFixed(2),
    row.federalTax.toFixed(2),
    (row.socialSecurity + row.medicare).toFixed(2),
    row.stateTax.toFixed(2),
    row.netPay.toFixed(2),
  ]);

  rows.push([]);
  rows.push(['True Net Hourly Rate (All Hours)', result.trueNetHourlyRateWithOT.toFixed(2)]);
  rows.push(['True Net Hourly Rate (Regular Only)', result.trueNetHourlyRateRegularOnly.toFixed(2)]);
  rows.push(['Annual Net Overtime Contribution', result.overtimeNetContributionAnnual.toFixed(2)]);
  rows.push(['State', result.sanitizedInput.stateCode]);
  rows.push(['Filing Status', result.sanitizedInput.filingStatus]);
  rows.push(['Weeks Worked / Year', String(result.sanitizedInput.weeksPerYear)]);

  return [headers, ...rows]
    .map((cols) => cols.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');
}

export function triggerFileDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
