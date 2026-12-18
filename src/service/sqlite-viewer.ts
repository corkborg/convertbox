import type { Database, QueryExecResult } from 'sql.js';

export function listTables(database: Database): string[] {
  const [result] = database.exec("SELECT name FROM sqlite_master WHERE type='table'");
  return result?.values.map(([name]) => String(name)) ?? [];
}

export function tableQuery(name: string): string {
  return 'SELECT * FROM "' + name.replace(/"/g, '""') + '" LIMIT 100';
}

export function executeQuery(database: Database, sql: string): QueryExecResult | undefined {
  const statements = database.iterateStatements(sql);
  let result: QueryExecResult | undefined;
  try {
    for (let next = statements.next(); !next.done; next = statements.next()) {
      const statement = next.value;
      const columns = statement.getColumnNames();
      // Prefer the first nonempty result, while keeping headers for an empty result.
      const collect = columns.length > 0 && !result?.values.length;
      const values: QueryExecResult['values'] = [];
      while (statement.step()) {
        if (collect) values.push(statement.get());
      }
      if (collect && (values.length || !result)) result = { columns, values };
    }
    return result;
  } catch (error) {
    // Advancing releases the active statement and SQL buffer without executing more SQL.
    try {
      while (!statements.next().done) {
        // The iterator frees each statement on the next advance.
      }
    } catch {
      // A prepare failure also finalizes the iterator. Report the original error.
    }
    throw error;
  }
}
