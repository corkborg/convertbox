"use client"
import { useEffect, useRef, useState } from "react";
import initSqlJs, { type Database, type QueryExecResult } from "sql.js";
import Box from "../organisms/box";
import UploadFile from "../molecules/upload-file";
import { TableView } from "../molecules/tableview";
import Pipeline from "./pipeline";
import { InputWait } from "../molecules/inputSingleWait";
import { executeQuery, listTables, tableQuery } from "@/service/sqlite-viewer";

async function createDatabase(file: File): Promise<Database> {
  const SQL = await initSqlJs({
    locateFile: () => new URL("sql.js/dist/sql-wasm.wasm", import.meta.url).toString(),
  });
  return new SQL.Database(new Uint8Array(await file.arrayBuffer()));
}

export default function SQLiteViewerPipeline() {
  const database = useRef<Database>();
  const loadId = useRef(0);
  const [loading, setLoading] = useState(false);
  const [databaseError, setDatabaseError] = useState<string>();
  const [tables, setTables] = useState<string[]>();
  const [query, setQuery] = useState("");
  const [queryError, setQueryError] = useState<string>();
  const [result, setResult] = useState<QueryExecResult | null>();

  useEffect(() => () => {
    loadId.current++;
    database.current?.close();
    database.current = undefined;
  }, []);

  const fileHandler = async (file: File) => {
    const id = ++loadId.current;
    database.current?.close();
    database.current = undefined;
    setLoading(true);
    setDatabaseError(undefined);
    setTables(undefined);
    setQuery("");
    setQueryError(undefined);
    setResult(undefined);

    let opened: Database | undefined;
    try {
      opened = await createDatabase(file);
      if (id !== loadId.current) return;

      setTables(listTables(opened));
      database.current = opened;
      opened = undefined;
    } catch (error) {
      if (id === loadId.current) {
        setDatabaseError(error instanceof Error ? error.message : String(error));
      }
    } finally {
      opened?.close();
      if (id === loadId.current) setLoading(false);
    }
  };

  const runQuery = (sql: string) => {
    const db = database.current;
    if (!db || !sql.trim()) return;

    setResult(undefined);
    setQueryError(undefined);
    try {
      setResult(executeQuery(db, sql) ?? null);
      setTables(listTables(db));
    } catch (error) {
      setQueryError(error instanceof Error ? error.message : String(error));
    }
  };

  const selectTable = (index: number) => {
    const sql = tableQuery(tables![index]);
    setQuery(sql);
    runQuery(sql);
  };

  const records = result?.values.map(row => row.map(value =>
    value instanceof Uint8Array
      ? "0x" + Array.from(value, byte => byte.toString(16).padStart(2, "0")).join("")
      : value
  ));

  return (
    <Pipeline>
      <Box title="SQLite3ファイルの読み込み">
        <div>
          SQLite3で作られたファイルを読み込みます。<br/>
          数GB単位の大きなファイルだとうまく読み込むことができない場合があります。
        </div>
        <UploadFile errorMessage={databaseError} uploadedFile={fileHandler} />
        {loading && <p role="status">読み込み中…</p>}
      </Box>
      <Box title="テーブル一覧">
        {tables?.length === 0 && <p>テーブルがありません。</p>}
        {!!tables?.length && (
          <TableView
            dl={false}
            heads={["name"]}
            onClick={selectTable}
            revision="tables"
            records={tables.map(table => [table])}
          />
        )}
      </Box>
      <Box title="クエリ">
        <InputWait
          errorMessage={queryError}
          disabled={!tables}
          value={query}
          onChange={setQuery}
          onRun={() => runQuery(query)}
        />
      </Box>
      <Box title="レコード">
        {result === null && <p role="status">SQLを実行しました。結果セットはありません。</p>}
        {result && records && (
          <>
            {records.length === 0 && <p role="status">該当するレコードは0件です。</p>}
            <TableView revision="results" heads={result.columns} records={records} dl={records.length > 0} />
          </>
        )}
      </Box>
    </Pipeline>
  );
}
