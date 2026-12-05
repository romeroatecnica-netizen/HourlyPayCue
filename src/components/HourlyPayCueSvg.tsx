import React from 'react';
import { HourlyPayCalculationResult } from '../utils/hourlyPayEngine';
import { TranslationBundle } from '../i18n/translations';

interface HourlyPayCueSvgProps {
  result: HourlyPayCalculationResult;
  t: TranslationBundle;
}

const fmtCurrency = (v: number) =>
  '$' + Math.round(v).toLocaleString('en-US');

export const HourlyPayCueSvg: React.FC<HourlyPayCueSvgProps> = ({ result, t }) => {
  const { sanitizedInput, full, trueNetHourlyRateWithOT } = result;
  const otRate = sanitizedInput.hourlyRate * sanitizedInput.overtimeMultiplier;

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 print-clean-card print-break-inside-avoid">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-slate-900">{t.charts.schemaTitle}</h3>
        <p className="text-sm text-slate-500 mt-0.5">{t.charts.schemaSubtitle}</p>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 920 156"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-label={t.charts.schemaTitle}
        >
          {/* Connector lines */}
          <line x1="168" y1="78" x2="196" y2="78" stroke="#CBD5E1" strokeWidth="2" />
          <polygon points="196,73 206,78 196,83" fill="#94A3B8" />

          <line x1="354" y1="78" x2="382" y2="78" stroke="#CBD5E1" strokeWidth="2" />
          <polygon points="382,73 392,78 382,83" fill="#94A3B8" />

          <line x1="540" y1="78" x2="568" y2="78" stroke="#CBD5E1" strokeWidth="2" />
          <polygon points="568,73 578,78 568,83" fill="#94A3B8" />

          <line x1="726" y1="78" x2="754" y2="78" stroke="#CBD5E1" strokeWidth="2" />
          <polygon points="754,73 764,78 754,83" fill="#059669" />

          {/* Step 1: Hourly + OT */}
          <rect x="8" y="24" width="160" height="108" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="22" y="48" fontSize="11" fontWeight="600" fill="#475569">
            {t.charts.stepHourly}
          </text>
          <text x="22" y="78" fontSize="18" fontWeight="700" fill="#1E40AF" style={{ fontVariantNumeric: 'tabular-nums' }}>
            ${sanitizedInput.hourlyRate.toFixed(2)}/h
          </text>
          <text x="22" y="100" fontSize="11" fill="#64748B" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {sanitizedInput.regularHoursPerWeek}h + {sanitizedInput.overtimeHoursPerWeek}h @ ${otRate.toFixed(2)}
          </text>
          <text x="22" y="118" fontSize="11" fill="#64748B" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {sanitizedInput.weeksPerYear} wks/yr
          </text>

          {/* Step 2: Annual Gross */}
          <rect x="206" y="24" width="148" height="108" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="220" y="48" fontSize="11" fontWeight="600" fill="#475569">
            {t.charts.stepGross}
          </text>
          <text x="220" y="78" fontSize="18" fontWeight="700" fill="#0F172A" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {fmtCurrency(full.annualGross)}
          </text>
          <text x="220" y="100" fontSize="11" fill="#1E40AF" style={{ fontVariantNumeric: 'tabular-nums' }}>
            Reg: {fmtCurrency(full.annualRegularGross)}
          </text>
          <text x="220" y="118" fontSize="11" fill="#059669" style={{ fontVariantNumeric: 'tabular-nums' }}>
            OT: +{fmtCurrency(full.annualOvertimeGross)}
          </text>

          {/* Step 3: Pre-Tax */}
          <rect x="392" y="24" width="148" height="108" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="406" y="48" fontSize="11" fontWeight="600" fill="#475569">
            {t.charts.stepPreTax}
          </text>
          <text x="406" y="78" fontSize="18" fontWeight="700" fill="#D97706" style={{ fontVariantNumeric: 'tabular-nums' }}>
            -{fmtCurrency(full.annualPreTaxDeductions)}
          </text>
          <text x="406" y="100" fontSize="11" fill="#64748B" style={{ fontVariantNumeric: 'tabular-nums' }}>
            401k: {fmtCurrency(full.annual401k)}
          </text>
          <text x="406" y="118" fontSize="11" fill="#64748B" style={{ fontVariantNumeric: 'tabular-nums' }}>
            Sec.125: {fmtCurrency(full.annualHsa + full.annualFsa + full.annualMedicalPreTax)}
          </text>

          {/* Step 4: Taxes */}
          <rect x="578" y="24" width="148" height="108" rx="10" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="1.5" />
          <text x="592" y="48" fontSize="11" fontWeight="600" fill="#92400E">
            {t.charts.stepTaxes}
          </text>
          <text x="592" y="78" fontSize="18" fontWeight="700" fill="#D97706" style={{ fontVariantNumeric: 'tabular-nums' }}>
            -{fmtCurrency(full.annualTotalTaxes)}
          </text>
          <text x="592" y="100" fontSize="11" fill="#78350F" style={{ fontVariantNumeric: 'tabular-nums' }}>
            Fed: {fmtCurrency(full.annualFederalTax)}
          </text>
          <text x="592" y="118" fontSize="11" fill="#78350F" style={{ fontVariantNumeric: 'tabular-nums' }}>
            FICA+St: {fmtCurrency(full.annualFicaTotal + full.annualStateTax)}
          </text>

          {/* Step 5: True Net */}
          <rect x="764" y="24" width="148" height="108" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.75" />
          <text x="778" y="48" fontSize="11" fontWeight="600" fill="#065F46">
            {t.charts.stepNet}
          </text>
          <text x="778" y="78" fontSize="18" fontWeight="800" fill="#059669" style={{ fontVariantNumeric: 'tabular-nums' }}>
            ${trueNetHourlyRateWithOT.toFixed(2)}/h
          </text>
          <text x="778" y="100" fontSize="11" fontWeight="600" fill="#047857" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {fmtCurrency(full.annualNetPay)}/yr
          </text>
          <text x="778" y="118" fontSize="11" fill="#065F46" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {full.annualTotalHours.toLocaleString('en-US')} hrs/yr
          </text>
        </svg>
      </div>
    </section>
  );
};
