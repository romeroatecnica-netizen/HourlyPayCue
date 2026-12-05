import { useEffect, useMemo, useState } from 'react';
import {
  calculateHourlyPay,
  DEFAULT_INPUT,
  HourlyPayInput,
  sanitizeHourlyInput,
} from './utils/hourlyPayEngine';
import { detectInitialLanguage, SupportedLang, TRANSLATIONS } from './i18n/translations';
import { syncHeadSeoAndSchema } from './utils/seo';
import {
  loadPersistedState,
  persistPreferences,
  persistScenarios,
  resetPersistedPreferences,
  SavedScenario,
} from './utils/storageAndExport';
import { HeaderBar } from './components/HeaderBar';
import { CalculatorWorkspace } from './components/CalculatorWorkspace';
import { EditorialSeoSection } from './components/EditorialSeoSection';

export default function App() {
  const [lang, setLang] = useState<SupportedLang>(() => detectInitialLanguage());
  const initial = useMemo(() => loadPersistedState(), []);
  const [input, setInput] = useState<HourlyPayInput>(initial.input);
  const [notes, setNotes] = useState<string>(initial.notes);
  const [scenarios, setScenarios] = useState<SavedScenario[]>(initial.scenarios);

  const t = TRANSLATIONS[lang] ?? TRANSLATIONS.en;

  useEffect(() => {
    syncHeadSeoAndSchema(lang, t);
    try {
      window.localStorage.setItem('hourlypaycue_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, t]);

  useEffect(() => {
    persistPreferences(input, notes);
  }, [input, notes]);

  useEffect(() => {
    persistScenarios(scenarios);
  }, [scenarios]);

  const result = useMemo(() => calculateHourlyPay(input), [input]);

  const handleChangeLang = (nextLang: SupportedLang) => {
    setLang(nextLang);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    }
  };

  const handleResetPreferences = () => {
    resetPersistedPreferences();
    setInput({ ...DEFAULT_INPUT });
    setNotes('');
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#h=')) {
      window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}`);
    }
  };

  const handleSaveScenario = (name: string) => {
    const entry: SavedScenario = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      savedAt: new Date().toISOString(),
      input: result.sanitizedInput,
      notes,
    };
    setScenarios((prev) => [entry, ...prev].slice(0, 12));
  };

  const handleLoadScenario = (scenario: SavedScenario) => {
    setInput(sanitizeHourlyInput(scenario.input));
    setNotes(scenario.notes ?? '');
  };

  const handleDeleteScenario = (id: string) => {
    setScenarios((prev) => prev.filter((item) => item.id !== id));
  };

  const handleImportScenarioData = (importedInput: Partial<HourlyPayInput>, importedNotes?: string) => {
    setInput(sanitizeHourlyInput(importedInput));
    if (typeof importedNotes === 'string') {
      setNotes(importedNotes);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <HeaderBar t={t} onPrint={() => window.print()} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <CalculatorWorkspace
          lang={lang}
          onChangeLang={handleChangeLang}
          t={t}
          input={input}
          onChangeInput={setInput}
          notes={notes}
          onChangeNotes={setNotes}
          onResetPreferences={handleResetPreferences}
          result={result}
          scenarios={scenarios}
          onSaveScenario={handleSaveScenario}
          onLoadScenario={handleLoadScenario}
          onDeleteScenario={handleDeleteScenario}
          onImportScenarioData={handleImportScenarioData}
        />

        <EditorialSeoSection t={t} />
      </main>
    </div>
  );
}
