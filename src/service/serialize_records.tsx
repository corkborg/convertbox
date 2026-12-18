type Cell = string | number | null;

function serialize(records: Cell[][], delimiter: ',' | '\t') {
  return records.map(record => record.map(value => {
    const text = value === null ? '' : String(value);
    if (text.includes(delimiter) || /["\r\n]/.test(text)) {
      return '"' + text.replace(/"/g, '""') + '"';
    }
    return text;
  }).join(delimiter)).join('\n');
}

export function serializeCSV(records: Cell[][]) {
  return serialize(records, ',');
}

export function serializeTSV(records: Cell[][]) {
  return serialize(records, '\t');
}
