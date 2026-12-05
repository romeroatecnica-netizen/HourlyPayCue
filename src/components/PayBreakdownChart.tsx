import React from 'react';
import { HourlyPayCalculationResult } from '../utils/hourlyPayEngine';
import { TranslationBundle } from '../i18n/translations';

interface PayBreakdownChartProps {
  result: HourlyPayCalculationResult;
  t: TranslationBundle;
}

const fmtCurrency = (v: number) =>
  '$' + Math.round(v).toLocaleString('en-US');

export const PayBreakdownChart: React.FC<PayBreakdownChartProps> = ({ result, t }) => {
  const { full } = result;
  const total = Math.max(full.annualGross, 1);

  const regPct = (full.annualRegularGross / total) * 100;
  const otPct = (full.annualOvertimeGross / total) * 100;

  const netPct = (full.annualNetPay / total) * 100;
  const fedPct = (full.annualFederalTax / total) * 100;
  const ficaPct = (full.annualFicaTotal / total) * 100;
  const statePct = (full.annualStateTax / total) * 100;
  const preTaxPct = (full.annualPreTaxDeductions / total) * 100;

  const barWidth = 640;

  const regW = (regPct / 100) * barWidth;
  const otW = (otPct / 100) * barWidth;

  const netW = (netPct / 100) * barWidth;
  const fedW = (fedPct / 100) * barWidth;
  const ficaW = (ficaPct / 100) * barWidth;
  const stateW = (statePct / 100) * barWidth;
  const preTaxW = Math.max(0, barWidth - netW - fedW - ficaW - stateW);

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 print-clean-card print-break-inside-avoid">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-slate-900">{t.charts.comparisonTitle}</h3>
        <p className="text-sm text-slate-500 mt-0.5">{t.charts.comparisonSubtitle}</p>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 680 170"
          className="w-full min-w-[520px] h-auto"
          role="img"
          aria-label={t.charts.comparisonTitle}
        >
          {/* Row 1: Regular vs Overtime Gross */}
          <text x="20" y="24" fontSize="12" fontWeight="600" fill="#334155">
            {t.kpis.totalGross}: {fmtCurrency(full.annualGross)}
          </text>
          <text
            x="660"
            y="24"
            textAnchor="end"
            fontSize="12"
            fontWeight="500"
            fill="#475569"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {regPct.toFixed(1)}% {t.charts.regularPay} · {otPct.toFixed(1)}% {t.charts.overtimePay}
          </text>

          <rect x="20" y="34" width={barWidth} height="34" rx="6" fill="#E2E8F0" />
          <rect x="20" y="34" width={regW} height="34" rx="6" fill="#1E40AF" />
          {otW > 0.5 && (
            <rect
              x={20 + regW}
              y="34"
              width={otW}
              height="34"
              rx={regW < 1 ? 6 : 0}
              fill="#3B82F6"
            />
          )}

          {/* Row 2: Net Take-Home vs Taxes & Pre-Tax */}
          <text x="20" y="102" fontSize="12" fontWeight="600" fill="#334155">
            {t.charts.netTakeHome} vs. {t.charts.taxesAndDeductions}
          </text>
          <text
            x="660"
            y="102"
            textAnchor="end"
            fontSize="12"
            fontWeight="600"
            fill="#059669"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {netPct.toFixed(1)}% {t.charts.netTakeHome} ({fmtCurrency(full.annualNetPay)})
          </text>

          <rect x="20" y="112" width={barWidth} height="34" rx="6" fill="#E2E8F0" />
          {netW > 0.5 && <rect x="20" y="112" width={netW} height="34" rx="6" fill="#059669" />}
          {fedW > 0.5 && <rect x={20 + netW} y="112" width={fedW} height="34" fill="#D97706" />}
          {ficaW > 0.5 && (
            <rect x={20 + netW + fedW} y="112" width={ficaW} height="34" fill="#F59E0B" />
          )}
          {stateW > 0.5 && (
            <rect
              x={20 + netW + fedW + ficaW}
              y="112"
              width={stateW}
              height="34"
              fill="#B45309"
            />
          )}
          {preTaxW > 0.5 && (
            <rect
              x={20 + netW + fedW + ficaW + stateW}
              y="112"
              width={preTaxW}
              height="34"
              fill="#64748B"
            />
          )}
        </svg>
      </div>

      {/* Clean tabular legend */}
      <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#1E40AF] shrink-0" />
            <span className="truncate">{t.charts.regularPay}</span>
          </div>
          <span className="font-semibold text-slate-900 tabular-nums">
            {fmtCurrency(full.annualRegularGross)} ({regPct.toFixed(1)}%)
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#3B82F6] shrink-0" />
            <span className="truncate">{t.charts.overtimePay}</span>
          </div>
          <span className="font-semibold text-slate-900 tabular-nums">
            {fmtCurrency(full.annualOvertimeGross)} ({otPct.toFixed(1)}%)
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#059669] shrink-0" />
            <span className="truncate">{t.charts.netTakeHome}</span>
          </div>
          <span className="font-semibold text-[#059669] tabular-nums">
            {fmtCurrency(full.annualNetPay)} ({netPct.toFixed(1)}%)
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#D97706] shrink-0" />
            <span className="truncate">{t.table.federal}</span>
          </div>
          <span className="font-semibold text-slate-900 tabular-nums">
            {fmtCurrency(full.annualFederalTax)} ({fedPct.toFixed(1)}%)
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#F59E0B] shrink-0" />
            <span className="truncate">{t.table.fica} + {t.table.state}</span>
          </div>
          <span className="font-semibold text-slate-900 tabular-nums">
            {fmtCurrency(full.annualFicaTotal + full.annualStateTax)} ({(ficaPct + statePct).toFixed(1)}%)
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#64748B] shrink-0" />
            <span className="truncate">{t.table.preTax}</span>
          </div>
          <span className="font-semibold text-slate-900 tabular-nums">
            {fmtCurrency(full.annualPreTaxDeductions)} ({preTaxPct.toFixed(1)}%)
          </span>
        </div>
      </div>
    </section>
  );
};
