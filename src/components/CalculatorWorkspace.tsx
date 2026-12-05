import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  Globe,
  MessageCircle,
  Printer,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  DEFAULT_INPUT,
  HourlyPayCalculationResult,
  HourlyPayInput,
  PayFrequency,
  PRESET_SCENARIOS,
} from '../utils/hourlyPayEngine';
import { FilingStatus, QUICK_STATE_CODES, STATE_TAX_RULES } from '../utils/stateTaxData';
import { SupportedLang, SUPPORTED_LANGUAGES, TranslationBundle } from '../i18n/translations';
import {
  buildShareUrl,
  buildWhatsAppShareUrl,
  exportBreakdownCsv,
  SavedScenario,
  triggerFileDownload,
} from '../utils/storageAndExport';
import { PayBreakdownChart } from './PayBreakdownChart';
import { HourlyPayCueSvg } from './HourlyPayCueSvg';

interface CalculatorWorkspaceProps {
  lang: SupportedLang;
  onChangeLang: (lang: SupportedLang) => void;
  t: TranslationBundle;
  input: HourlyPayInput;
  onChangeInput: (next: HourlyPayInput) => void;
  notes: string;
  onChangeNotes: (next: string) => void;
  onResetPreferences: () => void;
  result: HourlyPayCalculationResult;
  scenarios: SavedScenario[];
  onSaveScenario: (name: string) => void;
  onLoadScenario: (scenario: SavedScenario) => void;
  onDeleteScenario: (id: string) => void;
  onImportScenarioData: (input: Partial<HourlyPayInput>, notes?: string) => void;
}

const fmtUSD = (val: number, decimals = 2) =>
  '$' +
  val.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

const fmtUSD0 = (val: number) =>
  '$' + Math.round(val).toLocaleString('en-US');

export const CalculatorWorkspace: React.FC<CalculatorWorkspaceProps> = ({
  lang,
  onChangeLang,
  t,
  input,
  onChangeInput,
  notes,
  onChangeNotes,
  onResetPreferences,
  result,
  scenarios,
  onSaveScenario,
  onLoadScenario,
  onDeleteScenario,
  onImportScenarioData,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [resetFeedback, setResetFeedback] = useState(false);
  const [importFeedback, setImportFeedback] = useState<'ok' | 'err' | null>(null);
  const [scenarioName, setScenarioName] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { full, selectedPeriod } = result;

  const updateField = <K extends keyof HourlyPayInput>(key: K, value: HourlyPayInput[K]) => {
    onChangeInput({ ...input, [key]: value });
  };

  const periodLabels: Record<PayFrequency, string> = {
    weekly: t.inputs.weekly,
    biweekly: t.inputs.biweekly,
    semimonthly: t.inputs.semimonthly,
    monthly: t.inputs.monthly,
    annual: t.inputs.annual,
  };

  const handleCopyLink = async () => {
    const shareUrl = buildShareUrl(result.sanitizedInput, notes, lang);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      window.location.hash = shareUrl.split('#')[1] ? `#${shareUrl.split('#')[1]}` : '';
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleExportCsv = () => {
    const csv = exportBreakdownCsv(result, t);
    triggerFileDownload(
      `hourlypaycue-${result.sanitizedInput.stateCode.toLowerCase()}-${result.sanitizedInput.hourlyRate}hr.csv`,
      csv,
      'text/csv;charset=utf-8;'
    );
  };

  const handleExportJson = () => {
    const payload = {
      app: 'HourlyPayCue',
      exportedAt: new Date().toISOString(),
      input: result.sanitizedInput,
      notes,
      summary: {
        annualGross: Number(full.annualGross.toFixed(2)),
        annualNetPay: Number(full.annualNetPay.toFixed(2)),
        trueNetHourlyRateWithOT: Number(result.trueNetHourlyRateWithOT.toFixed(2)),
        overtimeNetContributionAnnual: Number(result.overtimeNetContributionAnnual.toFixed(2)),
      },
    };
    triggerFileDownload(
      `hourlypaycue-${result.sanitizedInput.stateCode.toLowerCase()}.json`,
      JSON.stringify(payload, null, 2),
      'application/json'
    );
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const importedInput = parsed?.input ?? parsed;
        if (!importedInput || typeof importedInput.hourlyRate !== 'number') {
          setImportFeedback('err');
          setTimeout(() => setImportFeedback(null), 3000);
          return;
        }
        onImportScenarioData(importedInput, typeof parsed?.notes === 'string' ? parsed.notes : '');
        setImportFeedback('ok');
        setTimeout(() => setImportFeedback(null), 3000);
      } catch {
        setImportFeedback('err');
        setTimeout(() => setImportFeedback(null), 3000);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    onResetPreferences();
    setResetFeedback(true);
    setTimeout(() => setResetFeedback(false), 2200);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const label =
      scenarioName.trim() ||
      `${result.sanitizedInput.stateCode} · $${result.sanitizedInput.hourlyRate}/h (${result.sanitizedInput.regularHoursPerWeek}+${result.sanitizedInput.overtimeHoursPerWeek}h)`;
    onSaveScenario(label);
    setScenarioName('');
  };

  const whatsAppUrl = buildWhatsAppShareUrl(result, notes, lang);

  return (
    <div id="calculator" className="space-y-6">
      {/* Print-only summary banner */}
      <div className="hidden print-only border-b border-slate-300 pb-4 mb-4">
        <div className="flex items-baseline justify-between">
          <h1 className="text-xl font-bold text-slate-900">HourlyPayCue — Paycheck &amp; Overtime Summary</h1>
          <span className="text-xs text-slate-600 tabular-nums">
            {result.sanitizedInput.stateCode} · {result.sanitizedInput.filingStatus} ·{' '}
            {fmtUSD(result.sanitizedInput.hourlyRate)}/hr · {result.sanitizedInput.regularHoursPerWeek}h +{' '}
            {result.sanitizedInput.overtimeHoursPerWeek}h OT ({result.sanitizedInput.overtimeMultiplier}x) ·{' '}
            {result.sanitizedInput.weeksPerYear} wks/yr
          </span>
        </div>
        {notes.trim() && <p className="text-xs text-slate-700 mt-1">{notes}</p>}
      </div>

      {/* Hero Title + Language Selector + Quick Presets */}
      <section className="no-print bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
          <div className="max-w-3xl">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
              {t.seo.h1}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              {t.seo.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start">
            <Globe className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
            <label htmlFor="language-selector" className="sr-only">
              Language
            </label>
            <select
              id="language-selector"
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as SupportedLang)}
              className="px-3 py-2 text-xs font-medium bg-[#F8FAFC] border border-slate-300 rounded-lg text-slate-800 hover:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF] cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeName} ({item.code.toUpperCase()})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 1-Click Quick Presets */}
        <div className="mt-5 pt-5 border-t border-slate-200">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold text-slate-500 me-1">{t.presets.title}:</span>
            {PRESET_SCENARIOS.map((preset) => {
              const isActive =
                input.hourlyRate === preset.input.hourlyRate &&
                input.regularHoursPerWeek === preset.input.regularHoursPerWeek &&
                input.overtimeHoursPerWeek === preset.input.overtimeHoursPerWeek &&
                input.stateCode === preset.input.stateCode;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onChangeInput({ ...preset.input })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                      : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-[#1E40AF] hover:text-[#1E40AF]'
                  }`}
                >
                  <span className="font-semibold">{t.presets[preset.labelKey]}</span>
                  <span className="ms-1.5 opacity-80 tabular-nums">({preset.summary})</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Inputs Column */}
        <section className="no-print lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          {/* Group 1: Hourly Wage & Overtime */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-900">{t.inputs.wageAndHours}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="hourly-rate"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {t.inputs.hourlyRate}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 start-3 flex items-center text-sm font-semibold text-slate-500">
                    $
                  </span>
                  <input
                    id="hourly-rate"
                    type="number"
                    min={0}
                    max={5000}
                    step={0.5}
                    value={input.hourlyRate}
                    onChange={(e) => updateField('hourlyRate', Math.max(0, Number(e.target.value)))}
                    className="w-full ps-7 pe-3 py-2.5 text-base font-bold text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="regular-hours"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {t.inputs.regularHoursPerWeek}
                </label>
                <input
                  id="regular-hours"
                  type="number"
                  min={0}
                  max={80}
                  step={0.5}
                  value={input.regularHoursPerWeek}
                  onChange={(e) =>
                    updateField('regularHoursPerWeek', Math.max(0, Math.min(80, Number(e.target.value))))
                  }
                  className="w-full px-3 py-2 text-sm font-semibold text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="weeks-per-year"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {t.inputs.weeksPerYear}
                  </label>
                  <div className="flex items-center gap-1">
                    {[50, 52].map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => updateField('weeksPerYear', w)}
                        className={`px-1.5 py-0.5 text-[11px] font-semibold rounded border tabular-nums cursor-pointer ${
                          input.weeksPerYear === w
                            ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                            : 'bg-white text-slate-600 border-slate-300 hover:border-[#1E40AF]'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  id="weeks-per-year"
                  type="number"
                  min={1}
                  max={52}
                  step={1}
                  value={input.weeksPerYear}
                  onChange={(e) =>
                    updateField('weeksPerYear', Math.max(1, Math.min(52, Number(e.target.value))))
                  }
                  className="w-full px-3 py-2 text-sm font-semibold text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <label
                  htmlFor="overtime-hours"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {t.inputs.overtimeHoursPerWeek}
                </label>
                <input
                  id="overtime-hours"
                  type="number"
                  min={0}
                  max={80}
                  step={0.5}
                  value={input.overtimeHoursPerWeek}
                  onChange={(e) =>
                    updateField('overtimeHoursPerWeek', Math.max(0, Math.min(80, Number(e.target.value))))
                  }
                  className="w-full px-3 py-2 text-sm font-semibold text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="overtime-multiplier"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {t.inputs.overtimeMultiplier}
                  </label>
                  <span className="text-[11px] font-semibold text-[#059669] tabular-nums">
                    {fmtUSD(result.overtimeHourlyRate)}/h
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    id="overtime-multiplier"
                    type="number"
                    min={1.0}
                    max={3.0}
                    step={0.1}
                    value={input.overtimeMultiplier}
                    onChange={(e) =>
                      updateField(
                        'overtimeMultiplier',
                        Math.max(1.0, Math.min(3.0, Number(e.target.value)))
                      )
                    }
                    className="w-full px-3 py-2 text-sm font-semibold text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                  />
                  {[1.5, 2.0].map((mult) => (
                    <button
                      key={mult}
                      type="button"
                      onClick={() => updateField('overtimeMultiplier', mult)}
                      className={`px-2 py-2 text-xs font-semibold rounded-lg border tabular-nums shrink-0 cursor-pointer ${
                        input.overtimeMultiplier === mult
                          ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                          : 'bg-white text-slate-600 border-slate-300 hover:border-[#1E40AF]'
                      }`}
                    >
                      {mult}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200" />

          {/* Group 2: State, Filing Status & Pay Frequency */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-900">{t.inputs.taxAndSchedule}</h2>

            <div>
              <label htmlFor="state-select" className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.inputs.state}
              </label>
              <select
                id="state-select"
                value={input.stateCode}
                onChange={(e) => updateField('stateCode', e.target.value)}
                className="w-full px-3 py-2 text-sm font-medium text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF] cursor-pointer"
              >
                {STATE_TAX_RULES.map((rule) => (
                  <option key={rule.code} value={rule.code}>
                    {rule.code} — {rule.name} (
                    {rule.type === 'none'
                      ? '0%'
                      : rule.type === 'flat'
                        ? `${((rule.flatRate ?? 0) * 100).toFixed(2)}% flat`
                        : 'Progressive'}
                    )
                  </option>
                ))}
              </select>

              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="text-[11px] text-slate-500 me-1">{t.inputs.quickStates}:</span>
                {QUICK_STATE_CODES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => updateField('stateCode', code)}
                    className={`px-2 py-1 text-xs font-semibold rounded border transition-colors cursor-pointer ${
                      input.stateCode === code
                        ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-[#1E40AF]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.inputs.filingStatus}
              </span>
              <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    ['single', t.inputs.single],
                    ['married_joint', t.inputs.marriedJoint],
                    ['head_of_household', t.inputs.headOfHousehold],
                  ] as Array<[FilingStatus, string]>
                ).map(([status, label]) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => updateField('filingStatus', status)}
                    className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors truncate cursor-pointer ${
                      input.filingStatus === status
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title={label}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.inputs.payFrequency}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1 p-1 bg-slate-100 rounded-lg">
                {(
                  ['weekly', 'biweekly', 'semimonthly', 'monthly', 'annual'] as PayFrequency[]
                ).map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => updateField('payFrequency', freq)}
                    className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors truncate cursor-pointer ${
                      input.payFrequency === freq
                        ? 'bg-white text-[#1E40AF] font-semibold shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title={periodLabels[freq]}
                  >
                    {periodLabels[freq]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200" />

          {/* Group 3: Pre-Tax Deductions */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-slate-900">{t.inputs.preTaxDeductions}</h2>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="k401-val" className="text-xs font-semibold text-slate-700">
                  {t.inputs.k401Label}
                </label>
                <div className="inline-flex rounded-md border border-slate-300 overflow-hidden text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeInput({
                        ...input,
                        k401Mode: 'percent',
                        k401Value: input.k401Mode === 'percent' ? input.k401Value : 5,
                      })
                    }
                    className={`px-2 py-0.5 cursor-pointer ${
                      input.k401Mode === 'percent'
                        ? 'bg-[#1E40AF] text-white'
                        : 'bg-white text-slate-600'
                    }`}
                  >
                    %
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeInput({
                        ...input,
                        k401Mode: 'dollar',
                        k401Value:
                          input.k401Mode === 'dollar'
                            ? input.k401Value
                            : Math.round(full.annual401k),
                      })
                    }
                    className={`px-2 py-0.5 cursor-pointer ${
                      input.k401Mode === 'dollar'
                        ? 'bg-[#1E40AF] text-white'
                        : 'bg-white text-slate-600'
                    }`}
                  >
                    $ {t.inputs.annualUnit}
                  </button>
                </div>
              </div>
              <input
                id="k401-val"
                type="number"
                min={0}
                max={input.k401Mode === 'percent' ? 75 : 23500}
                step={input.k401Mode === 'percent' ? 0.5 : 100}
                value={input.k401Value}
                onChange={(e) => updateField('k401Value', Math.max(0, Number(e.target.value)))}
                className="w-full px-3 py-2 text-sm font-semibold text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="hsa-input" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.inputs.hsaLabel}
                </label>
                <input
                  id="hsa-input"
                  type="number"
                  min={0}
                  max={15000}
                  step={100}
                  value={input.hsaAnnual}
                  onChange={(e) => updateField('hsaAnnual', Math.max(0, Number(e.target.value)))}
                  className="w-full px-2.5 py-2 text-sm font-semibold text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <label htmlFor="fsa-input" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.inputs.fsaLabel}
                </label>
                <input
                  id="fsa-input"
                  type="number"
                  min={0}
                  max={10000}
                  step={100}
                  value={input.fsaAnnual}
                  onChange={(e) => updateField('fsaAnnual', Math.max(0, Number(e.target.value)))}
                  className="w-full px-2.5 py-2 text-sm font-semibold text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <label htmlFor="med-input" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.inputs.medicalLabel}
                </label>
                <input
                  id="med-input"
                  type="number"
                  min={0}
                  max={50000}
                  step={100}
                  value={input.medicalPreTaxAnnual}
                  onChange={(e) =>
                    updateField('medicalPreTaxAnnual', Math.max(0, Number(e.target.value)))
                  }
                  className="w-full px-2.5 py-2 text-sm font-semibold text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200" />

          {/* Local Notes & Reset */}
          <div className="space-y-3">
            <label htmlFor="scenario-notes" className="block text-xs font-semibold text-slate-700">
              {t.inputs.scenarioNotes}
            </label>
            <textarea
              id="scenario-notes"
              rows={2}
              value={notes}
              onChange={(e) => onChangeNotes(e.target.value)}
              placeholder={t.inputs.scenarioNotesPlaceholder}
              className="w-full px-3 py-2 text-xs text-slate-800 bg-[#F8FAFC] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
            />

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.inputs.resetPrefs}</span>
              </button>
              {resetFeedback && (
                <span className="text-xs font-medium text-[#059669]">{t.inputs.resetDone}</span>
              )}
              {importFeedback && (
                <span
                  className={`text-xs font-medium ${
                    importFeedback === 'ok' ? 'text-[#059669]' : 'text-[#D97706]'
                  }`}
                >
                  {importFeedback === 'ok' ? t.actions.importSuccess : t.actions.importError}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Right Outputs Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Social Security Cap Alert ($184,500) */}
          {full.hitsSocialSecurityCap && (
            <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 flex items-start gap-3 print-clean-card">
              <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-amber-950">{t.kpis.ssCapAlertTitle}</h3>
                <p className="text-xs text-amber-900 mt-1 leading-relaxed">
                  {t.kpis.ssCapAlertBody}
                </p>
              </div>
            </div>
          )}

          {/* Primary KPI Strip */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 print-clean-card">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-slate-200">
              {/* KPI 1: Net Take-Home Pay */}
              <div className="md:pe-6">
                <p className="text-xs font-semibold text-slate-500">
                  {t.kpis.netTakeHome} · {periodLabels[input.payFrequency]}
                </p>
                <p className="text-3xl font-extrabold text-[#059669] tracking-tight tabular-nums mt-1.5">
                  {fmtUSD(selectedPeriod.netPay)}
                </p>
                <div className="mt-2 space-y-1 text-xs text-slate-600 tabular-nums">
                  <p>
                    {t.kpis.annualNet}:{' '}
                    <span className="font-semibold text-slate-900">{fmtUSD0(full.annualNetPay)}</span>
                  </p>
                  {input.overtimeHoursPerWeek > 0 && (
                    <p className="text-[#059669] font-semibold">
                      {t.kpis.overtimeNetBoost}: +{fmtUSD(result.overtimeNetContributionSelectedPeriod)} (
                      +{fmtUSD0(result.overtimeNetContributionAnnual)}/yr)
                    </p>
                  )}
                </div>
              </div>

              {/* KPI 2: True Net Hourly Rate */}
              <div className="md:px-6">
                <p className="text-xs font-semibold text-slate-500">{t.kpis.trueNetHourly}</p>
                <p className="text-3xl font-extrabold text-[#1E40AF] tracking-tight tabular-nums mt-1.5">
                  {fmtUSD(result.trueNetHourlyRateWithOT)}
                  <span className="text-sm font-semibold text-slate-500">/hr</span>
                </p>
                <div className="mt-2 space-y-1 text-xs text-slate-600 tabular-nums">
                  <p>
                    {t.kpis.regularOnly}:{' '}
                    <span className="font-semibold text-slate-900">
                      {fmtUSD(result.trueNetHourlyRateRegularOnly)}/hr
                    </span>
                  </p>
                  <p>
                    {t.kpis.vsBaseGross}:{' '}
                    <span className="font-semibold text-slate-900">
                      {fmtUSD(result.effectiveGrossHourlyRate)}/hr
                    </span>
                  </p>
                </div>
              </div>

              {/* KPI 3: Overtime Keep & Effective Tax Rate */}
              <div className="md:ps-6">
                <p className="text-xs font-semibold text-slate-500">{t.kpis.overtimeKeepLabel}</p>
                <p className="text-3xl font-extrabold text-slate-900 tracking-tight tabular-nums mt-1.5">
                  {input.overtimeHoursPerWeek > 0
                    ? `${(result.overtimeKeepRatio * 100).toFixed(1)}%`
                    : '—'}
                </p>
                <div className="mt-2 space-y-1 text-xs text-slate-600 tabular-nums">
                  <p>
                    {t.kpis.overtimeGross}:{' '}
                    <span className="font-semibold text-slate-900">
                      {fmtUSD0(full.annualOvertimeGross)}/yr
                    </span>
                  </p>
                  <p>
                    {t.kpis.effectiveTaxRate}:{' '}
                    <span className="font-semibold text-[#D97706]">
                      {(result.effectiveTotalTaxRate * 100).toFixed(1)}%
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Detailed Gross vs Taxes & Deductions Ledger */}
            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h2 className="text-sm font-bold text-slate-900">{t.kpis.grossVsDeductions}</h2>
                <span className="text-xs text-slate-500 tabular-nums">
                  {full.stateRule.name} ({full.stateRule.code}) ·{' '}
                  {full.stateRule.type === 'none'
                    ? t.kpis.noStateTaxNote
                    : full.stateRule.type === 'flat'
                      ? `${((full.stateRule.flatRate ?? 0) * 100).toFixed(2)}%`
                      : 'Progressive'}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 text-xs">
                      <th className="py-2 text-start font-semibold">{t.table.period}</th>
                      <th className="py-2 text-end font-semibold">{periodLabels[input.payFrequency]}</th>
                      <th className="py-2 text-end font-semibold">{t.inputs.annual}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    <tr>
                      <td className="py-2 text-slate-700">{t.kpis.regularGross}</td>
                      <td className="py-2 text-end font-medium text-slate-900">
                        {fmtUSD(selectedPeriod.regularGross)}
                      </td>
                      <td className="py-2 text-end font-medium text-slate-900">
                        {fmtUSD(full.annualRegularGross)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 text-slate-700">
                        {t.kpis.overtimeGross} ({input.overtimeMultiplier}x)
                      </td>
                      <td className="py-2 text-end font-medium text-[#1E40AF]">
                        +{fmtUSD(selectedPeriod.overtimeGross)}
                      </td>
                      <td className="py-2 text-end font-medium text-[#1E40AF]">
                        +{fmtUSD(full.annualOvertimeGross)}
                      </td>
                    </tr>
                    <tr className="bg-slate-50/70 font-semibold">
                      <td className="py-2 text-slate-900">{t.kpis.totalGross}</td>
                      <td className="py-2 text-end text-slate-900">{fmtUSD(selectedPeriod.totalGross)}</td>
                      <td className="py-2 text-end text-slate-900">{fmtUSD(full.annualGross)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-slate-600">{t.kpis.preTaxTotal}</td>
                      <td className="py-2 text-end text-slate-700">
                        -{fmtUSD(selectedPeriod.preTaxDeductions)}
                      </td>
                      <td className="py-2 text-end text-slate-700">
                        -{fmtUSD(full.annualPreTaxDeductions)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 text-slate-600">{t.kpis.federalTax}</td>
                      <td className="py-2 text-end text-[#D97706]">-{fmtUSD(selectedPeriod.federalTax)}</td>
                      <td className="py-2 text-end text-[#D97706]">-{fmtUSD(full.annualFederalTax)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-slate-600">{t.kpis.socialSecurity}</td>
                      <td className="py-2 text-end text-[#D97706]">
                        -{fmtUSD(selectedPeriod.socialSecurity)}
                      </td>
                      <td className="py-2 text-end text-[#D97706]">
                        -{fmtUSD(full.annualSocialSecurity)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 text-slate-600">{t.kpis.medicare}</td>
                      <td className="py-2 text-end text-[#D97706]">-{fmtUSD(selectedPeriod.medicare)}</td>
                      <td className="py-2 text-end text-[#D97706]">-{fmtUSD(full.annualMedicare)}</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-slate-600">
                        {t.kpis.stateTax} ({input.stateCode})
                      </td>
                      <td className="py-2 text-end text-[#D97706]">-{fmtUSD(selectedPeriod.stateTax)}</td>
                      <td className="py-2 text-end text-[#D97706]">-{fmtUSD(full.annualStateTax)}</td>
                    </tr>
                    <tr className="bg-emerald-50/70 font-bold">
                      <td className="py-2.5 text-emerald-950">{t.kpis.netTakeHome}</td>
                      <td className="py-2.5 text-end text-[#059669]">{fmtUSD(selectedPeriod.netPay)}</td>
                      <td className="py-2.5 text-end text-[#059669]">{fmtUSD(full.annualNetPay)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Action Toolbar */}
            <div className="no-print mt-5 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyLink}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  copiedLink
                    ? 'bg-[#059669] text-white border-[#059669]'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-[#1E40AF] hover:text-[#1E40AF]'
                }`}
              >
                {copiedLink ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedLink ? t.actions.copiedLink : t.actions.copyLink}</span>
              </button>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                <span>{t.actions.shareWhatsApp}</span>
              </a>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.actions.exportCsv}</span>
              </button>

              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.actions.exportJson}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.actions.importJson}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportFile}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.actions.printReport}</span>
              </button>
            </div>
          </section>

          {/* Saved Browser Scenarios */}
          <section className="no-print bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <h3 className="text-sm font-bold text-slate-900">{t.actions.savedScenariosTitle}</h3>
              <form onSubmit={handleSave} className="flex items-center gap-2">
                <input
                  type="text"
                  value={scenarioName}
                  onChange={(e) => setScenarioName(e.target.value)}
                  placeholder={t.actions.scenarioNamePlaceholder}
                  className="px-3 py-1.5 text-xs bg-[#F8FAFC] border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:border-[#1E40AF] w-52 sm:w-60"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.actions.saveScenario}</span>
                </button>
              </form>
            </div>

            {scenarios.length === 0 ? (
              <p className="text-xs text-slate-500">{t.actions.emptyScenarios}</p>
            ) : (
              <div className="divide-y divide-slate-200 border-t border-slate-200">
                {scenarios.map((sc) => (
                  <div
                    key={sc.id}
                    className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate">{sc.name}</p>
                      <p className="text-slate-500 tabular-nums">
                        {sc.input.stateCode} · ${sc.input.hourlyRate}/h · {sc.input.regularHoursPerWeek}h +{' '}
                        {sc.input.overtimeHoursPerWeek}h OT ({sc.input.overtimeMultiplier}x) ·{' '}
                        {sc.input.weeksPerYear} wks
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onLoadScenario(sc)}
                        className="px-2.5 py-1 font-semibold text-[#1E40AF] border border-[#1E40AF]/30 rounded-md hover:bg-blue-50 transition-colors cursor-pointer"
                      >
                        {t.actions.loadScenario}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteScenario(sc.id)}
                        aria-label={t.actions.deleteScenario}
                        className="p-1.5 text-slate-500 hover:text-red-600 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Comparative SVG Bar Chart */}
      <PayBreakdownChart result={result} t={t} />

      {/* Pay Period Breakdown Table */}
      <section
        id="breakdown"
        className="bg-white border border-slate-200 rounded-xl p-6 print-clean-card print-break-inside-avoid"
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{t.table.title}</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{t.table.subtitle}</p>
          </div>
          {input.weeksPerYear !== DEFAULT_INPUT.weeksPerYear && (
            <span className="text-xs font-medium text-[#1E40AF] tabular-nums">
              {t.table.workedWeekNote}: {fmtUSD(result.workedWeekRow.netPay)} / wk ({input.weeksPerYear}{' '}
              wks/yr)
            </span>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 text-xs">
                <th className="py-2.5 pe-3 text-start font-semibold">{t.table.period}</th>
                <th className="py-2.5 px-2 text-end font-semibold">{t.table.regularGross}</th>
                <th className="py-2.5 px-2 text-end font-semibold">{t.table.overtimeGross}</th>
                <th className="py-2.5 px-2 text-end font-semibold">{t.table.totalGross}</th>
                <th className="py-2.5 px-2 text-end font-semibold">{t.table.preTax}</th>
                <th className="py-2.5 px-2 text-end font-semibold">{t.table.federal}</th>
                <th className="py-2.5 px-2 text-end font-semibold">{t.table.fica}</th>
                <th className="py-2.5 px-2 text-end font-semibold">{t.table.state}</th>
                <th className="py-2.5 ps-2 text-end font-semibold text-[#059669]">{t.table.netPay}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {result.periods.map((row) => {
                const isSelected = row.period === input.payFrequency;
                return (
                  <tr
                    key={row.period}
                    className={
                      isSelected ? 'bg-blue-50/70 font-semibold' : 'hover:bg-slate-50/70 transition-colors'
                    }
                  >
                    <td className="py-3 pe-3 text-start text-slate-900 whitespace-nowrap">
                      {periodLabels[row.period]}
                    </td>
                    <td className="py-3 px-2 text-end text-slate-700">{fmtUSD(row.regularGross)}</td>
                    <td className="py-3 px-2 text-end text-[#1E40AF]">{fmtUSD(row.overtimeGross)}</td>
                    <td className="py-3 px-2 text-end font-medium text-slate-900">
                      {fmtUSD(row.totalGross)}
                    </td>
                    <td className="py-3 px-2 text-end text-slate-600">
                      -{fmtUSD(row.preTaxDeductions)}
                    </td>
                    <td className="py-3 px-2 text-end text-[#D97706]">-{fmtUSD(row.federalTax)}</td>
                    <td className="py-3 px-2 text-end text-[#D97706]">
                      -{fmtUSD(row.socialSecurity + row.medicare)}
                    </td>
                    <td className="py-3 px-2 text-end text-[#D97706]">-{fmtUSD(row.stateTax)}</td>
                    <td className="py-3 ps-2 text-end font-bold text-[#059669]">
                      {fmtUSD(row.netPay)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Static / Deterministic Pipeline SVG Schematic */}
      <HourlyPayCueSvg result={result} t={t} />
    </div>
  );
};
