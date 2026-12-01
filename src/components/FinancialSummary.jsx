import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Layers,
  Receipt,
  Store,
  TrendingUp,
  Wrench,
  Zap,
} from 'lucide-react';
import { formatBRL, formatPercent } from '../utils/calculations';

export function FinancialSummary({ result, quote, filament, channel }) {
  const [copied, setCopied] = useState(false);

  const hasInputs = result.totalProductionCost > 0;

  const breakdownRows = [
    {
      id: 'material',
      label: 'Custo de Material',
      sublabel: filament ? `${filament.name} (${quote.weightGrams || 0}g)` : null,
      value: result.materialCost,
      icon: Layers,
      dotColor: 'bg-sky-500',
    },
    {
      id: 'energy-machine',
      label: 'Energia + Máquina',
      sublabel:
        result.totalPrintHours > 0
          ? `${result.totalPrintHours.toFixed(1).replace('.', ',')}h de impressão`
          : null,
      value: result.energyAndMachineCost,
      icon: Zap,
      dotColor: 'bg-amber-500',
    },
    {
      id: 'labor-extras',
      label: 'Mão de Obra + Extras',
      sublabel:
        quote.postProcessMinutes > 0 || quote.extraCosts > 0
          ? `${quote.postProcessMinutes || 0}min pós + extras`
          : null,
      value: result.laborAndExtrasCost,
      icon: Wrench,
      dotColor: 'bg-violet-500',
    },
    {
      id: 'failure',
      label: 'Reserva de Falha',
      sublabel: 'Margem de segurança',
      value: result.failureReserve,
      icon: AlertTriangle,
      dotColor: 'bg-rose-500',
    },
    {
      id: 'marketplace',
      label: 'Taxas de Marketplace',
      sublabel: `${channel.label} (${channel.percentFee}%${
        channel.fixedFee > 0 ? ` + ${formatBRL(channel.fixedFee)}` : ''
      })`,
      value: result.marketplaceFee,
      icon: Store,
      dotColor: 'bg-orange-500',
    },
  ];

  // Visual stacked bar segments relative to finalPrice
  const totalForBar = result.finalPrice > 0 ? result.finalPrice : 1;
  const barSegments = [
    { label: 'Material', value: result.materialCost, color: 'bg-sky-500' },
    { label: 'Energia/Máq.', value: result.energyAndMachineCost, color: 'bg-amber-500' },
    { label: 'Mão de Obra', value: result.laborAndExtrasCost, color: 'bg-violet-500' },
    { label: 'Falha', value: result.failureReserve, color: 'bg-rose-500' },
    { label: 'Taxas', value: result.marketplaceFee, color: 'bg-orange-500' },
    { label: 'Lucro', value: result.netProfit, color: 'bg-emerald-500' },
  ];

  const handleCopySummary = async () => {
    const printH = Number(quote.printHours) || 0;
    const printM = Number(quote.printMinutes) || 0;
    const summaryText = [
      '📦 *Orçamento Calc3D*',
      `• Material: ${filament?.name || 'Filamento'} (${quote.weightGrams || 0}g)`,
      `• Tempo de impressão: ${printH}h ${printM}min`,
      `• Canal de venda: ${channel.label}`,
      '',
      `💰 *Preço Final Sugerido: ${formatBRL(result.finalPrice)}*`,
      `📈 Lucro Líquido Real: ${formatBRL(result.netProfit)} (${formatPercent(
        result.netMarginPercent
      )} de margem)`,
      '',
      'Detalhamento de Custos:',
      `- Material: ${formatBRL(result.materialCost)}`,
      `- Energia + Máquina: ${formatBRL(result.energyAndMachineCost)}`,
      `- Mão de Obra + Extras: ${formatBRL(result.laborAndExtrasCost)}`,
      `- Reserva de Falha: ${formatBRL(result.failureReserve)}`,
      `- Taxas de Marketplace: ${formatBRL(result.marketplaceFee)}`,
      `- Custo Total de Produção: ${formatBRL(result.totalProductionCost)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for non-clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="lg:sticky lg:top-24">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* Top Highlight Banner */}
        <div className="bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white dark:from-indigo-600 dark:via-indigo-700 dark:to-violet-800">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-indigo-100 uppercase">
              <Receipt className="h-3.5 w-3.5" />
              Preço Final Sugerido
            </span>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs">
              {channel.label}
            </span>
          </div>

          <div className="font-mono-num mt-3 text-4xl font-extrabold tracking-tight sm:text-[42px]">
            {formatBRL(result.finalPrice)}
          </div>

          {/* Sub-destaque: Lucro Líquido Real */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/12 px-3.5 py-2.5 backdrop-blur-xs">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-300" />
              <span className="text-xs font-medium text-indigo-50">Lucro Líquido Real</span>
            </div>
            <div className="font-mono-num flex items-center gap-2 text-sm font-bold text-white">
              <span>{formatBRL(result.netProfit)}</span>
              <span className="rounded-md bg-emerald-400/20 px-1.5 py-0.5 text-xs font-semibold text-emerald-200">
                {formatPercent(result.netMarginPercent)}
              </span>
            </div>
          </div>
        </div>

        {/* Visual Distribution Bar */}
        <div className="border-b border-slate-100 px-6 py-4 dark:border-slate-800">
          <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
            <span>Composição do preço</span>
            <span className="font-mono-num">
              Custo base: {formatBRL(result.totalProductionCost)}
            </span>
          </div>
          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            {hasInputs &&
              barSegments.map((seg) => {
                const widthPct = (seg.value / totalForBar) * 100;
                if (widthPct <= 0) return null;
                return (
                  <div
                    key={seg.label}
                    style={{ width: `${widthPct}%` }}
                    title={`${seg.label}: ${formatBRL(seg.value)}`}
                    className={`${seg.color} transition-all duration-300`}
                  />
                );
              })}
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="px-6 py-5">
          <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
            Detalhamento de Custos
          </h3>

          <ul className="space-y-3">
            {breakdownRows.map((row) => {
              const Icon = row.icon;
              return (
                <li key={row.id} className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${row.dotColor}`} />
                    <Icon className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-700 dark:text-slate-200">
                        {row.label}
                      </p>
                      {row.sublabel && (
                        <p className="truncate text-[11px] text-slate-400 dark:text-slate-500">
                          {row.sublabel}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="font-mono-num shrink-0 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {formatBRL(row.value)}
                  </span>
                </li>
              );
            })}
          </ul>

          {/* Copy Action */}
          <div className="mt-6">
            <button
              type="button"
              onClick={handleCopySummary}
              disabled={!hasInputs}
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${
                copied
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/25'
                  : 'bg-slate-900 text-white shadow-sm hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Resumo Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copiar Resumo</span>
                </>
              )}
            </button>
            {!hasInputs && (
              <p className="mt-2 text-center text-[11px] text-slate-400 dark:text-slate-500">
                Informe peso ou tempo de impressão para gerar o orçamento.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
