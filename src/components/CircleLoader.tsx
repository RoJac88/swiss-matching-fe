import { type Component } from "solid-js";
import styles from './CircleLoader.module.css';

export const CircleLoader: Component = () => (
  <div>
    <span class={styles.loader} />
  </div>
)
