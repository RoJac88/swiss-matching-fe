import { Select as KSelect } from "@kobalte/core/select";
import { FaSolidCheck, FaSolidChevronDown } from "solid-icons/fa";
import { createEffect, createSignal, JSXElement, Show, type Component } from "solid-js";
import styles from "./Select.module.css";

type SelectItem = {
  value: string | number;
  label: string;
  icon?: JSXElement;
  disabled?: boolean;
};

type Props = {
  items: SelectItem[];
  defaultValue?: string | number;
  name?: string;
  label?: string;
  placeholder?: string;
  value?: string | number | undefined;
  onChange?: (value: string | number | undefined) => void;
  disabled?: boolean;
  invalid?: boolean;
  description?: string;
  error?: string;
};

export const Select: Component<Props> = (props) => {
  const [selectedItem, setSelectedItem] = createSignal<SelectItem | null>();

  createEffect(() => {
    const item = props.items.find((i) => i.value === props.value);
    setSelectedItem(item);
  });

  const handleChange = (item: SelectItem | null) => {
    setSelectedItem(item);
    props.onChange?.(item?.value);
  };

  return (
    <div class={styles.container}>
      <KSelect<SelectItem>
        options={props.items}
        optionValue="value"
        optionTextValue="label"
        optionDisabled="disabled"
        value={selectedItem()}
        onChange={handleChange}
        placeholder={props.placeholder}
        disabled={props.disabled}
        validationState={props.invalid ? "invalid" : "valid"}
        itemComponent={(itemProps) => (
          <KSelect.Item item={itemProps.item} class={styles.item}>
            <span>{itemProps.item.rawValue.icon}</span>
            <KSelect.ItemLabel>{itemProps.item.rawValue.label}</KSelect.ItemLabel>
            <KSelect.ItemIndicator class={styles.itemIndicator}>
              <FaSolidCheck size={16} />
            </KSelect.ItemIndicator>
          </KSelect.Item>
        )}
      >
        {props.label && (
          <KSelect.Label class={styles.label}>{props.label}</KSelect.Label>
        )}

        <KSelect.HiddenSelect />

        <KSelect.Trigger
          class={styles.trigger}
          classList={{
            [styles["trigger[data-invalid]"]]: props.invalid,
          }}
        >
          <KSelect.Value<SelectItem> class={styles.value}>
            {(state) => <Show when={state.selectedOption()} fallback={props.placeholder}>{state.selectedOption().icon} {state.selectedOption().label} </Show>}
          </KSelect.Value>
          <KSelect.Icon class={styles.icon}>
            <FaSolidChevronDown />
          </KSelect.Icon>
        </KSelect.Trigger>

        {props.description && !props.error && (
          <KSelect.Description class={styles.description}>
            {props.description}
          </KSelect.Description>
        )}
        {props.error && (
          <KSelect.ErrorMessage class={styles.error}>
            {props.error}
          </KSelect.ErrorMessage>
        )}

        <KSelect.Portal>
          <KSelect.Content class={styles.content}>
            <KSelect.Listbox class={styles.listbox} />
          </KSelect.Content>
        </KSelect.Portal>
      </KSelect>
    </div>
  );
};
