export type FilingStatus = 'single' | 'married_joint' | 'head_of_household';

export interface TaxBracket {
  upTo: number;
  rate: number;
}

export interface StateTaxRule {
  code: string;
  name: string;
  type: 'none' | 'flat' | 'progressive';
  flatRate?: number;
  standardDeduction?: Record<FilingStatus, number>;
  bracketsSingle?: TaxBracket[];
  bracketsMarried?: TaxBracket[];
  notes?: string;
}

export const QUICK_STATE_CODES = ['TX', 'CA', 'FL', 'NY', 'WA', 'IL', 'PA', 'NC'] as const;

export const STATE_TAX_RULES: StateTaxRule[] = [
  { code: 'AL', name: 'Alabama', type: 'progressive', standardDeduction: { single: 3000, married_joint: 8500, head_of_household: 5200 }, bracketsSingle: [{ upTo: 500, rate: 0.02 }, { upTo: 3000, rate: 0.04 }, { upTo: Infinity, rate: 0.05 }], bracketsMarried: [{ upTo: 1000, rate: 0.02 }, { upTo: 6000, rate: 0.04 }, { upTo: Infinity, rate: 0.05 }] },
  { code: 'AK', name: 'Alaska', type: 'none', notes: 'No state income tax on wages' },
  { code: 'AZ', name: 'Arizona', type: 'flat', flatRate: 0.025, standardDeduction: { single: 15000, married_joint: 30000, head_of_household: 22500 } },
  { code: 'AR', name: 'Arkansas', type: 'progressive', standardDeduction: { single: 2410, married_joint: 4820, head_of_household: 2410 }, bracketsSingle: [{ upTo: 4500, rate: 0.02 }, { upTo: 9000, rate: 0.03 }, { upTo: Infinity, rate: 0.039 }] },
  { code: 'CA', name: 'California', type: 'progressive', standardDeduction: { single: 5540, married_joint: 11080, head_of_household: 11080 }, bracketsSingle: [{ upTo: 10756, rate: 0.01 }, { upTo: 25499, rate: 0.02 }, { upTo: 40245, rate: 0.04 }, { upTo: 55866, rate: 0.06 }, { upTo: 70606, rate: 0.08 }, { upTo: 360659, rate: 0.093 }, { upTo: 432787, rate: 0.103 }, { upTo: 721314, rate: 0.113 }, { upTo: Infinity, rate: 0.123 }] },
  { code: 'CO', name: 'Colorado', type: 'flat', flatRate: 0.044, standardDeduction: { single: 15000, married_joint: 30000, head_of_household: 22500 } },
  { code: 'CT', name: 'Connecticut', type: 'progressive', standardDeduction: { single: 0, married_joint: 0, head_of_household: 0 }, bracketsSingle: [{ upTo: 10000, rate: 0.02 }, { upTo: 50000, rate: 0.045 }, { upTo: 100000, rate: 0.055 }, { upTo: 200000, rate: 0.06 }, { upTo: 250000, rate: 0.065 }, { upTo: 500000, rate: 0.069 }, { upTo: Infinity, rate: 0.0699 }], bracketsMarried: [{ upTo: 20000, rate: 0.02 }, { upTo: 100000, rate: 0.045 }, { upTo: 200000, rate: 0.055 }, { upTo: 400000, rate: 0.06 }, { upTo: 500000, rate: 0.065 }, { upTo: 1000000, rate: 0.069 }, { upTo: Infinity, rate: 0.0699 }] },
  { code: 'DE', name: 'Delaware', type: 'progressive', standardDeduction: { single: 3250, married_joint: 6500, head_of_household: 3250 }, bracketsSingle: [{ upTo: 2000, rate: 0 }, { upTo: 5000, rate: 0.022 }, { upTo: 10000, rate: 0.039 }, { upTo: 20000, rate: 0.048 }, { upTo: 25000, rate: 0.052 }, { upTo: 60000, rate: 0.0555 }, { upTo: Infinity, rate: 0.066 }] },
  { code: 'DC', name: 'District of Columbia', type: 'progressive', standardDeduction: { single: 15000, married_joint: 30000, head_of_household: 22500 }, bracketsSingle: [{ upTo: 10000, rate: 0.04 }, { upTo: 40000, rate: 0.06 }, { upTo: 60000, rate: 0.065 }, { upTo: 250000, rate: 0.085 }, { upTo: 500000, rate: 0.0925 }, { upTo: 1000000, rate: 0.0975 }, { upTo: Infinity, rate: 0.1075 }] },
  { code: 'FL', name: 'Florida', type: 'none', notes: 'No state income tax' },
  { code: 'GA', name: 'Georgia', type: 'flat', flatRate: 0.0539, standardDeduction: { single: 12000, married_joint: 24000, head_of_household: 12000 } },
  { code: 'HI', name: 'Hawaii', type: 'progressive', standardDeduction: { single: 4400, married_joint: 8800, head_of_household: 6424 }, bracketsSingle: [{ upTo: 9600, rate: 0.014 }, { upTo: 14400, rate: 0.032 }, { upTo: 19200, rate: 0.055 }, { upTo: 24000, rate: 0.064 }, { upTo: 36000, rate: 0.068 }, { upTo: 48000, rate: 0.072 }, { upTo: 125000, rate: 0.076 }, { upTo: 175000, rate: 0.0825 }, { upTo: 225000, rate: 0.09 }, { upTo: 275000, rate: 0.10 }, { upTo: Infinity, rate: 0.11 }] },
  { code: 'ID', name: 'Idaho', type: 'flat', flatRate: 0.05695, standardDeduction: { single: 15000, married_joint: 30000, head_of_household: 22500 } },
  { code: 'IL', name: 'Illinois', type: 'flat', flatRate: 0.0495, standardDeduction: { single: 2775, married_joint: 5550, head_of_household: 2775 } },
  { code: 'IN', name: 'Indiana', type: 'flat', flatRate: 0.03, standardDeduction: { single: 1000, married_joint: 2000, head_of_household: 1000 } },
  { code: 'IA', name: 'Iowa', type: 'flat', flatRate: 0.038, standardDeduction: { single: 0, married_joint: 0, head_of_household: 0 } },
  { code: 'KS', name: 'Kansas', type: 'progressive', standardDeduction: { single: 3500, married_joint: 8000, head_of_household: 6000 }, bracketsSingle: [{ upTo: 23000, rate: 0.052 }, { upTo: Infinity, rate: 0.0558 }], bracketsMarried: [{ upTo: 46000, rate: 0.052 }, { upTo: Infinity, rate: 0.0558 }] },
  { code: 'KY', name: 'Kentucky', type: 'flat', flatRate: 0.04, standardDeduction: { single: 3270, married_joint: 6540, head_of_household: 3270 } },
  { code: 'LA', name: 'Louisiana', type: 'flat', flatRate: 0.03, standardDeduction: { single: 12500, married_joint: 25000, head_of_household: 12500 } },
  { code: 'ME', name: 'Maine', type: 'progressive', standardDeduction: { single: 15000, married_joint: 30000, head_of_household: 22500 }, bracketsSingle: [{ upTo: 26800, rate: 0.058 }, { upTo: 63450, rate: 0.0675 }, { upTo: Infinity, rate: 0.0715 }], bracketsMarried: [{ upTo: 53600, rate: 0.058 }, { upTo: 126900, rate: 0.0675 }, { upTo: Infinity, rate: 0.0715 }] },
  { code: 'MD', name: 'Maryland', type: 'progressive', standardDeduction: { single: 2700, married_joint: 5450, head_of_household: 2700 }, bracketsSingle: [{ upTo: 1000, rate: 0.02 }, { upTo: 2000, rate: 0.03 }, { upTo: 3000, rate: 0.04 }, { upTo: 100000, rate: 0.0475 }, { upTo: 125000, rate: 0.05 }, { upTo: 150000, rate: 0.0525 }, { upTo: 250000, rate: 0.055 }, { upTo: Infinity, rate: 0.0575 }] },
  { code: 'MA', name: 'Massachusetts', type: 'progressive', standardDeduction: { single: 4400, married_joint: 8800, head_of_household: 6800 }, bracketsSingle: [{ upTo: 1083150, rate: 0.05 }, { upTo: Infinity, rate: 0.09 }] },
  { code: 'MI', name: 'Michigan', type: 'flat', flatRate: 0.0425, standardDeduction: { single: 5600, married_joint: 11200, head_of_household: 5600 } },
  { code: 'MN', name: 'Minnesota', type: 'progressive', standardDeduction: { single: 14950, married_joint: 29900, head_of_household: 22400 }, bracketsSingle: [{ upTo: 32570, rate: 0.0535 }, { upTo: 106990, rate: 0.068 }, { upTo: 198630, rate: 0.0785 }, { upTo: Infinity, rate: 0.0985 }], bracketsMarried: [{ upTo: 47620, rate: 0.0535 }, { upTo: 189180, rate: 0.068 }, { upTo: 330410, rate: 0.0785 }, { upTo: Infinity, rate: 0.0985 }] },
  { code: 'MS', name: 'Mississippi', type: 'flat', flatRate: 0.044, standardDeduction: { single: 12300, married_joint: 24600, head_of_household: 13400 } },
  { code: 'MO', name: 'Missouri', type: 'progressive', standardDeduction: { single: 15000, married_joint: 30000, head_of_household: 22500 }, bracketsSingle: [{ upTo: 1273, rate: 0 }, { upTo: 2546, rate: 0.02 }, { upTo: 3819, rate: 0.025 }, { upTo: 5092, rate: 0.03 }, { upTo: 6365, rate: 0.035 }, { upTo: 7638, rate: 0.04 }, { upTo: 8911, rate: 0.045 }, { upTo: Infinity, rate: 0.047 }] },
  { code: 'MT', name: 'Montana', type: 'progressive', standardDeduction: { single: 15000, married_joint: 30000, head_of_household: 22500 }, bracketsSingle: [{ upTo: 21100, rate: 0.047 }, { upTo: Infinity, rate: 0.059 }], bracketsMarried: [{ upTo: 42200, rate: 0.047 }, { upTo: Infinity, rate: 0.059 }] },
  { code: 'NE', name: 'Nebraska', type: 'progressive', standardDeduction: { single: 8600, married_joint: 17200, head_of_household: 12600 }, bracketsSingle: [{ upTo: 3940, rate: 0.0246 }, { upTo: 23670, rate: 0.0351 }, { upTo: 38120, rate: 0.0501 }, { upTo: Infinity, rate: 0.052 }], bracketsMarried: [{ upTo: 7870, rate: 0.0246 }, { upTo: 47340, rate: 0.0351 }, { upTo: 76240, rate: 0.0501 }, { upTo: Infinity, rate: 0.052 }] },
  { code: 'NV', name: 'Nevada', type: 'none', notes: 'No state income tax' },
  { code: 'NH', name: 'New Hampshire', type: 'none', notes: 'No state tax on wages' },
  { code: 'NJ', name: 'New Jersey', type: 'progressive', standardDeduction: { single: 1000, married_joint: 2000, head_of_household: 1000 }, bracketsSingle: [{ upTo: 20000, rate: 0.014 }, { upTo: 35000, rate: 0.0175 }, { upTo: 40000, rate: 0.035 }, { upTo: 75000, rate: 0.05525 }, { upTo: 500000, rate: 0.0637 }, { upTo: 1000000, rate: 0.0897 }, { upTo: Infinity, rate: 0.1075 }], bracketsMarried: [{ upTo: 20000, rate: 0.014 }, { upTo: 50000, rate: 0.0175 }, { upTo: 70000, rate: 0.0245 }, { upTo: 80000, rate: 0.035 }, { upTo: 150000, rate: 0.05525 }, { upTo: 500000, rate: 0.0637 }, { upTo: 1000000, rate: 0.0897 }, { upTo: Infinity, rate: 0.1075 }] },
  { code: 'NM', name: 'New Mexico', type: 'progressive', standardDeduction: { single: 15000, married_joint: 30000, head_of_household: 22500 }, bracketsSingle: [{ upTo: 5500, rate: 0.017 }, { upTo: 11000, rate: 0.032 }, { upTo: 16000, rate: 0.047 }, { upTo: 210000, rate: 0.049 }, { upTo: Infinity, rate: 0.059 }], bracketsMarried: [{ upTo: 8000, rate: 0.017 }, { upTo: 16000, rate: 0.032 }, { upTo: 24000, rate: 0.047 }, { upTo: 315000, rate: 0.049 }, { upTo: Infinity, rate: 0.059 }] },
  { code: 'NY', name: 'New York', type: 'progressive', standardDeduction: { single: 8000, married_joint: 16050, head_of_household: 11200 }, bracketsSingle: [{ upTo: 8500, rate: 0.04 }, { upTo: 11700, rate: 0.045 }, { upTo: 13900, rate: 0.0525 }, { upTo: 80650, rate: 0.055 }, { upTo: 215400, rate: 0.06 }, { upTo: 1077550, rate: 0.0685 }, { upTo: 5000000, rate: 0.0965 }, { upTo: Infinity, rate: 0.103 }], bracketsMarried: [{ upTo: 17150, rate: 0.04 }, { upTo: 23600, rate: 0.045 }, { upTo: 27900, rate: 0.0525 }, { upTo: 161550, rate: 0.055 }, { upTo: 323200, rate: 0.06 }, { upTo: 2155350, rate: 0.0685 }, { upTo: 5000000, rate: 0.0965 }, { upTo: Infinity, rate: 0.103 }] },
  { code: 'NC', name: 'North Carolina', type: 'flat', flatRate: 0.0425, standardDeduction: { single: 12750, married_joint: 25500, head_of_household: 19125 } },
  { code: 'ND', name: 'North Dakota', type: 'progressive', standardDeduction: { single: 15000, married_joint: 30000, head_of_household: 22500 }, bracketsSingle: [{ upTo: 48475, rate: 0 }, { upTo: 244825, rate: 0.0195 }, { upTo: Infinity, rate: 0.025 }], bracketsMarried: [{ upTo: 80975, rate: 0 }, { upTo: 298075, rate: 0.0195 }, { upTo: Infinity, rate: 0.025 }] },
  { code: 'OH', name: 'Ohio', type: 'progressive', standardDeduction: { single: 2400, married_joint: 4800, head_of_household: 2400 }, bracketsSingle: [{ upTo: 26050, rate: 0 }, { upTo: 100000, rate: 0.0275 }, { upTo: Infinity, rate: 0.035 }] },
  { code: 'OK', name: 'Oklahoma', type: 'progressive', standardDeduction: { single: 6350, married_joint: 12700, head_of_household: 9350 }, bracketsSingle: [{ upTo: 1000, rate: 0.0025 }, { upTo: 2500, rate: 0.0075 }, { upTo: 3750, rate: 0.0175 }, { upTo: 4900, rate: 0.0275 }, { upTo: 7200, rate: 0.0375 }, { upTo: Infinity, rate: 0.0475 }], bracketsMarried: [{ upTo: 2000, rate: 0.0025 }, { upTo: 5000, rate: 0.0075 }, { upTo: 7500, rate: 0.0175 }, { upTo: 9800, rate: 0.0275 }, { upTo: 12200, rate: 0.0375 }, { upTo: Infinity, rate: 0.0475 }] },
  { code: 'OR', name: 'Oregon', type: 'progressive', standardDeduction: { single: 2835, married_joint: 5670, head_of_household: 4560 }, bracketsSingle: [{ upTo: 4400, rate: 0.0475 }, { upTo: 11050, rate: 0.0675 }, { upTo: 125000, rate: 0.0875 }, { upTo: Infinity, rate: 0.099 }], bracketsMarried: [{ upTo: 8800, rate: 0.0475 }, { upTo: 22100, rate: 0.0675 }, { upTo: 250000, rate: 0.0875 }, { upTo: Infinity, rate: 0.099 }] },
  { code: 'PA', name: 'Pennsylvania', type: 'flat', flatRate: 0.0307, standardDeduction: { single: 0, married_joint: 0, head_of_household: 0 } },
  { code: 'RI', name: 'Rhode Island', type: 'progressive', standardDeduction: { single: 10900, married_joint: 21800, head_of_household: 16350 }, bracketsSingle: [{ upTo: 79900, rate: 0.0375 }, { upTo: 181650, rate: 0.0475 }, { upTo: Infinity, rate: 0.0599 }] },
  { code: 'SC', name: 'South Carolina', type: 'progressive', standardDeduction: { single: 15000, married_joint: 30000, head_of_household: 22500 }, bracketsSingle: [{ upTo: 3560, rate: 0 }, { upTo: 17830, rate: 0.03 }, { upTo: Infinity, rate: 0.062 }] },
  { code: 'SD', name: 'South Dakota', type: 'none', notes: 'No state income tax' },
  { code: 'TN', name: 'Tennessee', type: 'none', notes: 'No state income tax' },
  { code: 'TX', name: 'Texas', type: 'none', notes: 'No state income tax' },
  { code: 'UT', name: 'Utah', type: 'flat', flatRate: 0.0455, standardDeduction: { single: 0, married_joint: 0, head_of_household: 0 } },
  { code: 'VT', name: 'Vermont', type: 'progressive', standardDeduction: { single: 7400, married_joint: 14800, head_of_household: 11100 }, bracketsSingle: [{ upTo: 47900, rate: 0.0335 }, { upTo: 116000, rate: 0.066 }, { upTo: 242000, rate: 0.076 }, { upTo: Infinity, rate: 0.0875 }], bracketsMarried: [{ upTo: 79950, rate: 0.0335 }, { upTo: 193300, rate: 0.066 }, { upTo: 294600, rate: 0.076 }, { upTo: Infinity, rate: 0.0875 }] },
  { code: 'VA', name: 'Virginia', type: 'progressive', standardDeduction: { single: 8500, married_joint: 17000, head_of_household: 8500 }, bracketsSingle: [{ upTo: 3000, rate: 0.02 }, { upTo: 5000, rate: 0.03 }, { upTo: 17000, rate: 0.05 }, { upTo: Infinity, rate: 0.0575 }] },
  { code: 'WA', name: 'Washington', type: 'none', notes: 'No state tax on wages' },
  { code: 'WV', name: 'West Virginia', type: 'progressive', standardDeduction: { single: 2000, married_joint: 4000, head_of_household: 2000 }, bracketsSingle: [{ upTo: 10000, rate: 0.0222 }, { upTo: 25000, rate: 0.0296 }, { upTo: 40000, rate: 0.0333 }, { upTo: 60000, rate: 0.0444 }, { upTo: Infinity, rate: 0.0482 }] },
  { code: 'WI', name: 'Wisconsin', type: 'progressive', standardDeduction: { single: 13560, married_joint: 25110, head_of_household: 17510 }, bracketsSingle: [{ upTo: 14680, rate: 0.035 }, { upTo: 29370, rate: 0.044 }, { upTo: 323290, rate: 0.053 }, { upTo: Infinity, rate: 0.0765 }], bracketsMarried: [{ upTo: 19580, rate: 0.035 }, { upTo: 39150, rate: 0.044 }, { upTo: 431060, rate: 0.053 }, { upTo: Infinity, rate: 0.0765 }] },
  { code: 'WY', name: 'Wyoming', type: 'none', notes: 'No state income tax' },
];

export const STATE_TAX_MAP: Record<string, StateTaxRule> = Object.fromEntries(
  STATE_TAX_RULES.map((rule) => [rule.code, rule])
);

export function computeProgressiveTax(taxableIncome: number, brackets: TaxBracket[]): number {
  if (taxableIncome <= 0) return 0;
  let tax = 0;
  let previousLimit = 0;
  for (const bracket of brackets) {
    if (taxableIncome <= previousLimit) break;
    const taxableInBracket = Math.min(taxableIncome, bracket.upTo) - previousLimit;
    if (taxableInBracket > 0) {
      tax += taxableInBracket * bracket.rate;
    }
    previousLimit = bracket.upTo;
  }
  return tax;
}

export function calculateStateIncomeTax(
  agiAfterPreTax: number,
  stateCode: string,
  filingStatus: FilingStatus
): { tax: number; rule: StateTaxRule } {
  const rule = STATE_TAX_MAP[stateCode] ?? STATE_TAX_MAP['TX'];
  if (rule.type === 'none' || agiAfterPreTax <= 0) {
    return { tax: 0, rule };
  }

  const deduction = rule.standardDeduction?.[filingStatus] ?? 0;
  const taxable = Math.max(0, agiAfterPreTax - deduction);

  if (rule.type === 'flat') {
    return { tax: taxable * (rule.flatRate ?? 0), rule };
  }

  const brackets =
    filingStatus === 'married_joint' && rule.bracketsMarried
      ? rule.bracketsMarried
      : rule.bracketsSingle ?? [];

  return { tax: computeProgressiveTax(taxable, brackets), rule };
}
