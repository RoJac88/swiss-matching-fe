import { Component, JSX, Show } from 'solid-js';
import { FaSolidExclamation, FaSolidChessKnight } from 'solid-icons/fa';
import { A } from '@solidjs/router';
import { Button } from './ui/Button';
import { TbHome, TbRefresh, TbSearch } from 'solid-icons/tb';
import styles from './ErrorFallback.module.css';

interface ErrorFallbackProps {
  error: unknown;
  reset?: () => void;           // optional: if you want to offer a retry button
}

export const ErrorFallback: Component<ErrorFallbackProps> = (props) => {
  // Try to extract a meaningful message
  const errorMessage = (): string => {
    if (props.error instanceof Error) {
      return props.error.message;
    }
    if (typeof props.error === 'string') {
      return props.error;
    }
    return 'An unexpected error occurred';
  };

  const isOffline = (): boolean =>
    typeof navigator !== 'undefined' && !navigator.onLine;

  return (
    <div class={styles.container}>
      <div class={styles.content}>
        <div class={styles.iconStack}>
          <FaSolidExclamation class={styles.warningIcon} />
          <FaSolidChessKnight class={styles.knightIcon} />
        </div>

        <h1 class={styles.title}>Something went wrong</h1>

        <p class={styles.subtitle}>
          {isOffline()
            ? "It looks like you're offline or the connection dropped."
            : "The server encountered an issue or your connection timed out."}
        </p>

        <div class={styles.errorBox}>
          <strong>Error details:</strong>
          <pre class={styles.errorMessage}>{errorMessage()}</pre>
        </div>

        <div class={styles.actions}>

          <A href="/login">
            <Button type="button" variant="outline">
              <div class={styles.buttonInner}>
                <TbHome size={28} />
                <div>Back to Home</div>
              </div>
            </Button>
          </A>

          <Show when={props.reset}>
            <Button
              type='button'
              variant='secondary'
              onClick={() => props.reset?.()}
            >
              <div class={styles.buttonInner}>
                <TbRefresh size={28} />
                <div>Try Again</div>
              </div>
            </Button>
          </Show>

          <A href="/tournaments">
            <Button type="button">
              <div class={styles.buttonInner}>
                <TbSearch size={28} />
                <div>Browse Tournaments</div>
              </div>
            </Button>
          </A>
        </div>

        <p class={styles.hint}>
          If the problem persists, please check your internet connection or try again later.
        </p>
      </div>
    </div>
  );
};
