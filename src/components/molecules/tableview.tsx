import { useState } from 'react';
import Table, { type TableCell } from '../atoms/table';
import ErrorMessage from '../atoms/errormessage';
import styles from './tableview.module.css';
import { serializeCSV, serializeTSV } from '@/service/serialize_records';
import download from '@/service/download';

type Props = {
  revision: string,
  records: TableCell[][],
  heads?: string[],
  dlprefix?: string,
  dl?: boolean,
  onClick?: (index: number) => void,
}

export function TableView({onClick, revision, records, dl = true, dlprefix = 'download', heads}: Props) {
  const [copyError, setCopyError] = useState('');

  const copyClipboard = async () => {
    setCopyError('');
    try {
      await navigator.clipboard.writeText(serializeCSV(records));
    } catch {
      setCopyError('クリップボードにコピーできませんでした。');
    }
  };

  return (
    <>
      {dl && (
        <div className={styles['download-menu']}>
          <button className={styles['download-button']} type="button" onClick={copyClipboard}>クリップボードにコピー</button>
          <button className={styles['download-button']} type="button" onClick={() => download(dlprefix, serializeTSV(records), 'tsv')}>TSVでダウンロード</button>
          <button className={styles['download-button']} type="button" onClick={() => download(dlprefix, serializeCSV(records), 'csv')}>CSVでダウンロード</button>
        </div>
      )}
      {dl && copyError && <ErrorMessage>{copyError}</ErrorMessage>}
      <Table onClick={onClick} heads={heads} revision={revision} records={records} />
    </>
  );
}
