import styles from './inputSingleWait.module.css'
import ErrorMessage from "../atoms/errormessage"
import Button from "../atoms/button"

type Props = {
  value: string,
  onChange: (value: string) => void,
  onRun: () => void,
  disabled: boolean,
  errorMessage?: string,
}

export function InputWait({errorMessage, value, onChange, onRun, disabled}: Props) {
  return (
    <form className={styles.main} onSubmit={event => {
      event.preventDefault();
      onRun();
    }}>
      <textarea
        aria-label="SQLクエリ"
        value={value}
        disabled={disabled}
        className={styles.textarea}
        onChange={event => onChange(event.target.value)}
      />
      <div>
        <Button type="submit" disabled={disabled || !value.trim()}>実行</Button>
      </div>
      {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
    </form>
  );
}
