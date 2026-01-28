import { For, type Component } from "solid-js";
import { RadioGroup } from "@kobalte/core/radio-group";
import styles from './RadioInput.module.css';

type RadioItem = {
  label: string;
  value: string;
}

type Props = {
  name: string;
  label: string;
  items: RadioItem[];
  onChange?: (val: string) => void;
  value?: string;
  validationState?: 'valid' | 'invalid';
  errorMessage?: string;
  variant?: string;
}

export const RadioInput: Component<Props> = (props: Props) => {
  return (
    <RadioGroup name={props.name} class={styles.root} value={props.value} defaultValue={props.value || props.items[0].value } onChange={props.onChange}>
      <RadioGroup.Label classList={{ [styles.label]: true, [styles[`labelVariant-${props.variant}`]]: true}}>{props.label}</RadioGroup.Label>
      <div class={styles.items} role="presentation">
        <For each={props.items}>{(item) =>
          <RadioGroup.Item class={styles.itemRoot} value={item.value}>
            <RadioGroup.ItemInput class={styles.itemInput} />
            <RadioGroup.ItemControl class={styles.itemControl}>
              <RadioGroup.ItemIndicator class={styles.itemIndicator} />
            </RadioGroup.ItemControl>
            <RadioGroup.ItemLabel class={styles.itemLabel}>{item.label}</RadioGroup.ItemLabel>
          </RadioGroup.Item>
        }</For>
      </div>
      <RadioGroup.ErrorMessage class={styles.error}>{props.errorMessage}</RadioGroup.ErrorMessage>
    </RadioGroup>
  )
}
