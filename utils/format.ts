export const formatCurrency = (value: number | string | undefined, currency = 'USD') => {
  const numeric = typeof value === 'string' ? parseFloat(value) : value;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency
  }).format(Number.isFinite(numeric) ? numeric : 0);
};

export const truncate = (value: string, length = 120) => {
  if (!value) return '';
  return value.length > length ? `${value.slice(0, length)}…` : value;
};
