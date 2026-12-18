const UNITS = ['', '万', '億', '兆', '京', '垓', '秭', '穣'];
const MAX_INTEGER_DIGITS = UNITS.length * 4;
const MAX_FRACTION_DIGITS = 10_000;

export default function convertToKanjiUnit(numberStr: string): string | null {
  const match = /^([+-]?)([0-9]{1,3}(?:,[0-9]{3})+|[0-9]*)(?:\.([0-9]*))?(?:e([+-]?[0-9]+))?$/i.exec(numberStr.trim());
  if (!match) return null;

  const [, sign, groupedInteger, fraction = '', exponent = '0'] = match;
  const integer = groupedInteger.replace(/,/g, '');
  const digits = integer + fraction;
  if (!digits) return null;

  const firstNonZero = digits.search(/[1-9]/);
  if (firstNonZero === -1) return '0';

  const significant = digits.slice(firstNonZero).replace(/0+$/, '');
  const point = integer.length + Number(exponent) - firstNonZero;
  if (point > MAX_INTEGER_DIGITS || significant.length - point > MAX_FRACTION_DIGITS) return null;

  const whole = significant.slice(0, Math.max(0, point)).padEnd(point, '0') || '0';
  const decimal = significant.slice(Math.max(0, point)).padStart(significant.length - point, '0');
  const parts: string[] = [];
  for (let end = whole.length, unit = 0; end > 0; end -= 4, unit++) {
    const group = whole.slice(Math.max(0, end - 4), end);
    if (Number(group) !== 0) parts.unshift(group + UNITS[unit]);
  }

  return (sign === '-' ? '-' : '') + (parts.join('') || '0') + (decimal ? '.' + decimal : '');
}
