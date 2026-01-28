import { type Component } from "solid-js"
import { Portal } from "solid-js/web"
import { Toast, toaster } from "@kobalte/core/toast";
import { FaSolidCheck, FaSolidExclamation, FaSolidInfo, FaSolidX } from "solid-icons/fa";
import styles from './ToastList.module.css';

type ToastVariant = 'success' | 'warning' | 'error';

type ToastProps = {
  title?: string;
  message?: string;
  variant?: ToastVariant;
}

const toastIcon = (variant?: ToastVariant) => {
  switch (variant) {
    case "success": return <div class={styles.iconWrap}><FaSolidCheck /></div>
    case "warning": return <div class={styles.iconWrap}><FaSolidExclamation /></div>
    case "error": return <div class={styles.iconWrap}><FaSolidX /></div>
    default: return <div class={styles.iconWrap}><FaSolidInfo /></div>
  }
}

export const showToast = ({ title, message, variant }: ToastProps) => {
  return toaster.show((props) => (
      <Toast
        toastId={props.toastId}
        classList={{
          [styles.toast]: true,
          [styles.success]: variant === 'success',
          [styles.warning]: variant === 'warning',
          [styles.error]: variant === 'error',
        }}
      >
        <div class={styles.content}>
          <div>
            <Toast.Title class={styles.title}>{toastIcon(variant)} {title}</Toast.Title>
            <Toast.Description class={styles.message}>{message}</Toast.Description>
          </div>
          <Toast.CloseButton class={styles.closeButton}>
            <FaSolidX size={16} />
          </Toast.CloseButton>
        </div>
        <Toast.ProgressTrack class={styles.progressTrack}>
          <Toast.ProgressFill class={styles.progressFill} />
        </Toast.ProgressTrack>
      </Toast>
  ))
}

export const ToastList: Component = () => {
  return (
    <Portal>
      <Toast.Region>
        <Toast.List class={styles.list} />
      </Toast.Region>
    </Portal>
  )
}
