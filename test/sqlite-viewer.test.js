/** @jest-environment node */
import initSqlJs from 'sql.js';
import { executeQuery, listTables, tableQuery } from '@/service/sqlite-viewer';

let SQL;
let database;

beforeAll(async () => {
  SQL = await initSqlJs();
});

beforeEach(() => {
  database = new SQL.Database();
});

afterEach(() => {
  database.close();
});

test('lists tables and quotes identifiers containing spaces and double quotes', () => {
  expect(listTables(database)).toEqual([]);
  database.run('CREATE TABLE "a "" b" (value); INSERT INTO "a "" b" VALUES (42)');
  expect(listTables(database)).toEqual(['a " b']);
  expect(executeQuery(database, tableQuery('a " b'))).toEqual({ columns: ['value'], values: [[42]] });
});

test('keeps headers for empty results and recognizes statements without result sets', () => {
  expect(executeQuery(database, 'CREATE TABLE example (value)')).toBeUndefined();
  expect(executeQuery(database, 'SELECT value FROM example')).toEqual({ columns: ['value'], values: [] });
  expect(executeQuery(database, 'SELECT value FROM example; INSERT INTO example VALUES (10); SELECT value FROM example'))
    .toEqual({ columns: ['value'], values: [[10]] });
});

test('stops executing after a failed statement and permits a subsequent query', () => {
  database.run('CREATE TABLE example (value UNIQUE); INSERT INTO example VALUES (1)');
  expect(() => executeQuery(database, 'INSERT INTO example VALUES (1); INSERT INTO example VALUES (2)')).toThrow();
  expect(executeQuery(database, 'SELECT value FROM example').values).toEqual([[1]]);
});
