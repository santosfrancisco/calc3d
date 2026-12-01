export const STORAGE_KEYS = {
  MACHINE_SETTINGS: 'calc3d_machine_settings',
  FILAMENTS: 'calc3d_filaments',
  THEME: 'calc3d_theme',
};

export const DEFAULT_MACHINE_SETTINGS = {
  kwhPrice: 0.95,
  printerWatts: 150,
  depreciationPerHour: 1.5,
  manualHourRate: 25.0,
  failureRate: 10,
};

export const DEFAULT_FILAMENTS = [
  { id: 'pla-standard', name: 'PLA Standard', pricePerKg: 110 },
  { id: 'petg', name: 'PETG', pricePerKg: 125 },
  { id: 'abs', name: 'ABS', pricePerKg: 120 },
  { id: 'tpu-flex', name: 'TPU Flex', pricePerKg: 160 },
];

export const SALES_CHANNELS = [
  {
    id: 'direct',
    label: 'Venda Direta',
    badge: '0%',
    description: 'Pix / Dinheiro / Link próprio',
    percentFee: 0,
    fixedFee: 0,
  },
  {
    id: 'shopee',
    label: 'Shopee',
    badge: '20% + R$4',
    description: 'Comissão padrão + taxa fixa',
    percentFee: 20,
    fixedFee: 4,
  },
  {
    id: 'mercadolivre',
    label: 'Mercado Livre',
    badge: '16% + R$6',
    description: 'Clássico/Premium + taxa fixa',
    percentFee: 16,
    fixedFee: 6,
  },
  {
    id: 'custom',
    label: 'Personalizado',
    badge: 'Custom',
    description: 'Defina taxa % e valor fixo',
    percentFee: 0,
    fixedFee: 0,
  },
];

export function loadMachineSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MACHINE_SETTINGS);
    if (!raw) return DEFAULT_MACHINE_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_MACHINE_SETTINGS,
      ...parsed,
    };
  } catch {
    return DEFAULT_MACHINE_SETTINGS;
  }
}

export function saveMachineSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEYS.MACHINE_SETTINGS, JSON.stringify(settings));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function loadFilaments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FILAMENTS);
    if (!raw) return DEFAULT_FILAMENTS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_FILAMENTS;
    }
    return parsed;
  } catch {
    return DEFAULT_FILAMENTS;
  }
}

export function saveFilaments(filaments) {
  try {
    localStorage.setItem(STORAGE_KEYS.FILAMENTS, JSON.stringify(filaments));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
