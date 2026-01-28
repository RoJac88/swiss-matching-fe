import { Button as KButton } from "@kobalte/core/button";
import type { Component, JSXElement } from "solid-js";
import styles from './Button.module.css';

type Props = {
  type: string;
  children: JSXElement;
  variant?: string;
  onClick?: () => void;
  compact?: boolean;
}

export const Button: Component<Props> = (props: Props) => (
    <KButton
      classList={{
        [styles.button]: true,
        [styles[`variant-${props.variant}`]]: true,
        [styles.compact]: props.compact,
      }}
      type={props.type}
      onClick={props.onClick}
    >
      {props.children}
    </KButton>
)
