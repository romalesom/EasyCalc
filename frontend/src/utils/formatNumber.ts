/**
 * Formatiert eine Zahl im deutschen Format mit Tausendertrennzeichen
 */
export function formatNumber(value: string): string {
  if (!value) return '';
  const num = parseFloat(value.replace(',', '.'));
  if (isNaN(num)) return '';
  return num.toLocaleString('de-DE');
}

/**
 * Validiert und bereinigt Eingabewerte für Zahlenfelder
 */
export function sanitizeNumberInput(value: string): string {
  let val = value;

  // Nur Ziffern und maximal ein Komma erlauben
  val = val.replace(/[^0-9,]/g, '');

  // Nur ein Komma zulassen
  const parts = val.split(',');
  if (parts.length > 2) {
    val = parts[0] + ',' + parts.slice(1).join('');
  }

  // Nachkommastellen auf 2 begrenzen
  if (parts[1] && parts[1].length > 2) {
    val = parts[0] + ',' + parts[1].slice(0, 2);
  }

  // Keine führenden Nullen außer "0," zulassen
  if (/^0[0-9]+/.test(val)) {
    val = val.replace(/^0+/, '');
  }

  // Keine negativen Zahlen
  if (val.startsWith('-')) {
    val = val.replace('-', '');
  }

  return val;
}

/**
 * Teilt ein Array in zwei Hälften
 */
export function splitFields<T>(fields: T[]): [T[], T[]] {
  const half = Math.ceil(fields.length / 2);
  return [fields.slice(0, half), fields.slice(half)];
}
