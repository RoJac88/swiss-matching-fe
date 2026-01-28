import { type Component } from 'solid-js';
import styles from './RoundButton.module.css';

type Props = {
  n: number;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
}

export const RoundButton: Component<Props> = (props) => {
  return (
    <button
      classList={{ [styles.button]: true, [styles.active]: props.active }}
      onClick={props.onClick}
      disabled={props.disabled}
    >{props.n}</button>
  )
}
