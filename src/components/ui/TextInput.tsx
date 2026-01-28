import { TextField } from "@kobalte/core/text-field"
import { Show, type Component } from "solid-js"
import styles from './TextInput.module.css';

type ValidationState = 'valid' | 'invalid';

type Props = {
  name: string;
  label: string;
  type?: string;
  value?: string;
  description?: string;
  error?: string;
  placeholder?: string;
  multiline?: boolean;
  required?: boolean;
  disabled?: boolean;
  onChange?: (value: string) => void;
  validationState?: ValidationState;
}

export const TextInput: Component<Props> = (props: Props) => {
  return (
    <TextField
      class={styles.root}
      required={props.required}
      disabled={props.disabled}
      value={props.value}
      onChange={props.onChange}
      validationState={props.validationState}
    >
    	<TextField.Label class={styles.label}>{props.label}</TextField.Label>
    	<Show
    	  when={props.multiline}
    	  fallback={
    	    <TextField.Input
    	      class={styles.input}
    	      name={props.name}
    	      placeholder={props.placeholder}
    	      type={props.type ?? 'text'}
    	    />
    	  }
    	>
    	  <TextField.TextArea
    	    class={styles.textArea}
    	    name={props.name}
    	    placeholder={props.placeholder}
  	    />
    	</Show>
    	<TextField.Description class={styles.description}>{props.description}</TextField.Description> 
    	<TextField.ErrorMessage class={styles.error}>{props.error}</TextField.ErrorMessage>
    </TextField>
  )
}
