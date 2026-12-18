

import type { ComponentPropsWithoutRef } from "react";
import styles from './button.module.css'

type Props = Omit<ComponentPropsWithoutRef<'button'>, 'className'>;

export default function Button({type = 'button', ...props}: Props) {
  return <button className={styles.button} type={type} {...props} />
}
