"use client"
import { useId, useState } from 'react';
import styles from './indent-radiomenu.module.css';

const options = [
  { id: 'twospace', label: '2スペース', indent: '  ' },
  { id: 'fourspace', label: '4スペース', indent: '    ' },
  { id: 'tab', label: 'タブ', indent: '\t' },
];

type Props = {
  onChangeIndent: (indent: string) => void,
}

export default function IndentRadioMenu({onChangeIndent}: Props) {
  const group = useId();
  const [selected, setSelected] = useState(options[0].id);
  const [custom, setCustom] = useState('');

  const select = (id: string, indent: string) => {
    setSelected(id);
    onChangeIndent(indent);
  };

  const customIndent = (value: string) => value.replace(/\\t/g, '\t');

  return (
    <div className={styles.main} role="radiogroup" aria-label="インデント">
      {options.map(({id, label, indent}) => (
        <label key={id} className={styles.menu}>
          <input type="radio" name={group} checked={selected === id} onChange={() => select(id, indent)} />
          {label}
        </label>
      ))}
      <div style={{width: '100%'}} />
      <div className={styles.menu}>
        <label>
          <input type="radio" name={group} checked={selected === 'other'} onChange={() => select('other', customIndent(custom))} />
          その他
        </label>
        <input
          aria-label="カスタムインデント"
          style={{marginLeft: '10px'}}
          type="text"
          value={custom}
          onChange={event => {
            const value = event.target.value;
            setCustom(value);
            select('other', customIndent(value));
          }}
        />
      </div>
    </div>
  );
}
