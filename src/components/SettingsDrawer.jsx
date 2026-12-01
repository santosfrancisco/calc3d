import { useState, useEffect } from 'react';
import {
  AlertTriangle,
  Cpu,
  Layers,
  Plus,
  RotateCcw,
  Sliders,
  Trash2,
  UserCheck,
  X,
  Zap,
} from 'lucide-react';
import { formatBRL } from '../utils/calculations';

export function SettingsDrawer({
  isOpen,
  onClose,
  machineSettings,
  onUpdateMachineSettings,
  onResetMachineSettings,
  filaments,
  onAddFilament,
  onDeleteFilament,
  onResetFilaments,
}) {
  const [newFilamentName, setNewFilamentName] = useState('');
  const [newFilamentPrice, setNewFilamentPrice] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleMachineChange = (field, rawValue) => {
    const parsed = rawValue === '' ? '' : Number(rawValue);
    onUpdateMachineSettings({
      ...machineSettings,
      [field]: rawValue === '' ? 0 : Number.isFinite(parsed) && parsed >= 0 ? parsed : 0,
    });
  };

  const handleAddFilamentSubmit = (e) => {
    e.preventDefault();
    const trimmedName = newFilamentName.trim();
    const parsedPrice = parseFloat(String(newFilamentPrice).replace(',', '.'));

    if (!trimmedName) {
      setFormError('Informe o nome do filamento.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setFormError('Informe um preço válido maior que zero.');
      return;
    }

    onAddFilament({
      id: `fil-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmedName,
      pricePerKg: parsedPrice,
    });

    setNewFilamentName('');
    setNewFilamentPrice('');
    setFormError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity"
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Configurações da Máquina e Filamentos"
        className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
              <Sliders className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Configurações da Máquina
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Salvo automaticamente no navegador (localStorage)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar configurações"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
          {/* Section 1: Custos Fixos */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Parâmetros da Impressora e Operação
              </h3>
              <button
                type="button"
                onClick={onResetMachineSettings}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restaurar padrão
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="kwhPrice"
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  <Zap className="h-3.5 w-3.5 text-amber-500" />
                  Preço do kWh (R$)
                </label>
                <input
                  id="kwhPrice"
                  type="number"
                  min="0"
                  step="0.01"
                  value={machineSettings.kwhPrice}
                  onChange={(e) => handleMachineChange('kwhPrice', e.target.value)}
                  className="font-mono-num w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="printerWatts"
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  <Cpu className="h-3.5 w-3.5 text-sky-500" />
                  Consumo da Impressora (W)
                </label>
                <input
                  id="printerWatts"
                  type="number"
                  min="0"
                  step="10"
                  value={machineSettings.printerWatts}
                  onChange={(e) => handleMachineChange('printerWatts', e.target.value)}
                  className="font-mono-num w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="depreciationPerHour"
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  <Sliders className="h-3.5 w-3.5 text-indigo-500" />
                  Depreciação/Manut. (R$/h)
                </label>
                <input
                  id="depreciationPerHour"
                  type="number"
                  min="0"
                  step="0.1"
                  value={machineSettings.depreciationPerHour}
                  onChange={(e) => handleMachineChange('depreciationPerHour', e.target.value)}
                  className="font-mono-num w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="manualHourRate"
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  <UserCheck className="h-3.5 w-3.5 text-emerald-500" />
                  Valor Hora Manual (R$/h)
                </label>
                <input
                  id="manualHourRate"
                  type="number"
                  min="0"
                  step="1"
                  value={machineSettings.manualHourRate}
                  onChange={(e) => handleMachineChange('manualHourRate', e.target.value)}
                  className="font-mono-num w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label
                  htmlFor="failureRate"
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  <AlertTriangle className="h-3.5 w-3.5 text-rose-500" />
                  Taxa de Falha (%)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="failureRate"
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    value={machineSettings.failureRate}
                    onChange={(e) => handleMachineChange('failureRate', e.target.value)}
                    className="font-mono-num w-28 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800"
                  />
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Margem de segurança sobre material e hora-máquina para cobrir eventuais falhas.
                  </span>
                </div>
              </div>
            </div>
          </section>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* Section 2: Mini-CRUD de Filamentos */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Filamentos Salvos ({filaments.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={onResetFilaments}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Padrões
              </button>
            </div>

            {/* Add Filament Form */}
            <form
              onSubmit={handleAddFilamentSubmit}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1fr_130px_auto]">
                <input
                  type="text"
                  placeholder="Ex: PLA Silk Dourado"
                  value={newFilamentName}
                  onChange={(e) => {
                    setNewFilamentName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 transition outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500"
                />
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-xs font-medium text-slate-400">
                    R$/kg
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="120,00"
                    value={newFilamentPrice}
                    onChange={(e) => {
                      setNewFilamentPrice(e.target.value);
                      if (formError) setFormError('');
                    }}
                    className="font-mono-num w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-12 text-sm text-slate-900 placeholder-slate-400 transition outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700 active:scale-[0.98]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Adicionar</span>
                </button>
              </div>
              {formError && (
                <p className="mt-2 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {formError}
                </p>
              )}
            </form>

            {/* Filaments List */}
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
              {filaments.map((filament) => (
                <li
                  key={filament.id}
                  className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                      {filament.name}
                    </p>
                    <p className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                      {formatBRL(filament.pricePerKg)} / kg ·{' '}
                      {formatBRL(filament.pricePerKg / 1000)} / g
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteFilament(filament.id)}
                    disabled={filaments.length <= 1}
                    title={
                      filaments.length <= 1
                        ? 'Mantenha pelo menos 1 filamento cadastrado'
                        : `Excluir ${filament.name}`
                    }
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-900/80">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
          >
            Concluir
          </button>
        </div>
      </aside>
    </div>
  );
}
