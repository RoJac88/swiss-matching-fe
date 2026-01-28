import { Combobox as KCombobox } from "@kobalte/core/combobox";
import { FaSolidCheck, FaSolidUpDown } from "solid-icons/fa";
import { type Component } from "solid-js";
import styles from './Combobox.module.css';

type BoxItem = {
  value: number | string | undefined;
  label: string;
}

type Props = {
  items: BoxItem[];
  name: string;
  label?: string;
  placeholder?: string;
  value?: BoxItem;
  onChange?: (value: any) => void;
}

export const Combobox: Component<Props> = (props: Props) => {
  return (
    <div class={styles.container}>
      <label class={styles.label} for={props.name}>{props.label ?? props.name}</label>
      <KCombobox
        class={styles.root}
        options={props.items}
        value={props.value}
        optionValue="value"
        optionTextValue="label"
        optionLabel="label"
        onChange={props.onChange}
        itemComponent={(props) => (
          <KCombobox.Item class={styles.item} item={props.item} value={props.item.rawValue.value}>
            <KCombobox.ItemLabel>{props.item.rawValue.label}</KCombobox.ItemLabel>
            <KCombobox.ItemIndicator class={styles.itemIndicator}>
              <FaSolidCheck />
            </KCombobox.ItemIndicator>
          </KCombobox.Item>
        )}
        placeholder={props.placeholder}
      >
      	<KCombobox.Control class={styles.control}>
      		<KCombobox.Input class={styles.input} id={props.name} name={props.name} />
      		<KCombobox.Trigger class={styles.trigger}>
      			<KCombobox.Icon class={styles.icon}>
      			  <FaSolidUpDown color="var(--clr-text-soft)" />
      			</KCombobox.Icon>
      		</KCombobox.Trigger>
      	</KCombobox.Control>
      	<KCombobox.Description />
      	<KCombobox.Portal>
      		<KCombobox.Content class={styles.content}>
      			<KCombobox.Listbox class={styles.listbox} />
      		</KCombobox.Content>
      	</KCombobox.Portal>
      </KCombobox>
    </div>
  )
}
