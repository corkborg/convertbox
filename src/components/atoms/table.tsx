import styles from './table.module.css';

export type TableCell = string | number | null;

type Props = {
  revision: string,
  records: TableCell[][],
  heads?: string[],
  onClick?: (index: number) => void,
}

export default function Table({onClick, revision, records, heads}: Props) {
  return (
    <div className={styles.wrap}>
      <table key={revision} className={styles.table}>
        {!!heads?.length && (
          <thead>
            <tr>
              {heads.map((head, i) => <th key={i} scope="col" className={styles.th}>{head}</th>)}
            </tr>
          </thead>
        )}
        <tbody>
          {records.map((record, index) => (
            <tr key={index}>
              {record.map((value, i) => (
                <td key={i} className={styles.td}>
                  {i === 0 && onClick
                    ? <button className={styles.cellButton} type="button" onClick={() => onClick(index)}>{value}</button>
                    : value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
