/** @jest-environment node */
import convertToKanjiUnit from '@/service/number_to_kanjiunit';
import { serializeCSV, serializeTSV } from '@/service/serialize_records';
import { decodeBase64, encodeBase64 } from '@/utils/base64';

test.each([
  ['9,007,199,254,740,993', '9007兆1992億5474万0993'],
  ['1e21', '10垓'],
  ['1e-7', '0.0000001'],
  ['-1.23456e4', '-1万2345.6'],
  ['-.00120', '-0.0012'],
  ['-0e4', '0'],
  ['1e31', '1000穣'],
  ['1e32', null],
  ['1e-1000000', null],
  ['123abc', null],
  ['1234,567', null],
  ['1,00', null],
  ['Infinity', null],
])('converts a decimal value without losing digits (%s)', (input, expected) => {
  expect(convertToKanjiUnit(input)).toBe(expected);
});

test.each(['', '日本語𐀀😀', '\uFEFF文字', '𐀀'.repeat(3000)])('round-trips UTF-8 in Base64', text => {
  const expected = Buffer.from(text).toString('base64');
  expect(encodeBase64(text)).toBe(expected);
  expect(decodeBase64(expected)).toBe(text);
});

test('allows whitespace and rejects invalid Base64 or UTF-8', () => {
  expect(decodeBase64(' YQ==\r\n')).toBe('a');
  expect(() => decodeBase64('Y!Q==')).toThrow('無効なBase64');
  expect(() => decodeBase64('A')).toThrow('無効なBase64');
  expect(() => decodeBase64('/w==')).toThrow('無効なUTF-8');
});

test('quotes delimiters, quotes, and line breaks when exporting a table', () => {
  const records = [['a,b', 'c\td', 'one\r\ntwo', 'a"b', null, 0], ['next']];
  expect(serializeCSV(records)).toBe('"a,b",c\td,"one\r\ntwo","a""b",,0\nnext');
  expect(serializeTSV(records)).toBe('a,b\t"c\td"\t"one\r\ntwo"\t"a""b"\t\t0\nnext');
});
