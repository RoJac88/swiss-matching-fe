import { Tabs as KTabs } from "@kobalte/core/tabs";
import { For, type Component, type JSXElement } from "solid-js";
import styles from './Tabs.module.css';

type Item = {
  trigger: JSXElement;
  content: JSXElement;
}

type TabItems = Record<string, Item>;

type Props = {
  label: string;
  items: TabItems;
  value: string;
  onChange: (value: string) => void;
}

export const Tabs: Component<Props> = (props: Props) => {
  return (
    <KTabs class={styles.root} aria-label={props.label} value={props.value} onChange={props.onChange}>
      <KTabs.List class={styles.list}>
        <For each={Object.entries(props.items)}>{([key, value]) =>
          <KTabs.Trigger class={styles.trigger} value={key}>{value.trigger}</KTabs.Trigger>
        }</For>
      <KTabs.Indicator class={styles.indicator} />
      </KTabs.List>
        <For each={Object.entries(props.items)}>{([key, value]) =>
          <KTabs.Content class={styles.content} value={key}>{value.content}</KTabs.Content>
        }</For>
    </KTabs>
  )
}
