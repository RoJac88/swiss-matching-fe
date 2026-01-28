import type { Component, JSX } from "solid-js";
import styles from './DateInput.module.css';

type Props = {
  label: string;
  name: string;
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  onChangeAsNumber?: (value: number) => void;
}

export const DateInput: Component<Props> = (props: Props) => {
  const onChange: JSX.ChangeEventHandler<HTMLInputElement, Event> = (ev) => {
    props.onChange?.(ev.currentTarget.value);
    props.onChangeAsNumber?.(ev.currentTarget.valueAsNumber);
  }
  return (
    <label class={styles.root}>
      <div class={styles.label}>{props.label}</div>
      <input
        class={styles.input}
        type="date"
        name={props.name}
        onChange={onChange}
        placeholder={props.placeholder}
        value={props.value}
      />
    </label>
  )
}
