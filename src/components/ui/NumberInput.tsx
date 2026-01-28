import { NumberField } from "@kobalte/core/number-field";
import type { Component } from "solid-js";
import styles from './NumberInput.module.css';

type Props = {
  name: string;
  label: string;
  description?: string;
  error?: string;
  value?: number;
  minValue?: number;
  maxValue?: number;
  onChange?: (value: number) => void;
}

export const NumberInput: Component<Props> = (props: Props) => {
  return (
    <div class={styles.container}>
      <NumberField
        formatOptions={{ useGrouping: false }}
        class={styles.root}
        rawValue={props.value}
        onRawValueChange={props.onChange}
        value={props.value}
        minValue={props.minValue}
        maxValue={props.maxValue}
      >
        <NumberField.Label class={styles.label}>{props.label}</NumberField.Label>
        <NumberField.Input class={styles.input} name={props.name} />
        <NumberField.Description class={styles.description}>{props.description}</NumberField.Description>
        <NumberField.ErrorMessage class={styles.error}>{props.error}</NumberField.ErrorMessage>
      </NumberField>
    </div>
  )
}
