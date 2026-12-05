export type SupportedLang = 'en' | 'es' | 'fr' | 'de' | 'pt' | 'ar' | 'hi' | 'ru' | 'zh' | 'ja';

export interface LangMeta {
  code: SupportedLang;
  label: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LangMeta[] = [
  { code: 'en', label: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'es', label: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', label: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'de', label: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'pt', label: 'Portuguese', nativeName: 'Português', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'ru', label: 'Russian', nativeName: 'Русский', dir: 'ltr' },
  { code: 'zh', label: 'Chinese', nativeName: '中文', dir: 'ltr' },
  { code: 'ja', label: 'Japanese', nativeName: '日本語', dir: 'ltr' },
];

export interface TranslationBundle {
  seo: {
    title: string;
    description: string;
    h1: string;
    subtitle: string;
  };
  nav: {
    calculator: string;
    breakdown: string;
    guide: string;
    faq: string;
    printSummary: string;
  };
  presets: {
    title: string;
    shiftWorker: string;
    healthcareTech: string;
    retailHospitality: string;
    highHoursSpecialist: string;
  };
  inputs: {
    wageAndHours: string;
    hourlyRate: string;
    regularHoursPerWeek: string;
    weeksPerYear: string;
    overtimeHoursPerWeek: string;
    overtimeMultiplier: string;
    overtimeRateLabel: string;
    taxAndSchedule: string;
    state: string;
    quickStates: string;
    filingStatus: string;
    single: string;
    marriedJoint: string;
    headOfHousehold: string;
    payFrequency: string;
    weekly: string;
    biweekly: string;
    semimonthly: string;
    monthly: string;
    annual: string;
    preTaxDeductions: string;
    k401Label: string;
    hsaLabel: string;
    fsaLabel: string;
    medicalLabel: string;
    annualUnit: string;
    scenarioNotes: string;
    scenarioNotesPlaceholder: string;
    resetPrefs: string;
    resetDone: string;
  };
  kpis: {
    netTakeHome: string;
    perSelectedPeriod: string;
    annualNet: string;
    overtimeNetBoost: string;
    trueNetHourly: string;
    withOvertime: string;
    regularOnly: string;
    vsBaseGross: string;
    grossVsDeductions: string;
    regularGross: string;
    overtimeGross: string;
    totalGross: string;
    federalTax: string;
    socialSecurity: string;
    medicare: string;
    stateTax: string;
    preTaxTotal: string;
    effectiveTaxRate: string;
    overtimeKeepLabel: string;
    ssCapAlertTitle: string;
    ssCapAlertBody: string;
    noStateTaxNote: string;
  };
  charts: {
    comparisonTitle: string;
    comparisonSubtitle: string;
    regularPay: string;
    overtimePay: string;
    netTakeHome: string;
    taxesAndDeductions: string;
    schemaTitle: string;
    schemaSubtitle: string;
    stepHourly: string;
    stepGross: string;
    stepPreTax: string;
    stepTaxes: string;
    stepNet: string;
  };
  table: {
    title: string;
    subtitle: string;
    workedWeekNote: string;
    period: string;
    regularGross: string;
    overtimeGross: string;
    totalGross: string;
    preTax: string;
    federal: string;
    fica: string;
    state: string;
    netPay: string;
  };
  actions: {
    copyLink: string;
    copiedLink: string;
    shareWhatsApp: string;
    exportCsv: string;
    exportJson: string;
    importJson: string;
    importError: string;
    importSuccess: string;
    printReport: string;
    saveScenario: string;
    savedScenariosTitle: string;
    scenarioNamePlaceholder: string;
    loadScenario: string;
    deleteScenario: string;
    emptyScenarios: string;
  };
  affiliate: {
    title: string;
    disclosure: string;
    items: Array<{ title: string; subtitle: string; query: string }>;
  };
  editorial: {
    section1Title: string;
    section1Sub1: string;
    section1Body1: string;
    section1Sub2: string;
    section1Body2: string;
    section2Title: string;
    section2Sub1: string;
    section2Body1: string;
    section2Sub2: string;
    section2Body2: string;
    section3Title: string;
    section3Sub1: string;
    section3Body1: string;
    section3Sub2: string;
    section3Body2: string;
    faqTitle: string;
    faqs: Array<{ q: string; a: string }>;
    disclaimer: string;
  };
}

const EN: TranslationBundle = {
  seo: {
    title: 'HourlyPayCue — US Hourly Wage to Take-Home Pay & Overtime Calculator',
    description:
      'Convert US hourly wages to net take-home pay with 1.5x overtime, federal & state taxes, FICA, 401(k)/HSA deductions, period breakdowns, and true net hourly rate.',
    h1: 'US Hourly Wage to Take-Home Pay & Overtime Calculator',
    subtitle:
      'Convert your hourly rate, regular and 1.5x overtime hours, and weeks worked per year into exact federal, FICA ($184,500 cap), and state net pay across every paycheck cadence.',
  },
  nav: {
    calculator: 'Calculator',
    breakdown: 'Paycheck Table',
    guide: 'Pay Guide',
    faq: 'FAQ',
    printSummary: 'Print Summary',
  },
  presets: {
    title: 'Quick Presets',
    shiftWorker: 'Shift Worker',
    healthcareTech: 'Healthcare / Tech Contractor',
    retailHospitality: 'Retail & Hospitality',
    highHoursSpecialist: 'High-Hours Specialist',
  },
  inputs: {
    wageAndHours: 'Hourly Wage & Overtime Schedule',
    hourlyRate: 'Base Hourly Rate ($/hr)',
    regularHoursPerWeek: 'Regular Hours / Week',
    weeksPerYear: 'Weeks Worked / Year',
    overtimeHoursPerWeek: 'Overtime Hours / Week',
    overtimeMultiplier: 'Overtime Multiplier',
    overtimeRateLabel: 'Overtime Rate',
    taxAndSchedule: 'State, Filing Status & Pay Cadence',
    state: 'Work / Tax State (50 States + DC)',
    quickStates: 'Popular States',
    filingStatus: 'Federal Filing Status',
    single: 'Single',
    marriedJoint: 'Married Filing Jointly',
    headOfHousehold: 'Head of Household',
    payFrequency: 'Pay Frequency',
    weekly: 'Weekly',
    biweekly: 'Bi-Weekly',
    semimonthly: 'Semi-Monthly',
    monthly: 'Monthly',
    annual: 'Annual',
    preTaxDeductions: 'Pre-Tax Deductions',
    k401Label: '401(k) Contribution',
    hsaLabel: 'HSA ($/yr)',
    fsaLabel: 'FSA ($/yr)',
    medicalLabel: 'Medical Insurance ($/yr)',
    annualUnit: '/ yr',
    scenarioNotes: 'Offer or Shift Notes (Saved Locally)',
    scenarioNotesPlaceholder: 'e.g., Night shift differential, union dues, 2 weeks unpaid PTO...',
    resetPrefs: 'Reset Saved Preferences',
    resetDone: 'Preferences reset to defaults',
  },
  kpis: {
    netTakeHome: 'Net Take-Home Pay',
    perSelectedPeriod: 'Selected Period',
    annualNet: 'Annual Net Pay',
    overtimeNetBoost: 'Net Overtime Contribution',
    trueNetHourly: 'True Net Hourly Rate',
    withOvertime: 'All Hours (Incl. OT)',
    regularOnly: 'Regular Hours Only',
    vsBaseGross: 'Effective Gross/hr',
    grossVsDeductions: 'Gross Pay vs. Taxes & Pre-Tax Breakdown',
    regularGross: 'Regular Gross Pay',
    overtimeGross: 'Overtime Gross Pay',
    totalGross: 'Total Gross Pay',
    federalTax: 'Federal Income Tax',
    socialSecurity: 'Social Security (6.2% up to $184,500)',
    medicare: 'Medicare (1.45% + 0.9% addl.)',
    stateTax: 'State Income Tax',
    preTaxTotal: 'Pre-Tax Deductions (401k/HSA/FSA/Med)',
    effectiveTaxRate: 'Effective Total Tax Rate',
    overtimeKeepLabel: 'Overtime Kept After Taxes & 401(k)',
    ssCapAlertTitle: 'Social Security $184,500 Wage Cap Reached',
    ssCapAlertBody:
      'Your FICA-taxable wages exceed $184,500. Wages above the cap are exempt from the 6.2% Social Security tax, increasing net pay on late-year hours.',
    noStateTaxNote: 'No state wage income tax',
  },
  charts: {
    comparisonTitle: 'Pay Composition: Regular vs. Overtime & Net vs. Withholding',
    comparisonSubtitle: 'Annual dollar split comparing base hours, overtime boost, taxes, and take-home pay.',
    regularPay: 'Regular Gross',
    overtimePay: 'Overtime Gross',
    netTakeHome: 'Net Take-Home',
    taxesAndDeductions: 'Taxes & Pre-Tax',
    schemaTitle: 'HourlyPayCue Calculation Flow',
    schemaSubtitle: 'Deterministic pipeline from hourly rate to true net hourly wage.',
    stepHourly: 'Hourly + OT',
    stepGross: 'Annual Gross',
    stepPreTax: '401k / Sec. 125',
    stepTaxes: 'Fed · FICA · State',
    stepNet: 'True Net $/hr',
  },
  table: {
    title: 'Pay Period Breakdown Table',
    subtitle: 'Exact gross pay, pre-tax deductions, federal, FICA, state tax, and net take-home across all US pay schedules.',
    workedWeekNote: 'Per worked week basis',
    period: 'Period',
    regularGross: 'Regular Gross',
    overtimeGross: 'Overtime Gross',
    totalGross: 'Total Gross',
    preTax: 'Pre-Tax',
    federal: 'Federal Tax',
    fica: 'FICA (SS+Med)',
    state: 'State Tax',
    netPay: 'Net Take-Home',
  },
  actions: {
    copyLink: 'Copy Share Link',
    copiedLink: 'Link Copied',
    shareWhatsApp: 'Share via WhatsApp',
    exportCsv: 'Export CSV',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    importError: 'Invalid JSON file format',
    importSuccess: 'Scenario imported successfully',
    printReport: 'Print Summary',
    saveScenario: 'Save Scenario',
    savedScenariosTitle: 'Saved Browser Scenarios',
    scenarioNamePlaceholder: 'Scenario name (e.g., Hospital Job B)',
    loadScenario: 'Load',
    deleteScenario: 'Delete',
    emptyScenarios: 'No saved scenarios yet. Save one to compare hourly job offers side by side.',
  },
  affiliate: {
    title: 'Practical Gear for Shift Workers & Budget Tracking',
    disclosure: 'Affiliate disclosure: As an Amazon Associate (tag: bastelar-21), qualifying purchases may earn a small commission at no extra cost to you.',
    items: [
      { title: 'Shift & Weekly Wall Planners', subtitle: 'Track regular shifts, 1.5x overtime hours, and paydays at a glance.', query: 'weekly shift planner wall calendar' },
      { title: 'Insulated Thermos & Lunch Boxes', subtitle: 'Stainless steel meal prep containers built for 10–12 hour shifts.', query: 'insulated stainless steel thermos lunch box' },
      { title: 'Ergonomic Insoles & Compression Socks', subtitle: 'Support all-day standing shifts in healthcare, retail, and logistics.', query: 'ergonomic work insoles compression socks' },
      { title: 'Budget & Expense Ledgers', subtitle: 'Paper cash-flow planners for aligning overtime checks with monthly bills.', query: 'budget expense tracker notebook planner' },
    ],
  },
  editorial: {
    section1Title: 'How to Convert an Hourly Wage into Annual and Monthly Take-Home Pay',
    section1Sub1: 'Base Hourly Rate, Weekly Hours, and Weeks Worked per Year',
    section1Body1:
      'Converting an hourly rate into realistic annual and monthly income starts with three inputs: your base hourly rate, your regular weekly hours, and the number of weeks you actually work per year. While 2,080 hours (40 hours × 52 weeks) is the standard full-time benchmark, hourly employees without paid time off often work 48 to 50 weeks per year. Adjusting weeks worked from 52 to 50 prevents overestimating monthly take-home pay by nearly 4%.',
    section1Sub2: 'How Federal Standard Deduction, FICA, and State Taxes Apply',
    section1Body2:
      'Your gross pay is reduced first by pre-tax contributions such as 401(k), HSA, FSA, and pre-tax medical premiums. Section 125 deductions (HSA, FSA, medical) lower both federal taxable income and FICA wages, whereas traditional 401(k) contributions reduce federal and most state income taxes while remaining subject to Social Security (6.2% up to $184,500) and Medicare (1.45% plus 0.9% above $200,000 single / $250,000 married).',
    section2Title: 'The Real Impact of 1.5x Overtime Pay After Taxes',
    section2Sub1: 'Why Time-and-a-Half Accelerates Gross Pay Faster Than Hours Worked',
    section2Body1:
      'Under US FLSA rules for non-exempt workers, overtime hours above 40 per week typically pay 1.5x your regular rate (or 2.0x for double-time shifts). Adding 6 overtime hours at 1.5x increases your weekly hours by 15% while lifting gross pay by 22.5%. Because fixed deductions like medical insurance and HSA are already covered by regular hours, marginal overtime flows heavily toward net income.',
    section2Sub2: 'Why Single Overtime Paychecks Can Look Over-Withheld vs. True Annual Net',
    section2Body2:
      'Payroll software calculates withholding on each paycheck as if you earned that higher overtime amount every single pay period all year long. That annualized projection can temporarily push a heavy overtime paycheck into a higher withholding bracket—even though your actual tax liability at year-end depends only on your combined annual income. Calculating both regular-only net pay and full-schedule net pay reveals the exact dollar amount overtime adds to your pocket.',
    section3Title: 'True Net Hourly Rate and Comparing Hourly Offers vs. Salaried Roles',
    section3Sub1: 'Calculating What You Actually Keep Per Hour Worked',
    section3Body1:
      'True Net Hourly Rate equals your Annual Net Take-Home Pay divided by Total Annual Hours Worked (regular plus overtime). For example, a $26/hr base job with 6 weekly overtime hours yields an effective gross rate of $27.69/hr—and after taxes and a 5% 401(k) contribution, your true net hourly rate shows exactly what lands in your checking account for every hour on the clock.',
    section3Sub2: 'Comparing Two Job Offers Across Different States or Pay Schedules',
    section3Body2:
      'A higher hourly rate in a high-tax state can leave you with less take-home pay than a slightly lower offer in a zero-income-tax state like Texas, Florida, or Washington. Use the saved scenarios drawer and shareable #h= links to benchmark offers side by side across states, weeks worked, and pre-tax benefits.',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'Should I use 50 or 52 weeks per year when calculating hourly take-home pay?',
        a: 'Use 52 weeks if you receive paid vacation and paid holidays. If you take two weeks of unpaid time off or work seasonal contracts, switch Weeks Worked / Year to 50 (or your exact expected workweeks) so monthly and annual take-home numbers reflect real cash flow.',
      },
      {
        q: 'How does the $184,500 Social Security wage cap affect high-hour or overtime workers?',
        a: 'Employees pay 6.2% Social Security tax only on FICA-taxable wages up to $184,500 per year. Once cumulative year-to-date wages cross $184,500—often from heavy overtime or high contractor rates—the 6.2% Social Security withholding stops for the rest of the calendar year, though Medicare (1.45% + 0.9% surcharge above thresholds) continues.',
      },
      {
        q: 'Are overtime hours taxed at a higher federal rate than regular hours?',
        a: 'No. The IRS taxes regular wages and overtime wages under the exact same annual progressive income tax brackets. Overtime only faces your marginal bracket because it sits on top of your base annual income—any temporary over-withholding on an unusually large paycheck is reconciled when you file.',
      },
      {
        q: 'Where are my state, filing status, and shift preferences stored?',
        a: 'All inputs, notes, and saved scenarios are stored locally in your browser via localStorage and optionally encoded in your shareable URL (#h=...). HourlyPayCue runs 100% client-side with zero servers, zero accounts, and never requests SSNs or bank credentials.',
      },
    ],
    disclaimer:
      '100% client-side US hourly wage to take-home pay, overtime & net hourly rate calculator modeling federal withholding, FICA (Social Security with $184,500 wage cap and Medicare), state income taxes, pre-tax deductions, and period breakdowns. Educational and planning utility only — not CPA, tax, payroll, or legal advice; actual overtime rules, non-exempt pay, withholding, and state/local taxes depend on employer policy, filing status, and tax year. Never enter SSNs, bank accounts, or login credentials. All preferences, notes, and shared links run locally in your browser without a backend or AI API calls.',
  },
};

const ES: TranslationBundle = {
  seo: {
    title: 'HourlyPayCue — Calculadora de Tarifa por Hora a Salario Neto y Horas Extra (EE. UU.)',
    description:
      'Convierte tu tarifa por hora en EE. UU. a salario neto mensual y anual con horas extra (1.5x), impuestos federales, FICA, impuestos estatales, 401(k)/HSA y tarifa neta real por hora.',
    h1: 'Calculadora de Tarifa por Hora a Salario Neto y Horas Extra en EE. UU.',
    subtitle:
      'Convierte tu pago por hora, horas regulares, horas extra (1.5x) y semanas trabajadas al año en salario bruto y neto exacto tras retención federal, FICA (tope $184,500) y reglas estatales.',
  },
  nav: {
    calculator: 'Calculadora',
    breakdown: 'Tabla por Periodo',
    guide: 'Guía Salarial',
    faq: 'Preguntas',
    printSummary: 'Imprimir Resumen',
  },
  presets: {
    title: 'Preajustes Rápidos',
    shiftWorker: 'Trabajador por Turnos',
    healthcareTech: 'Salud / Tech Contractor',
    retailHospitality: 'Comercio y Hostelería',
    highHoursSpecialist: 'Especialista Alta Carga',
  },
  inputs: {
    wageAndHours: 'Tarifa por Hora y Horas Extra',
    hourlyRate: 'Tarifa Base ($/hora)',
    regularHoursPerWeek: 'Horas Regulares / Semana',
    weeksPerYear: 'Semanas Trabajadas / Año',
    overtimeHoursPerWeek: 'Horas Extra / Semana',
    overtimeMultiplier: 'Multiplicador Overtime',
    overtimeRateLabel: 'Tarifa Hora Extra',
    taxAndSchedule: 'Estado, Estado Civil y Frecuencia',
    state: 'Estado Fiscal (50 Estados + DC)',
    quickStates: 'Estados Frecuentes',
    filingStatus: 'Estado Civil (Filing Status)',
    single: 'Soltero (Single)',
    marriedJoint: 'Casado Declaración Conjunta',
    headOfHousehold: 'Cabeza de Familia (HoH)',
    payFrequency: 'Frecuencia de Cobro',
    weekly: 'Semanal',
    biweekly: 'Bisemanal (Bi-Weekly)',
    semimonthly: 'Quincenal (Semi-Monthly)',
    monthly: 'Mensual',
    annual: 'Anual',
    preTaxDeductions: 'Deducciones Pre-Impuestos',
    k401Label: 'Aportación 401(k)',
    hsaLabel: 'HSA ($/año)',
    fsaLabel: 'FSA ($/año)',
    medicalLabel: 'Seguro Médico ($/año)',
    annualUnit: '/ año',
    scenarioNotes: 'Notas del Puesto o Turno (Guardado Local)',
    scenarioNotesPlaceholder: 'Ej.: Plus nocturno, 2 semanas sin sueldo, comparativa oferta B...',
    resetPrefs: 'Restablecer Preferencias',
    resetDone: 'Preferencias restablecidas',
  },
  kpis: {
    netTakeHome: 'Salario Neto (Take-Home Pay)',
    perSelectedPeriod: 'Periodo Seleccionado',
    annualNet: 'Salario Neto Anual',
    overtimeNetBoost: 'Aporte Neto de Horas Extra',
    trueNetHourly: 'Tarifa Neta Real por Hora',
    withOvertime: 'Con Horas Extra',
    regularOnly: 'Solo Horas Regulares',
    vsBaseGross: 'Tarifa Bruta Efectiva',
    grossVsDeductions: 'Salario Bruto vs. Impuestos y Deducciones',
    regularGross: 'Bruto Regular',
    overtimeGross: 'Bruto Horas Extra',
    totalGross: 'Salario Bruto Total',
    federalTax: 'Impuesto Federal (Federal Tax)',
    socialSecurity: 'Social Security (6,2 % hasta $184,500)',
    medicare: 'Medicare (1,45 % + 0,9 % adic.)',
    stateTax: 'Impuesto Estatal',
    preTaxTotal: 'Deducciones Pre-Impuestos (401k/HSA/FSA/Méd.)',
    effectiveTaxRate: 'Tipo Impositivo Efectivo Total',
    overtimeKeepLabel: 'Porcentaje Neto Conservado del Overtime',
    ssCapAlertTitle: 'Tope Salarial del Social Security ($184,500) Alcanzado',
    ssCapAlertBody:
      'Tus ingresos sujetos a FICA superan $184,500. El tramo excedente queda exento del 6,2 % de Social Security, aumentando tu neto en la recta final del año.',
    noStateTaxNote: 'Sin impuesto estatal sobre la renta',
  },
  charts: {
    comparisonTitle: 'Composición Salarial: Regular vs. Overtime y Neto vs. Retenciones',
    comparisonSubtitle: 'Comparativa anual entre horas base, impulso de horas extra, impuestos y dinero de bolsillo.',
    regularPay: 'Bruto Regular',
    overtimePay: 'Bruto Overtime',
    netTakeHome: 'Neto de Bolsillo',
    taxesAndDeductions: 'Impuestos y Pre-Tax',
    schemaTitle: 'Flujo de Cálculo HourlyPayCue',
    schemaSubtitle: 'De tarifa horaria base a tarifa neta real por hora trabajada.',
    stepHourly: 'Hora + OT',
    stepGross: 'Bruto Anual',
    stepPreTax: '401k / Sec. 125',
    stepTaxes: 'Fed · FICA · Estado',
    stepNet: 'Neto Real $/h',
  },
  table: {
    title: 'Desglose por Periodo de Pago',
    subtitle: 'Salario bruto, deducciones pre-impuestos, retención federal, FICA, impuesto estatal y neto en cada frecuencia.',
    workedWeekNote: 'Base por semana trabajada',
    period: 'Periodo',
    regularGross: 'Bruto Regular',
    overtimeGross: 'Bruto Extra',
    totalGross: 'Bruto Total',
    preTax: 'Pre-Tax',
    federal: 'Federal',
    fica: 'FICA (SS+Med)',
    state: 'Estatal',
    netPay: 'Neto (Take-Home)',
  },
  actions: {
    copyLink: 'Copiar Enlace',
    copiedLink: 'Enlace Copiado',
    shareWhatsApp: 'Compartir por WhatsApp',
    exportCsv: 'Exportar CSV',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    importError: 'Archivo JSON no válido',
    importSuccess: 'Escenario importado correctamente',
    printReport: 'Imprimir Resumen',
    saveScenario: 'Guardar Escenario',
    savedScenariosTitle: 'Escenarios Guardados en el Navegador',
    scenarioNamePlaceholder: 'Nombre del escenario (ej. Turno Hospital)',
    loadScenario: 'Cargar',
    deleteScenario: 'Eliminar',
    emptyScenarios: 'Aún no hay escenarios guardados. Guarda uno para comparar ofertas por hora.',
  },
  affiliate: {
    title: 'Equipamiento Práctico para Turnos y Control de Presupuesto',
    disclosure: 'Divulgación de afiliación: Como Afiliado de Amazon (tag: bastelar-21), las compras elegibles pueden generar una pequeña comisión sin coste adicional para ti.',
    items: [
      { title: 'Calendarios de Pared y Planificadores de Turnos', subtitle: 'Registra turnos regulares, horas extra a 1,5x y fechas de cobro.', query: 'calendario pared planificador turnos semanal' },
      { title: 'Termos de Acero Inoxidable y Fiambreras', subtitle: 'Conserva comida y bebida caliente durante jornadas y turnos largos.', query: 'termo acero inoxidable fiambrera trabajo' },
      { title: 'Plantillas Ergonómicas y Calcetines de Compresión', subtitle: 'Confort para jornadas de pie en sanidad, almacén y hostelería.', query: 'plantillas ergonomicas calcetines compresion trabajo' },
      { title: 'Cuadernos de Presupuesto y Control de Gastos', subtitle: 'Organiza tus nóminas variables con overtime y objetivos de ahorro.', query: 'cuaderno presupuesto control gastos mensual' },
    ],
  },
  editorial: {
    section1Title: 'Cómo Convertir una Tarifa Horaria en Salario Neto Anual y Mensual',
    section1Sub1: 'Tarifa Base, Horas Semanales y Semanas Trabajadas al Año',
    section1Body1:
      'Para pasar de una tarifa por hora a un salario neto realista debes multiplicar la tarifa horaria por las horas regulares semanales y por las semanas efectivamente trabajadas al año. Aunque 2.080 horas (40h × 52 semanas) es la referencia estándar, si no tienes vacaciones pagadas conviene ajustar a 48 o 50 semanas para evitar sobrestimar tu ingreso mensual neto.',
    section1Sub2: 'Deducción Estándar Federal, Tramos, FICA e Impuestos Estatales',
    section1Body2:
      'Las aportaciones pre-impuestos como 401(k), HSA, FSA y seguro médico reducen primero la base imponible federal. Los conceptos de la Sección 125 (HSA, FSA y seguro médico) también reducen los salarios sujetos a FICA, mientras que el 401(k) tradicional tributa por Social Security (6,2 % hasta $184,500) y Medicare (1,45 % más 0,9 % adicional sobre el umbral aplicable).',
    section2Title: 'El Impacto Real de las Horas Extra (1,5x o Superior) Tras Retenciones',
    section2Sub1: 'Por Qué el Time-and-a-Half Acelera el Salario Bruto',
    section2Body1:
      'Bajo la normativa laboral FLSA en EE. UU., las horas extra suelen pagarse a 1,5x (time-and-a-half) o 2,0x. Sumar 6 horas extra semanales sobre una jornada de 40 horas aumenta tus horas un 15 %, pero dispara el salario bruto un 22,5 %. Como las deducciones fijas ya se absorben con la jornada base, cada hora extra aporta un impulso directo al neto.',
    section2Sub2: 'Retención Puntual en Nómina vs. Impuesto Anual Real del Overtime',
    section2Body2:
      'Muchos sistemas de nómina calculan la retención de un cheque con muchas horas extra anualizando ese pago puntual como si cobraras lo mismo todo el año, lo que puede dar la impresión de que el overtime paga más impuestos. En realidad, el IRS grava todo tu ingreso anual en los mismos tramos progresivos, y esta calculadora muestra exactamente cuánto dinero neto anual conserva tu overtime.',
    section3Title: 'Tarifa Neta Real por Hora y Semanas Trabajadas al Año',
    section3Sub1: 'Cuánto Ganas Realmente de Bolsillo por Cada Hora Trabajada',
    section3Body1:
      'La Tarifa Neta Real por Hora (True Net Hourly Rate) divide tu salario neto anual entre el total de horas trabajadas en el año (regulares + overtime). Permite ver de inmediato cuánto entra realmente en tu cuenta bancaria por cada hora trabajada después de impuestos y aportaciones al 401(k) o HSA.',
    section3Sub2: 'Comparar Ofertas por Hora Frente a Salarios Anuales Fijos',
    section3Body2:
      'Un trabajo de $28/hora en un estado sin impuesto estatal (Texas o Florida) puede dejar mayor salario neto que $31/hora en un estado de alta tributación o sin pago de horas extra. Guarda escenarios en tu navegador o compártelos por enlace (#h=...) para comparar ofertas al instante.',
    faqTitle: 'Preguntas Frecuentes',
    faqs: [
      {
        q: '¿Conviene usar 50 o 52 semanas trabajadas al año?',
        a: 'Usa 52 semanas si cuentas con vacaciones y festivos pagados. Si disfrutas de dos semanas no remuneradas al año o trabajas por proyectos, cambia Semanas al Año a 50 para reflejar tu ingreso neto anual real.',
      },
      {
        q: '¿Cómo afecta el tope de $184,500 del Social Security en jornadas con mucho overtime?',
        a: 'El impuesto del 6,2 % de Social Security solo se aplica hasta $184,500 de salario sujeto a FICA al año. Si tus horas regulares más overtime superan esa cifra, dejas de pagar ese 6,2 % en el tramo excedente, elevando tu tarifa neta por hora.',
      },
      {
        q: '¿Las horas extra pagan un tipo especial más alto al IRS?',
        a: 'No. No existe un impuesto especial sobre el overtime: simplemente se suma a tu renta anual y tributa en tu tramo marginal correspondiente.',
      },
      {
        q: '¿Dónde se guardan mis preferencias de estado, horas y notas?',
        a: 'Todo se guarda automáticamente en el localStorage de tu navegador o en la URL compartida (#h=...). No enviamos datos a servidores ni solicitamos SSN ni datos bancarios.',
      },
    ],
    disclaimer:
      '100% client-side US hourly wage to take-home pay, overtime & net hourly rate calculator modeling federal withholding, FICA (Social Security with $184,500 wage cap and Medicare), state income taxes, pre-tax deductions, and period breakdowns. Educational and planning utility only — not CPA, tax, payroll, or legal advice; actual overtime rules, non-exempt pay, withholding, and state/local taxes depend on employer policy, filing status, and tax year. Never enter SSNs, bank accounts, or login credentials. All preferences, notes, and shared links run locally in your browser without a backend or AI API calls.',
  },
};

function makeLocalizedBundle(
  lang: SupportedLang,
  overrides: {
    seo: TranslationBundle['seo'];
    nav: TranslationBundle['nav'];
    presets: TranslationBundle['presets'];
    inputsPartial: Partial<TranslationBundle['inputs']>;
    kpisPartial: Partial<TranslationBundle['kpis']>;
    actionsPartial: Partial<TranslationBundle['actions']>;
    editorialSummary?: {
      s1Title: string;
      s1Body: string;
      s2Title: string;
      s2Body: string;
      s3Title: string;
      s3Body: string;
      faqTitle: string;
    };
  }
): TranslationBundle {
  void lang;
  return {
    ...EN,
    seo: overrides.seo,
    nav: overrides.nav,
    presets: overrides.presets,
    inputs: { ...EN.inputs, ...overrides.inputsPartial },
    kpis: { ...EN.kpis, ...overrides.kpisPartial },
    actions: { ...EN.actions, ...overrides.actionsPartial },
    editorial: overrides.editorialSummary
      ? {
          ...EN.editorial,
          section1Title: overrides.editorialSummary.s1Title,
          section1Body1: overrides.editorialSummary.s1Body,
          section2Title: overrides.editorialSummary.s2Title,
          section2Body1: overrides.editorialSummary.s2Body,
          section3Title: overrides.editorialSummary.s3Title,
          section3Body1: overrides.editorialSummary.s3Body,
          faqTitle: overrides.editorialSummary.faqTitle,
        }
      : EN.editorial,
  };
}

export const TRANSLATIONS: Record<SupportedLang, TranslationBundle> = {
  en: EN,
  es: ES,
  fr: makeLocalizedBundle('fr', {
    seo: {
      title: 'HourlyPayCue — Calculateur Salaire Horaire Net & Heures Supplémentaires US',
      description: 'Convertissez un taux horaire US en salaire net mensuel et annuel avec heures supplémentaires 1,5x, impôts fédéraux, FICA ($184 500), impôts d’État et taux horaire net réel.',
      h1: 'Calculateur Salaire Horaire Net & Heures Supplémentaires (États-Unis)',
      subtitle: 'Estimez votre salaire net par période, l’apport exact des heures supplémentaires 1,5x et votre taux horaire net réel après impôts fédéraux, FICA et d’État.',
    },
    nav: { calculator: 'Calculateur', breakdown: 'Tableau Périodes', guide: 'Guide Paie', faq: 'FAQ', printSummary: 'Imprimer' },
    presets: { title: 'Profils Rapides', shiftWorker: 'Travail Posté', healthcareTech: 'Santé / Tech', retailHospitality: 'Commerce', highHoursSpecialist: 'Heures Élevées' },
    inputsPartial: {
      wageAndHours: 'Taux Horaire & Heures Supplémentaires',
      hourlyRate: 'Taux Horaire Base ($/h)',
      regularHoursPerWeek: 'Heures Normales / Sem.',
      weeksPerYear: 'Semaines / An',
      overtimeHoursPerWeek: 'Heures Supp. / Sem.',
      overtimeMultiplier: 'Multiplicateur Heures Supp.',
      taxAndSchedule: 'État, Statut Fiscal & Fréquence',
      state: 'État (50 États + DC)',
      filingStatus: 'Statut Fiscal',
      payFrequency: 'Fréquence de Paie',
      preTaxDeductions: 'Déductions Pré-Impôts',
      resetPrefs: 'Réinitialiser',
    },
    kpisPartial: {
      netTakeHome: 'Salaire Net Perçu',
      annualNet: 'Net Annuel',
      overtimeNetBoost: 'Gain Net Heures Supp.',
      trueNetHourly: 'Taux Horaire Net Réel',
      grossVsDeductions: 'Brut vs Impôts & Déductions',
    },
    actionsPartial: {
      copyLink: 'Copier le lien',
      copiedLink: 'Lien copié',
      shareWhatsApp: 'Partager WhatsApp',
      exportCsv: 'Exporter CSV',
      exportJson: 'Exporter JSON',
      importJson: 'Importer JSON',
      printReport: 'Imprimer',
    },
    editorialSummary: {
      s1Title: 'Convertir un salaire horaire US en salaire net annuel et mensuel',
      s1Body: 'Multipliez votre taux horaire par vos heures hebdomadaires et le nombre réel de semaines travaillées (50 ou 52), puis appliquez les déductions 401(k)/HSA, la déduction standard fédérale, FICA et l’impôt de l’État.',
      s2Title: 'Impact réel des heures supplémentaires (1,5x) après impôts',
      s2Body: 'Les heures supplémentaires à 1,5x augmentent le brut plus vite que le temps travaillé. La retenue ponctuelle sur une fiche de paie peut sembler élevée, mais l’impôt annuel réel dépend uniquement de votre revenu annuel total.',
      s3Title: 'Taux horaire net réel et semaines travaillées par an',
      s3Body: 'Le taux horaire net réel divise votre salaire net annuel par le total d’heures travaillées afin de comparer objectivement plusieurs offres d’emploi entre États.',
      faqTitle: 'Questions Fréquentes',
    },
  }),
  de: makeLocalizedBundle('de', {
    seo: {
      title: 'HourlyPayCue — US-Stundenlohn Netto & Überstunden Rechner',
      description: 'US-Stundenlohn in Netto-Gehalt umrechnen inkl. 1,5x Überstunden, Bundessteuer, FICA ($184.500 Grenze), Staatssteuer, 401(k)/HSA und echtem Netto-Stundenlohn.',
      h1: 'US-Stundenlohn zu Netto-Einkommen & Überstunden Rechner',
      subtitle: 'Berechnen Sie Brutto, Netto, den genauen Überstunden-Beitrag und Ihren echten Netto-Stundenlohn für alle 50 US-Bundesstaaten.',
    },
    nav: { calculator: 'Rechner', breakdown: 'Perioden-Tabelle', guide: 'Leitfaden', faq: 'FAQ', printSummary: 'Drucken' },
    presets: { title: 'Schnellvorlagen', shiftWorker: 'Schichtarbeit', healthcareTech: 'Pflege / Tech', retailHospitality: 'Einzelhandel', highHoursSpecialist: 'Vielarbeiter' },
    inputsPartial: {
      wageAndHours: 'Stundenlohn & Überstunden',
      hourlyRate: 'Basis-Stundenlohn ($/Std.)',
      regularHoursPerWeek: 'Reguläre Std. / Woche',
      weeksPerYear: 'Arbeitswochen / Jahr',
      overtimeHoursPerWeek: 'Überstunden / Woche',
      overtimeMultiplier: 'Überstunden-Faktor',
      taxAndSchedule: 'Bundesstaat, Steuerklasse & Turnus',
      state: 'Bundesstaat (50 + DC)',
      filingStatus: 'Steuerstatus',
      payFrequency: 'Auszahlungsrhythmus',
      preTaxDeductions: 'Vorsteuerabzüge',
      resetPrefs: 'Zurücksetzen',
    },
    kpisPartial: {
      netTakeHome: 'Netto-Auszahlung',
      annualNet: 'Jahresnetto',
      overtimeNetBoost: 'Netto-Plus durch Überstunden',
      trueNetHourly: 'Echter Netto-Stundenlohn',
      grossVsDeductions: 'Brutto vs. Steuern & Abzüge',
    },
    actionsPartial: {
      copyLink: 'Link kopieren',
      copiedLink: 'Kopiert',
      shareWhatsApp: 'Per WhatsApp teilen',
      exportCsv: 'CSV exportieren',
      exportJson: 'JSON exportieren',
      importJson: 'JSON importieren',
      printReport: 'Druckansicht',
    },
    editorialSummary: {
      s1Title: 'Stundenlohn in US-Jahres- und Monatsnetto umrechnen',
      s1Body: 'Multiplizieren Sie Stundenlohn, Wochenstunden und tatsächliche Arbeitswochen (z. B. 50 oder 52), ziehen Sie Vorsteuerbeiträge ab und berechnen Sie Bundessteuer, FICA und Staatssteuer.',
      s2Title: 'Reale Netto-Wirkung von 1,5x Überstunden nach Steuern',
      s2Body: 'Überstunden mit Faktor 1,5x steigern das Brutto überproportional. Einzelne Lohnabrechnungen wirken oft höher besteuert, maßgeblich ist jedoch die Jahressteuerlast.',
      s3Title: 'Echter Netto-Stundenlohn und Arbeitswochen pro Jahr',
      s3Body: 'Der echte Netto-Stundenlohn teilt das Jahresnetto durch alle geleisteten Arbeitsstunden und macht Jobangebote über Bundesstaaten hinweg vergleichbar.',
      faqTitle: 'Häufig gestellte Fragen',
    },
  }),
  pt: makeLocalizedBundle('pt', {
    seo: {
      title: 'HourlyPayCue — Calculadora de Valor por Hora a Salário Líquido e Horas Extras (EUA)',
      description: 'Converta o valor por hora nos EUA em salário líquido mensal e anual com horas extras 1,5x, impostos federais, FICA ($184.500), estaduais e taxa líquida real por hora.',
      h1: 'Calculadora de Valor por Hora para Salário Líquido e Horas Extras nos EUA',
      subtitle: 'Calcule salário bruto, líquido por período, ganho real de horas extras e valor líquido por hora trabalhada em todos os 50 estados + DC.',
    },
    nav: { calculator: 'Calculadora', breakdown: 'Tabela por Período', guide: 'Guia Salarial', faq: 'FAQ', printSummary: 'Imprimir' },
    presets: { title: 'Predefinições Rápidas', shiftWorker: 'Turnos', healthcareTech: 'Saúde / Tech', retailHospitality: 'Varejo e Hotelaria', highHoursSpecialist: 'Alta Carga' },
    inputsPartial: {
      wageAndHours: 'Valor por Hora e Horas Extras',
      hourlyRate: 'Valor Base ($/hora)',
      regularHoursPerWeek: 'Horas Regulares / Sem.',
      weeksPerYear: 'Semanas / Ano',
      overtimeHoursPerWeek: 'Horas Extras / Sem.',
      overtimeMultiplier: 'Multiplicador Hora Extra',
      taxAndSchedule: 'Estado, Estado Civil e Frequência',
      state: 'Estado Fiscal (50 + DC)',
      filingStatus: 'Estado Civil Fiscal',
      payFrequency: 'Frequência de Pagamento',
      preTaxDeductions: 'Deduções Pré-Impostos',
      resetPrefs: 'Redefinir Preferências',
    },
    kpisPartial: {
      netTakeHome: 'Salário Líquido',
      annualNet: 'Líquido Anual',
      overtimeNetBoost: 'Ganho Líquido de Horas Extras',
      trueNetHourly: 'Valor Líquido Real por Hora',
      grossVsDeductions: 'Bruto vs. Impostos e Deduções',
    },
    actionsPartial: {
      copyLink: 'Copiar Link',
      copiedLink: 'Link Copiado',
      shareWhatsApp: 'Enviar no WhatsApp',
      exportCsv: 'Exportar CSV',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      printReport: 'Imprimir Resumo',
    },
    editorialSummary: {
      s1Title: 'Como converter valor por hora nos EUA em salário líquido anual e mensal',
      s1Body: 'Multiplique o valor por hora pelas horas semanais e semanas trabalhadas no ano (50 ou 52), aplicando deduções 401(k)/HSA, dedução padrão federal, FICA e imposto estadual.',
      s2Title: 'Impacto real das horas extras (1,5x) após retenções',
      s2Body: 'As horas extras a 1,5x aceleram o salário bruto e, embora um holerite isolado possa reter mais imposto na fonte, o imposto real depende da renda anual total.',
      s3Title: 'Valor líquido real por hora e comparação entre ofertas',
      s3Body: 'Divida o salário líquido anual pelo total de horas trabalhadas para saber quanto realmente sobra por hora em cada estado americano.',
      faqTitle: 'Perguntas Frequentes',
    },
  }),
  ar: makeLocalizedBundle('ar', {
    seo: {
      title: 'HourlyPayCue — حاسبة الأجر بالساعة إلى الراتب الصافي والعمل الإضافي في أمريكا',
      description: 'حوّل الأجر بالساعة في أمريكا إلى الراتب الصافي الشهري والسنوي مع العمل الإضافي 1.5x وضرائب الدخل الفيدرالية والولاية وFICA ومعدل الساعة الصافي الحقيقي.',
      h1: 'حاسبة الأجر بالساعة إلى الراتب الصافي والعمل الإضافي في أمريكا',
      subtitle: 'احسب الراتب الإجمالي والصافي والأثر الفعلي للعمل الإضافي ومعدل الساعة الصافي الحقيقي عبر جميع الولايات الأمريكية.',
    },
    nav: { calculator: 'الحاسبة', breakdown: 'جدول الفترات', guide: 'الدليل', faq: 'الأسئلة الشائعة', printSummary: 'طباعة' },
    presets: { title: 'إعدادات سريعة', shiftWorker: 'عامل مناوبات', healthcareTech: 'رعاية صحية / تقنية', retailHospitality: 'تجزئة وضيافة', highHoursSpecialist: 'ساعات عمل مرتفعة' },
    inputsPartial: {
      wageAndHours: 'الأجر بالساعة وساعات العمل الإضافي',
      hourlyRate: 'الأجر الأساسي ($/ساعة)',
      regularHoursPerWeek: 'الساعات المنتظمة / أسبوع',
      weeksPerYear: 'أسابيع العمل / سنة',
      overtimeHoursPerWeek: 'ساعات إضافية / أسبوع',
      overtimeMultiplier: 'مضاعف العمل الإضافي',
      taxAndSchedule: 'الولاية والحالة الضريبية ودورة الدفع',
      state: 'الولاية (50 ولاية + DC)',
      filingStatus: 'الحالة الضريبية',
      payFrequency: 'دورة الراتب',
      preTaxDeductions: 'الخصومات قبل الضريبة',
      resetPrefs: 'إعادة تعيين التفضيلات',
    },
    kpisPartial: {
      netTakeHome: 'صافي الراتب المستلم',
      annualNet: 'الصافي السنوي',
      overtimeNetBoost: 'صافي إضافة العمل الإضافي',
      trueNetHourly: 'صافي الأجر الحقيقي للساعة',
      grossVsDeductions: 'الإجمالي مقابل الضرائب والخصومات',
    },
    actionsPartial: {
      copyLink: 'نسخ الرابط',
      copiedLink: 'تم النسخ',
      shareWhatsApp: 'مشاركة عبر واتساب',
      exportCsv: 'تصدير CSV',
      exportJson: 'تصدير JSON',
      importJson: 'استيراد JSON',
      printReport: 'طباعة الملخص',
    },
    editorialSummary: {
      s1Title: 'تحويل الأجر بالساعة إلى صافي راتب سنوي وشهري',
      s1Body: 'اضرب الأجر الأساسي في ساعات الأسبوع وعدد أسابيع العمل السنوية (50 أو 52) مع احتساب الخصم الفيدرالي القياسي وFICA وضريبة الولاية.',
      s2Title: 'الأثر الحقيقي للعمل الإضافي (1.5x) بعد الضرائب',
      s2Body: 'يرفع العمل الإضافي بمعدل 1.5x الدخل الإجمالي بسرعة، وتُظهر الحاسبة صافي الزيادة السنوية الفعلية بعد الضرائب.',
      s3Title: 'صافي الأجر الحقيقي للساعة ومقارنة العروض',
      s3Body: 'قسمة صافي الدخل السنوي على إجمالي ساعات العمل تكشف ما يتبقى لك فعلياً عن كل ساعة عمل.',
      faqTitle: 'الأسئلة الشائعة',
    },
  }),
  hi: makeLocalizedBundle('hi', {
    seo: {
      title: 'HourlyPayCue — US प्रति घंटा वेतन से नेट टेक-होम पे और ओवरटाइम कैलकुलेटर',
      description: 'US प्रति घंटा मजदूरी को 1.5x ओवरटाइम, फेडरल और स्टेट टैक्स, FICA ($184,500 कैप), 401(k)/HSA कटौती और वास्तविक नेट प्रति घंटा दर में बदलें।',
      h1: 'US प्रति घंटा वेतन से टेक-होम पे और ओवरटाइम कैलकुलेटर',
      subtitle: 'अपने प्रति घंटा वेतन, नियमित और 1.5x ओवरटाइम घंटों और सालाना कार्य सप्ताहों को सटीक नेट पे में बदलें।',
    },
    nav: { calculator: 'कैलकुलेटर', breakdown: 'पेचेक तालिका', guide: 'गाइड', faq: 'FAQ', printSummary: 'प्रिंट' },
    presets: { title: 'त्वरित प्रीसेट', shiftWorker: 'शिफ्ट वर्कर', healthcareTech: 'हेल्थकेयर / टेक', retailHospitality: 'रिटेल', highHoursSpecialist: 'अधिक घंटे विशेषज्ञ' },
    inputsPartial: {
      wageAndHours: 'प्रति घंटा दर और ओवरटाइम',
      hourlyRate: 'बेस दर ($/घंटा)',
      regularHoursPerWeek: 'नियमित घंटे / सप्ताह',
      weeksPerYear: 'कार्य सप्ताह / वर्ष',
      overtimeHoursPerWeek: 'ओवरटाइम घंटे / सप्ताह',
      overtimeMultiplier: 'ओवरटाइम गुणक',
      taxAndSchedule: 'राज्य, फाइलिंग स्थिति और वेतन आवृत्ति',
      state: 'राज्य (50 राज्य + DC)',
      filingStatus: 'फाइलिंग स्थिति',
      payFrequency: 'वेतन आवृत्ति',
      preTaxDeductions: 'प्री-टैक्स कटौतियाँ',
      resetPrefs: 'रीसेट करें',
    },
    kpisPartial: {
      netTakeHome: 'नेट टेक-होम पे',
      annualNet: 'वार्षिक नेट वेतन',
      overtimeNetBoost: 'नेट ओवरटाइम योगदान',
      trueNetHourly: 'वास्तविक नेट प्रति घंटा दर',
      grossVsDeductions: 'ग्रॉस बनाम टैक्स और कटौती',
    },
    actionsPartial: {
      copyLink: 'लिंक कॉपी करें',
      copiedLink: 'कॉपी हो गया',
      shareWhatsApp: 'WhatsApp पर शेयर करें',
      exportCsv: 'CSV निर्यात',
      exportJson: 'JSON निर्यात',
      importJson: 'JSON आयात',
      printReport: 'प्रिंट सारांश',
    },
  }),
  ru: makeLocalizedBundle('ru', {
    seo: {
      title: 'HourlyPayCue — Калькулятор почасовой ставки в США (Net Pay и Overtime 1.5x)',
      description: 'Переведите почасовую ставку в США в чистую зарплату на руки с учётом сверхурочных 1.5x, федерального налога, FICA ($184,500), налога штата и 401(k)/HSA.',
      h1: 'Калькулятор почасовой оплаты, переработок (1.5x) и чистого дохода в США',
      subtitle: 'Точный расчёт чистой зарплаты по периодам, реального вклада сверхурочных и чистой почасовой ставки после всех налогов и вычетов.',
    },
    nav: { calculator: 'Калькулятор', breakdown: 'Таблица выплат', guide: 'Руководство', faq: 'Вопросы', printSummary: 'Печать' },
    presets: { title: 'Быстрые сценарии', shiftWorker: 'Сменная работа', healthcareTech: 'Медицина / IT', retailHospitality: 'Ритейл', highHoursSpecialist: 'Макс. загрузка' },
    inputsPartial: {
      wageAndHours: 'Почасовая ставка и переработки',
      hourlyRate: 'Базовая ставка ($/ч)',
      regularHoursPerWeek: 'Обычные часы / нед.',
      weeksPerYear: 'Рабочих недель / год',
      overtimeHoursPerWeek: 'Сверхурочные / нед.',
      overtimeMultiplier: 'Коэффициент overtime',
      taxAndSchedule: 'Штат, налоговый статус и график',
      state: 'Штат (50 штатов + DC)',
      filingStatus: 'Налоговый статус',
      payFrequency: 'Частота выплат',
      preTaxDeductions: 'Доналоговые вычеты',
      resetPrefs: 'Сбросить настройки',
    },
    kpisPartial: {
      netTakeHome: 'Чистая зарплата (Net)',
      annualNet: 'Годовой чистый доход',
      overtimeNetBoost: 'Чистый доход от overtime',
      trueNetHourly: 'Чистая ставка за час',
      grossVsDeductions: 'Брутто и структура налогов',
    },
    actionsPartial: {
      copyLink: 'Копировать ссылку',
      copiedLink: 'Скопировано',
      shareWhatsApp: 'Поделиться в WhatsApp',
      exportCsv: 'Экспорт CSV',
      exportJson: 'Экспорт JSON',
      importJson: 'Импорт JSON',
      printReport: 'Печать отчёта',
    },
  }),
  zh: makeLocalizedBundle('zh', {
    seo: {
      title: 'HourlyPayCue — 美国时薪转税后净工资与加班费 (1.5x) 计算器',
      description: '精准计算美国时薪税后到手收入、1.5倍加班费净收益、联邦税、FICA（$184,500社保上限）、各州所得税、401(k)/HSA 扣款及真实税后时薪。',
      h1: '美国时薪转税后到手工资与加班费计算器',
      subtitle: '输入基础时薪、常规与加班工时及年工作周数，即时计算各发薪周期净收入、加班净增量和真实净时薪。',
    },
    nav: { calculator: '计算器', breakdown: '周期明细表', guide: '薪资指南', faq: '常见问题', printSummary: '打印摘要' },
    presets: { title: '快速预设', shiftWorker: '轮班工人', healthcareTech: '医疗 / 技术顾问', retailHospitality: '零售与餐饮', highHoursSpecialist: '高工时专家' },
    inputsPartial: {
      wageAndHours: '时薪与加班工时',
      hourlyRate: '基础时薪 ($/小时)',
      regularHoursPerWeek: '每周常规工时',
      weeksPerYear: '每年工作周数',
      overtimeHoursPerWeek: '每周加班工时',
      overtimeMultiplier: '加班倍率',
      taxAndSchedule: '州别、报税身份与发薪周期',
      state: '所在州 (50州 + DC)',
      filingStatus: '报税身份',
      payFrequency: '发薪频率',
      preTaxDeductions: '税前扣除项',
      resetPrefs: '重置已存偏好',
    },
    kpisPartial: {
      netTakeHome: '税后净收入',
      annualNet: '年度净收入',
      overtimeNetBoost: '加班净增收入',
      trueNetHourly: '真实税后时薪',
      grossVsDeductions: '税前总薪资与扣税明细',
    },
    actionsPartial: {
      copyLink: '复制分享链接',
      copiedLink: '已复制',
      shareWhatsApp: '分享到 WhatsApp',
      exportCsv: '导出 CSV',
      exportJson: '导出 JSON',
      importJson: '导入 JSON',
      printReport: '打印摘要',
    },
  }),
  ja: makeLocalizedBundle('ja', {
    seo: {
      title: 'HourlyPayCue — 米国時給・残業代 (1.5x) 手取り給与計算ツール',
      description: '米国の時給から1.5倍残業代、連邦税、FICA（$184,500上限）、州税、401(k)/HSA控除後の手取り額と実質手取り時給を瞬時に算出。',
      h1: '米国 時給・残業代 (1.5x) 手取り給与計算機',
      subtitle: '基本時給、通常時間・残業時間、年間稼働週数から、各給与サイクルの手取り額と実質手取り時給を正確に計算します。',
    },
    nav: { calculator: '計算機', breakdown: '期間別内訳', guide: '給与ガイド', faq: 'よくある質問', printSummary: '印刷' },
    presets: { title: 'クイック設定', shiftWorker: 'シフト勤務', healthcareTech: '医療 / IT契約', retailHospitality: '小売・接客', highHoursSpecialist: '高稼働専門職' },
    inputsPartial: {
      wageAndHours: '時給・残業スケジュール',
      hourlyRate: '基本時給 ($/時間)',
      regularHoursPerWeek: '週あたり通常時間',
      weeksPerYear: '年間稼働週数',
      overtimeHoursPerWeek: '週あたり残業時間',
      overtimeMultiplier: '残業倍率',
      taxAndSchedule: '州・申告区分・支給頻度',
      state: '州 (全50州 + DC)',
      filingStatus: '連邦申告区分',
      payFrequency: '支給頻度',
      preTaxDeductions: '税引前控除',
      resetPrefs: '設定をリセット',
    },
    kpisPartial: {
      netTakeHome: '手取り給与',
      annualNet: '年間手取り額',
      overtimeNetBoost: '残業による手取り増',
      trueNetHourly: '実質手取り時給',
      grossVsDeductions: '総支給 vs 税金・控除内訳',
    },
    actionsPartial: {
      copyLink: '共有リンクをコピー',
      copiedLink: 'コピー完了',
      shareWhatsApp: 'WhatsAppで共有',
      exportCsv: 'CSV出力',
      exportJson: 'JSON出力',
      importJson: 'JSON読込',
      printReport: 'サマリー印刷',
    },
  }),
};

export function detectInitialLanguage(): SupportedLang {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang')?.toLowerCase() as SupportedLang | undefined;
  if (queryLang && queryLang in TRANSLATIONS) {
    return queryLang;
  }
  try {
    const stored = window.localStorage.getItem('hourlypaycue_lang') as SupportedLang | null;
    if (stored && stored in TRANSLATIONS) {
      return stored;
    }
  } catch {
    // ignore storage errors
  }
  const navLang = (navigator.language || 'en').slice(0, 2).toLowerCase() as SupportedLang;
  if (navLang in TRANSLATIONS) {
    return navLang;
  }
  return 'en';
}
