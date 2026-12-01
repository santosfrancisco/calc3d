import { useEffect, useMemo, useState } from 'react';
import { FinancialSummary } from './components/FinancialSummary';
import { Header } from './components/Header';
import { QuoteForm } from './components/QuoteForm';
import { SettingsDrawer } from './components/SettingsDrawer';
import { calculatePricing } from './utils/calculations';
import {
  DEFAULT_FILAMENTS,
  DEFAULT_MACHINE_SETTINGS,
  SALES_CHANNELS,
  STORAGE_KEYS,
  loadFilaments,
  loadMachineSettings,
  saveFilaments,
  saveMachineSettings,
} from './utils/storage';

const createInitialQuote = (defaultFilamentId) => ({
  filamentId: defaultFilamentId,
  weightGrams: '45',
  printHours: '2',
  printMinutes: '30',
  postProcessMinutes: '10',
  extraCosts: '0',
  channelId: 'direct',
  customPercentFee: '12',
  customFixedFee: '0',
  markup: 2.5,
});

export function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const [machineSettings, setMachineSettings] = useState(loadMachineSettings);
  const [filaments, setFilaments] = useState(loadFilaments);
  const [quote, setQuote] = useState(() => createInitialQuote(loadFilaments()[0]?.id || ''));
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Sync dark mode class & localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  // Persist machine settings
  useEffect(() => {
    saveMachineSettings(machineSettings);
  }, [machineSettings]);

  // Persist filaments list
  useEffect(() => {
    saveFilaments(filaments);
  }, [filaments]);

  // Ensure selected filamentId remains valid if the selected filament is deleted
  useEffect(() => {
    if (filaments.length > 0 && !filaments.some((f) => f.id === quote.filamentId)) {
      setQuote((prev) => ({ ...prev, filamentId: filaments[0].id }));
    }
  }, [filaments, quote.filamentId]);

  const selectedFilament = useMemo(
    () => filaments.find((f) => f.id === quote.filamentId) || filaments[0],
    [filaments, quote.filamentId]
  );

  const activeChannel = useMemo(() => {
    const preset = SALES_CHANNELS.find((c) => c.id === quote.channelId) || SALES_CHANNELS[0];
    if (preset.id === 'custom') {
      return {
        ...preset,
        percentFee: quote.customPercentFee,
        fixedFee: quote.customFixedFee,
      };
    }
    return preset;
  }, [quote.channelId, quote.customPercentFee, quote.customFixedFee]);

  const pricingResult = useMemo(
    () =>
      calculatePricing({
        quote,
        machine: machineSettings,
        filament: selectedFilament,
        channel: activeChannel,
      }),
    [quote, machineSettings, selectedFilament, activeChannel]
  );

  const handleAddFilament = (newFilament) => {
    setFilaments((prev) => [...prev, newFilament]);
    setQuote((prev) => ({ ...prev, filamentId: newFilament.id }));
  };

  const handleDeleteFilament = (id) => {
    setFilaments((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((f) => f.id !== id);
    });
  };

  const handleResetQuote = () => {
    setQuote({
      filamentId: filaments[0]?.id || '',
      weightGrams: '',
      printHours: '',
      printMinutes: '',
      postProcessMinutes: '',
      extraCosts: '',
      channelId: 'direct',
      customPercentFee: '0',
      customFixedFee: '0',
      markup: 2.5,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        filamentCount={filaments.length}
      />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[3fr_2fr] lg:gap-8">
          {/* Coluna Esquerda: Inputs da Peça (60%) */}
          <QuoteForm
            quote={quote}
            onUpdateQuote={setQuote}
            onResetQuote={handleResetQuote}
            filaments={filaments}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />

          {/* Coluna Direita: Card de Resultado Sticky (40%) */}
          <FinancialSummary
            result={pricingResult}
            quote={quote}
            filament={selectedFilament}
            channel={activeChannel}
          />
        </div>
      </main>

      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        machineSettings={machineSettings}
        onUpdateMachineSettings={setMachineSettings}
        onResetMachineSettings={() => setMachineSettings(DEFAULT_MACHINE_SETTINGS)}
        filaments={filaments}
        onAddFilament={handleAddFilament}
        onDeleteFilament={handleDeleteFilament}
        onResetFilaments={() => setFilaments(DEFAULT_FILAMENTS)}
      />
    </div>
  );
}

export default App;
