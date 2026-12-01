export function formatBRL(value) {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(safe);
}

export function formatPercent(value) {
  const safe = Number.isFinite(value) ? value : 0;
  return `${safe.toFixed(1).replace('.', ',')}%`;
}

export function toPositiveNumber(value) {
  const parsed = typeof value === 'number' ? value : parseFloat(String(value).replace(',', '.'));
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return parsed;
}

/**
 * Computes real-time 3D printing pricing breakdown.
 */
export function calculatePricing({ quote, machine, filament, channel }) {
  const weightGrams = toPositiveNumber(quote.weightGrams);
  const printHours = toPositiveNumber(quote.printHours);
  const printMinutes = toPositiveNumber(quote.printMinutes);
  const postProcessMinutes = toPositiveNumber(quote.postProcessMinutes);
  const extraCosts = toPositiveNumber(quote.extraCosts);
  const markup = Math.max(1, toPositiveNumber(quote.markup) || 2.5);

  const filamentPricePerKg = toPositiveNumber(filament?.pricePerKg);
  const kwhPrice = toPositiveNumber(machine.kwhPrice);
  const printerWatts = toPositiveNumber(machine.printerWatts);
  const depreciationPerHour = toPositiveNumber(machine.depreciationPerHour);
  const manualHourRate = toPositiveNumber(machine.manualHourRate);
  const failureRate = toPositiveNumber(machine.failureRate);

  const totalPrintHours = printHours + printMinutes / 60;

  // 1. Custo de Material
  const materialCost = (weightGrams / 1000) * filamentPricePerKg;

  // 2. Energia + Máquina
  const energyCost = (printerWatts / 1000) * totalPrintHours * kwhPrice;
  const depreciationCost = totalPrintHours * depreciationPerHour;
  const energyAndMachineCost = energyCost + depreciationCost;

  // 3. Mão de Obra + Extras
  const laborCost = (postProcessMinutes / 60) * manualHourRate;
  const laborAndExtrasCost = laborCost + extraCosts;

  // 4. Reserva de Falha (aplicada sobre material + energia/máquina)
  const failureReserve = (materialCost + energyAndMachineCost) * (failureRate / 100);

  // Custo total de produção
  const totalProductionCost =
    materialCost + energyAndMachineCost + laborAndExtrasCost + failureReserve;

  // 5. Markup + Taxas de Marketplace (Gross-up para preservar o lucro desejado)
  const feePercent = Math.min(99, toPositiveNumber(channel.percentFee));
  const feeFixed = toPositiveNumber(channel.fixedFee);
  const feeRate = feePercent / 100;

  let finalPrice = 0;
  let marketplaceFee = 0;

  if (totalProductionCost > 0) {
    const targetNetRevenue = totalProductionCost * markup;
    finalPrice = (targetNetRevenue + feeFixed) / (1 - feeRate);
    marketplaceFee = finalPrice - targetNetRevenue;
  }

  const netProfit = Math.max(0, finalPrice - marketplaceFee - totalProductionCost);
  const netMarginPercent = finalPrice > 0 ? (netProfit / finalPrice) * 100 : 0;
  const roiPercent = totalProductionCost > 0 ? (netProfit / totalProductionCost) * 100 : 0;

  return {
    totalPrintHours,
    materialCost,
    energyCost,
    depreciationCost,
    energyAndMachineCost,
    laborCost,
    extraCosts,
    laborAndExtrasCost,
    failureReserve,
    totalProductionCost,
    marketplaceFee,
    finalPrice,
    netProfit,
    netMarginPercent,
    roiPercent,
  };
}
