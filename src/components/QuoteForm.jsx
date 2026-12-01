import {
  Clock,
  Layers,
  PackagePlus,
  RotateCcw,
  Scale,
  Settings2,
  Store,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import { formatBRL } from '../utils/calculations';
import { SALES_CHANNELS } from '../utils/storage';

export function QuoteForm({
  quote,
  onUpdateQuote,
  onResetQuote,
  filaments,
  onOpenSettings,
}) {
  const handleField = (field, value) => {
    onUpdateQuote({ ...quote, [field]: value });
  };

  const handleNumberField = (field, raw) => {
    if (raw === '') {
      handleField(field, '');
      return;
    }
    const parsed = Number(raw);
    handleField(field, Number.isFinite(parsed) && parsed >= 0 ? raw : '0');
  };

  const markupValue = Number(quote.markup) || 2.5;
  const markupPercent = ((markupValue - 1.5) / (4.0 - 1.5)) * 100;

  return (
    <div className="space-y-6">
      {/* Section: Dados do Fatiador */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-5 flex items-center justify-between gap-2">
          <div>
            <h1 className="text-base font-semibold text-slate-900 dark:text-white">
              Dados da Peça
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Preencha os parâmetros do fatiador — o orçamento atualiza ao vivo
            </p>
          </div>
          <button
            type="button"
            onClick={onResetQuote}
            title="Limpar campos do orçamento"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Limpar
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Select de Filamento */}
          <div className="space-y-1.5 sm:col-span-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="filamentId"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                <Layers className="h-3.5 w-3.5 text-indigo-500" />
                Filamento
              </label>
              <button
                type="button"
                onClick={onOpenSettings}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                <Settings2 className="h-3 w-3" />
                Gerenciar filamentos
              </button>
            </div>
            <select
              id="filamentId"
              value={quote.filamentId}
              onChange={(e) => handleField('filamentId', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800"
            >
              {filaments.map((fil) => (
                <option key={fil.id} value={fil.id}>
                  {fil.name} — {formatBRL(fil.pricePerKg)}/kg
                </option>
              ))}
            </select>
          </div>

          {/* Peso da Peça */}
          <div className="space-y-1.5">
            <label
              htmlFor="weightGrams"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              <Scale className="h-3.5 w-3.5 text-sky-500" />
              Peso da Peça
            </label>
            <div className="relative">
              <input
                id="weightGrams"
                type="number"
                min="0"
                step="0.1"
                placeholder="0"
                value={quote.weightGrams}
                onChange={(e) => handleNumberField('weightGrams', e.target.value)}
                className="font-mono-num w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-10 pl-3.5 text-sm font-medium text-slate-900 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800"
              />
              <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-xs font-semibold text-slate-400">
                g
              </span>
            </div>
          </div>

          {/* Tempo de Impressão (Horas e Minutos lado a lado) */}
          <div className="space-y-1.5">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <Clock className="h-3.5 w-3.5 text-amber-500" />
              Tempo de Impressão
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="relative">
                <input
                  id="printHours"
                  aria-label="Horas de impressão"
                  type="number"
                  min="0"
                  step="1"
                  placeholder="0"
                  value={quote.printHours}
                  onChange={(e) => handleNumberField('printHours', e.target.value)}
                  className="font-mono-num w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-9 pl-3.5 text-sm font-medium text-slate-900 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800"
                />
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs font-semibold text-slate-400">
                  h
                </span>
              </div>
              <div className="relative">
                <input
                  id="printMinutes"
                  aria-label="Minutos de impressão"
                  type="number"
                  min="0"
                  max="59"
                  step="1"
                  placeholder="0"
                  value={quote.printMinutes}
                  onChange={(e) => handleNumberField('printMinutes', e.target.value)}
                  className="font-mono-num w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-11 pl-3.5 text-sm font-medium text-slate-900 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800"
                />
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs font-semibold text-slate-400">
                  min
                </span>
              </div>
            </div>
          </div>

          {/* Tempo de Pós-processamento */}
          <div className="space-y-1.5">
            <label
              htmlFor="postProcessMinutes"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              <Wrench className="h-3.5 w-3.5 text-emerald-500" />
              Pós-processamento
            </label>
            <div className="relative">
              <input
                id="postProcessMinutes"
                type="number"
                min="0"
                step="1"
                placeholder="0"
                value={quote.postProcessMinutes}
                onChange={(e) => handleNumberField('postProcessMinutes', e.target.value)}
                className="font-mono-num w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-12 pl-3.5 text-sm font-medium text-slate-900 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800"
              />
              <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-xs font-semibold text-slate-400">
                min
              </span>
            </div>
            <p className="text-[11px] text-slate-400 dark:text-slate-500">
              Remoção de suportes, lixa, limpeza, embalagem
            </p>
          </div>

          {/* Custos Extras */}
          <div className="space-y-1.5">
            <label
              htmlFor="extraCosts"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              <PackagePlus className="h-3.5 w-3.5 text-violet-500" />
              Custos Extras
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-xs font-semibold text-slate-400">
                R$
              </span>
              <input
                id="extraCosts"
                type="number"
                min="0"
                step="0.5"
                placeholder="0,00"
                value={quote.extraCosts}
                onChange={(e) => handleNumberField('extraCosts', e.target.value)}
                className="font-mono-num w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-3.5 pl-10 text-sm font-medium text-slate-900 transition outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-slate-800"
              />
            </div>
            <p className="text-[11px] text-slate-400 dark:text-slate-500">
              Ímãs, parafusos, argolas, caixa de envio
            </p>
          </div>
        </div>
      </section>

      {/* Section: Canal de Venda & Markup */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-6">
          {/* Canal de Venda */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Store className="h-4 w-4 text-indigo-500" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Canal de Venda
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {SALES_CHANNELS.map((ch) => {
                const isSelected = quote.channelId === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleField('channelId', ch.id)}
                    className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/80 ring-2 ring-indigo-600/20 dark:border-indigo-400 dark:bg-indigo-950/50 dark:ring-indigo-400/20'
                        : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-slate-700 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold ${
                        isSelected
                          ? 'text-indigo-700 dark:text-indigo-300'
                          : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {ch.label}
                    </span>
                    <span
                      className={`font-mono-num mt-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${
                        isSelected
                          ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                          : 'bg-slate-200/80 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {ch.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            {quote.channelId === 'custom' && (
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-indigo-200/80 bg-indigo-50/40 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/20">
                <div className="space-y-1">
                  <label
                    htmlFor="customPercentFee"
                    className="text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Comissão (%)
                  </label>
                  <div className="relative">
                    <input
                      id="customPercentFee"
                      type="number"
                      min="0"
                      max="95"
                      step="0.5"
                      value={quote.customPercentFee}
                      onChange={(e) => handleNumberField('customPercentFee', e.target.value)}
                      className="font-mono-num w-full rounded-lg border border-slate-200 bg-white py-2 pr-8 pl-3 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs text-slate-400">
                      %
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="customFixedFee"
                    className="text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Taxa Fixa (R$)
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-xs text-slate-400">
                      R$
                    </span>
                    <input
                      id="customFixedFee"
                      type="number"
                      min="0"
                      step="0.5"
                      value={quote.customFixedFee}
                      onChange={(e) => handleNumberField('customFixedFee', e.target.value)}
                      className="font-mono-num w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <hr className="border-slate-100 dark:border-slate-800" />

          {/* Slider de Markup */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="markupSlider"
                className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white"
              >
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                Markup (Multiplicador de Lucro)
              </label>
              <span className="font-mono-num rounded-lg bg-indigo-50 px-2.5 py-1 text-sm font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                {markupValue.toFixed(2).replace('.', ',')}x
              </span>
            </div>

            <div className="pt-1">
              <input
                id="markupSlider"
                type="range"
                min="1.5"
                max="4.0"
                step="0.05"
                value={markupValue}
                onChange={(e) => handleField('markup', parseFloat(e.target.value))}
                style={{
                  background: `linear-gradient(to right, #4f46e5 0%, #4f46e5 ${markupPercent}%, var(--slider-track) ${markupPercent}%, var(--slider-track) 100%)`,
                }}
                className="calc-slider h-2 w-full rounded-full"
              />
              <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-slate-400 dark:text-slate-500">
                <span>1.5x (Competitivo)</span>
                <span>2.5x (Recomendado)</span>
                <span>4.0x (Premium)</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
