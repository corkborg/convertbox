type Props = {
  label: string,
  value: string,
  onChange?: (value: string) => void,
  height?: string,
}

export default function InputSingle({label, value, onChange, height}: Props) {
  return <textarea
    aria-label={label}
    value={value}
    readOnly={!onChange}
    style={{width: '100%', margin: '10px 0', padding: '10px', height}}
    onChange={onChange && (event => onChange(event.target.value))}
  />;
}
