import {
  calculateStateIncomeTax,
  computeProgressiveTax,
  FilingStatus,
  STATE_TAX_MAP,
  StateTaxRule,
  TaxBracket,
} from './stateTaxData';

export type PayFrequency = 'weekly' | 'biweekly' | 'semimonthly' | 'monthly' | 'annual';
export type K401Mode = 'percent' | 'dollar';

export interface HourlyPayInput {
  hourlyRate: number;
  regularHoursPerWeek: number;
  weeksPerYear: number;
  overtimeHoursPerWeek: number;
  overtimeMultiplier: number;
  stateCode: string;
  filingStatus: FilingStatus;
  payFrequency: PayFrequency;
  k401Mode: K401Mode;
  k401Value: number;
  hsaAnnual: number;
  fsaAnnual: number;
  medicalPreTaxAnnual: number;
}

export interface PresetScenario {
  id: string;
  labelKey: 'shiftWorker' | 'healthcareTech' | 'retailHospitality' | 'highHoursSpecialist';
  summary: string;
  input: HourlyPayInput;
}

export const SOCIAL_SECURITY_RATE = 0.062;
export const SOCIAL_SECURITY_WAGE_CAP = 184500;
export const MEDICARE_RATE = 0.0145;
export const ADDITIONAL_MEDICARE_RATE = 0.009;
export const ADDITIONAL_MEDICARE_THRESHOLD: Record<FilingStatus, number> = {
  single: 200000,
  married_joint: 250000,
  head_of_household: 200000,
};

export const FEDERAL_STANDARD_DEDUCTION: Record<FilingStatus, number> = {
  single: 16100,
  married_joint: 32200,
  head_of_household: 24150,
};

export const FEDERAL_BRACKETS: Record<FilingStatus, TaxBracket[]> = {
  single: [
    { upTo: 12400, rate: 0.10 },
    { upTo: 50400, rate: 0.12 },
    { upTo: 105700, rate: 0.22 },
    { upTo: 201775, rate: 0.24 },
    { upTo: 256225, rate: 0.32 },
    { upTo: 640600, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
  married_joint: [
    { upTo: 24800, rate: 0.10 },
    { upTo: 100800, rate: 0.12 },
    { upTo: 211400, rate: 0.22 },
    { upTo: 403550, rate: 0.24 },
    { upTo: 512450, rate: 0.32 },
    { upTo: 768700, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
  head_of_household: [
    { upTo: 17700, rate: 0.10 },
    { upTo: 67450, rate: 0.12 },
    { upTo: 105700, rate: 0.22 },
    { upTo: 201750, rate: 0.24 },
    { upTo: 256200, rate: 0.32 },
    { upTo: 640600, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
};

export const DEFAULT_INPUT: HourlyPayInput = {
  hourlyRate: 26,
  regularHoursPerWeek: 40,
  weeksPerYear: 52,
  overtimeHoursPerWeek: 6,
  overtimeMultiplier: 1.5,
  stateCode: 'TX',
  filingStatus: 'single',
  payFrequency: 'biweekly',
  k401Mode: 'percent',
  k401Value: 5,
  hsaAnnual: 1200,
  fsaAnnual: 0,
  medicalPreTaxAnnual: 1800,
};

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: 'shift-worker',
    labelKey: 'shiftWorker',
    summary: '$26/h · 40h + 6h OT @ 1.5x · TX',
    input: {
      hourlyRate: 26,
      regularHoursPerWeek: 40,
      weeksPerYear: 52,
      overtimeHoursPerWeek: 6,
      overtimeMultiplier: 1.5,
      stateCode: 'TX',
      filingStatus: 'single',
      payFrequency: 'biweekly',
      k401Mode: 'percent',
      k401Value: 5,
      hsaAnnual: 1200,
      fsaAnnual: 0,
      medicalPreTaxAnnual: 1800,
    },
  },
  {
    id: 'healthcare-tech',
    labelKey: 'healthcareTech',
    summary: '$48/h · 37.5h · 50 wks · CA',
    input: {
      hourlyRate: 48,
      regularHoursPerWeek: 37.5,
      weeksPerYear: 50,
      overtimeHoursPerWeek: 0,
      overtimeMultiplier: 1.5,
      stateCode: 'CA',
      filingStatus: 'single',
      payFrequency: 'biweekly',
      k401Mode: 'percent',
      k401Value: 8,
      hsaAnnual: 2400,
      fsaAnnual: 0,
      medicalPreTaxAnnual: 2400,
    },
  },
  {
    id: 'retail-hospitality',
    labelKey: 'retailHospitality',
    summary: '$21/h · 32h + 4h OT · FL',
    input: {
      hourlyRate: 21,
      regularHoursPerWeek: 32,
      weeksPerYear: 52,
      overtimeHoursPerWeek: 4,
      overtimeMultiplier: 1.5,
      stateCode: 'FL',
      filingStatus: 'head_of_household',
      payFrequency: 'weekly',
      k401Mode: 'percent',
      k401Value: 3,
      hsaAnnual: 0,
      fsaAnnual: 0,
      medicalPreTaxAnnual: 1200,
    },
  },
  {
    id: 'high-hours-specialist',
    labelKey: 'highHoursSpecialist',
    summary: '$65/h · 40h + 10h OT · NY',
    input: {
      hourlyRate: 65,
      regularHoursPerWeek: 40,
      weeksPerYear: 52,
      overtimeHoursPerWeek: 10,
      overtimeMultiplier: 1.5,
      stateCode: 'NY',
      filingStatus: 'married_joint',
      payFrequency: 'semimonthly',
      k401Mode: 'percent',
      k401Value: 10,
      hsaAnnual: 3600,
      fsaAnnual: 1000,
      medicalPreTaxAnnual: 3200,
    },
  },
];

export const PAY_FREQUENCY_DIVISORS: Record<PayFrequency, number> = {
  weekly: 52,
  biweekly: 26,
  semimonthly: 24,
  monthly: 12,
  annual: 1,
};

export interface PeriodRow {
  period: PayFrequency;
  divisor: number;
  regularGross: number;
  overtimeGross: number;
  totalGross: number;
  preTaxDeductions: number;
  federalTax: number;
  socialSecurity: number;
  medicare: number;
  stateTax: number;
  totalTaxes: number;
  netPay: number;
}

export interface CoreCalculation {
  annualRegularHours: number;
  annualOvertimeHours: number;
  annualTotalHours: number;
  annualRegularGross: number;
  annualOvertimeGross: number;
  annualGross: number;
  annual401k: number;
  annualHsa: number;
  annualFsa: number;
  annualMedicalPreTax: number;
  annualPreTaxDeductions: number;
  annualFederalTax: number;
  annualSocialSecurity: number;
  annualMedicare: number;
  annualAdditionalMedicare: number;
  annualFicaTotal: number;
  annualStateTax: number;
  annualTotalTaxes: number;
  annualNetPay: number;
  stateRule: StateTaxRule;
  hitsSocialSecurityCap: boolean;
  socialSecurityCapExcess: number;
}

export interface HourlyPayCalculationResult {
  sanitizedInput: HourlyPayInput;
  full: CoreCalculation;
  regularOnly: CoreCalculation;
  overtimeHourlyRate: number;
  effectiveGrossHourlyRate: number;
  trueNetHourlyRateWithOT: number;
  trueNetHourlyRateRegularOnly: number;
  overtimeNetContributionAnnual: number;
  overtimeNetContributionSelectedPeriod: number;
  overtimeTaxesAndDeductionsAnnual: number;
  overtimeKeepRatio: number;
  effectiveTotalTaxRate: number;
  selectedPeriod: PeriodRow;
  workedWeekRow: PeriodRow;
  periods: PeriodRow[];
}

export function sanitizeHourlyInput(raw: Partial<HourlyPayInput>): HourlyPayInput {
  const clamp = (val: unknown, fallback: number, min: number, max: number) => {
    const n = typeof val === 'number' && Number.isFinite(val) ? val : Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  };

  const stateCode =
    typeof raw.stateCode === 'string' && STATE_TAX_MAP[raw.stateCode.toUpperCase()]
      ? raw.stateCode.toUpperCase()
      : DEFAULT_INPUT.stateCode;

  const filingStatus: FilingStatus =
    raw.filingStatus === 'single' ||
    raw.filingStatus === 'married_joint' ||
    raw.filingStatus === 'head_of_household'
      ? raw.filingStatus
      : DEFAULT_INPUT.filingStatus;

  const payFrequency: PayFrequency =
    raw.payFrequency === 'weekly' ||
    raw.payFrequency === 'biweekly' ||
    raw.payFrequency === 'semimonthly' ||
    raw.payFrequency === 'monthly' ||
    raw.payFrequency === 'annual'
      ? raw.payFrequency
      : DEFAULT_INPUT.payFrequency;

  const k401Mode: K401Mode =
    raw.k401Mode === 'percent' || raw.k401Mode === 'dollar' ? raw.k401Mode : DEFAULT_INPUT.k401Mode;

  return {
    hourlyRate: clamp(raw.hourlyRate, DEFAULT_INPUT.hourlyRate, 0, 5000),
    regularHoursPerWeek: clamp(raw.regularHoursPerWeek, DEFAULT_INPUT.regularHoursPerWeek, 0, 80),
    weeksPerYear: clamp(raw.weeksPerYear, DEFAULT_INPUT.weeksPerYear, 1, 52),
    overtimeHoursPerWeek: clamp(raw.overtimeHoursPerWeek, DEFAULT_INPUT.overtimeHoursPerWeek, 0, 80),
    overtimeMultiplier: clamp(raw.overtimeMultiplier, DEFAULT_INPUT.overtimeMultiplier, 1.0, 3.0),
    stateCode,
    filingStatus,
    payFrequency,
    k401Mode,
    k401Value: clamp(raw.k401Value, DEFAULT_INPUT.k401Value, 0, k401Mode === 'percent' ? 75 : 23500),
    hsaAnnual: clamp(raw.hsaAnnual, DEFAULT_INPUT.hsaAnnual, 0, 15000),
    fsaAnnual: clamp(raw.fsaAnnual, DEFAULT_INPUT.fsaAnnual, 0, 10000),
    medicalPreTaxAnnual: clamp(raw.medicalPreTaxAnnual, DEFAULT_INPUT.medicalPreTaxAnnual, 0, 50000),
  };
}

function runCoreModel(input: HourlyPayInput): CoreCalculation {
  const annualRegularHours = input.regularHoursPerWeek * input.weeksPerYear;
  const annualOvertimeHours = input.overtimeHoursPerWeek * input.weeksPerYear;
  const annualTotalHours = annualRegularHours + annualOvertimeHours;

  const annualRegularGross = annualRegularHours * input.hourlyRate;
  const annualOvertimeGross = annualOvertimeHours * input.hourlyRate * input.overtimeMultiplier;
  const annualGross = annualRegularGross + annualOvertimeGross;

  const raw401k =
    input.k401Mode === 'percent' ? annualGross * (input.k401Value / 100) : input.k401Value;
  const annual401k = Math.min(annualGross, Math.min(23500, Math.max(0, raw401k)));

  const remainingAfter401k = Math.max(0, annualGross - annual401k);
  const annualMedicalPreTax = Math.min(remainingAfter401k, Math.max(0, input.medicalPreTaxAnnual));
  const annualHsa = Math.min(
    Math.max(0, remainingAfter401k - annualMedicalPreTax),
    Math.max(0, input.hsaAnnual)
  );
  const annualFsa = Math.min(
    Math.max(0, remainingAfter401k - annualMedicalPreTax - annualHsa),
    Math.max(0, input.fsaAnnual)
  );

  const annualPreTaxDeductions = annual401k + annualMedicalPreTax + annualHsa + annualFsa;

  // Section 125 deductions (medical, HSA, FSA) reduce FICA wages; 401(k) does not.
  const section125Total = annualMedicalPreTax + annualHsa + annualFsa;
  const ficaWages = Math.max(0, annualGross - section125Total);

  const ssTaxableWages = Math.min(ficaWages, SOCIAL_SECURITY_WAGE_CAP);
  const hitsSocialSecurityCap = ficaWages > SOCIAL_SECURITY_WAGE_CAP;
  const socialSecurityCapExcess = Math.max(0, ficaWages - SOCIAL_SECURITY_WAGE_CAP);

  const annualSocialSecurity = ssTaxableWages * SOCIAL_SECURITY_RATE;
  const baseMedicare = ficaWages * MEDICARE_RATE;
  const addlThreshold = ADDITIONAL_MEDICARE_THRESHOLD[input.filingStatus];
  const annualAdditionalMedicare =
    ficaWages > addlThreshold ? (ficaWages - addlThreshold) * ADDITIONAL_MEDICARE_RATE : 0;
  const annualMedicare = baseMedicare + annualAdditionalMedicare;
  const annualFicaTotal = annualSocialSecurity + annualMedicare;

  const federalAgi = Math.max(0, annualGross - annualPreTaxDeductions);
  const federalTaxable = Math.max(0, federalAgi - FEDERAL_STANDARD_DEDUCTION[input.filingStatus]);
  const annualFederalTax = computeProgressiveTax(
    federalTaxable,
    FEDERAL_BRACKETS[input.filingStatus]
  );

  const { tax: annualStateTax, rule: stateRule } = calculateStateIncomeTax(
    federalAgi,
    input.stateCode,
    input.filingStatus
  );

  const annualTotalTaxes = annualFederalTax + annualFicaTotal + annualStateTax;
  const annualNetPay = Math.max(0, annualGross - annualPreTaxDeductions - annualTotalTaxes);

  return {
    annualRegularHours,
    annualOvertimeHours,
    annualTotalHours,
    annualRegularGross,
    annualOvertimeGross,
    annualGross,
    annual401k,
    annualHsa,
    annualFsa,
    annualMedicalPreTax,
    annualPreTaxDeductions,
    annualFederalTax,
    annualSocialSecurity,
    annualMedicare,
    annualAdditionalMedicare,
    annualFicaTotal,
    annualStateTax,
    annualTotalTaxes,
    annualNetPay,
    stateRule,
    hitsSocialSecurityCap,
    socialSecurityCapExcess,
  };
}

function toPeriodRow(core: CoreCalculation, period: PayFrequency, divisor: number): PeriodRow {
  const d = divisor > 0 ? divisor : 1;
  return {
    period,
    divisor: d,
    regularGross: core.annualRegularGross / d,
    overtimeGross: core.annualOvertimeGross / d,
    totalGross: core.annualGross / d,
    preTaxDeductions: core.annualPreTaxDeductions / d,
    federalTax: core.annualFederalTax / d,
    socialSecurity: core.annualSocialSecurity / d,
    medicare: core.annualMedicare / d,
    stateTax: core.annualStateTax / d,
    totalTaxes: core.annualTotalTaxes / d,
    netPay: core.annualNetPay / d,
  };
}

export function calculateHourlyPay(rawInput: Partial<HourlyPayInput>): HourlyPayCalculationResult {
  const sanitizedInput = sanitizeHourlyInput(rawInput);
  const full = runCoreModel(sanitizedInput);
  const regularOnly = runCoreModel({
    ...sanitizedInput,
    overtimeHoursPerWeek: 0,
  });

  const overtimeHourlyRate = sanitizedInput.hourlyRate * sanitizedInput.overtimeMultiplier;
  const effectiveGrossHourlyRate =
    full.annualTotalHours > 0 ? full.annualGross / full.annualTotalHours : 0;

  const trueNetHourlyRateWithOT =
    full.annualTotalHours > 0 ? full.annualNetPay / full.annualTotalHours : 0;
  const trueNetHourlyRateRegularOnly =
    regularOnly.annualTotalHours > 0 ? regularOnly.annualNetPay / regularOnly.annualTotalHours : 0;

  const overtimeNetContributionAnnual = Math.max(0, full.annualNetPay - regularOnly.annualNetPay);
  const overtimeTaxesAndDeductionsAnnual = Math.max(
    0,
    full.annualOvertimeGross - overtimeNetContributionAnnual
  );
  const overtimeKeepRatio =
    full.annualOvertimeGross > 0 ? overtimeNetContributionAnnual / full.annualOvertimeGross : 0;

  const effectiveTotalTaxRate = full.annualGross > 0 ? full.annualTotalTaxes / full.annualGross : 0;

  const periods: PeriodRow[] = (
    ['weekly', 'biweekly', 'semimonthly', 'monthly', 'annual'] as PayFrequency[]
  ).map((period) => toPeriodRow(full, period, PAY_FREQUENCY_DIVISORS[period]));

  const selectedDivisor = PAY_FREQUENCY_DIVISORS[sanitizedInput.payFrequency];
  const selectedPeriod = toPeriodRow(full, sanitizedInput.payFrequency, selectedDivisor);
  const workedWeekRow = toPeriodRow(full, 'weekly', sanitizedInput.weeksPerYear);
  const overtimeNetContributionSelectedPeriod = overtimeNetContributionAnnual / selectedDivisor;

  return {
    sanitizedInput,
    full,
    regularOnly,
    overtimeHourlyRate,
    effectiveGrossHourlyRate,
    trueNetHourlyRateWithOT,
    trueNetHourlyRateRegularOnly,
    overtimeNetContributionAnnual,
    overtimeNetContributionSelectedPeriod,
    overtimeTaxesAndDeductionsAnnual,
    overtimeKeepRatio,
    effectiveTotalTaxRate,
    selectedPeriod,
    workedWeekRow,
    periods,
  };
}
