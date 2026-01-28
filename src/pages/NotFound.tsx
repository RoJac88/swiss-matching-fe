import { type Component } from 'solid-js';
import { FaSolidChessKing, FaSolidChessBoard } from 'solid-icons/fa';
import { A } from '@solidjs/router';
import { TbHome, TbSearch } from 'solid-icons/tb';
import { Button } from '../components/ui/Button';
import styles from './NotFound.module.css';

export const NotFound: Component = () => {
  return (
    <div class={styles.container}>
      <div class={styles.content}>
        <div class={styles.iconWrapper}>
          <FaSolidChessKing class={styles.kingIcon} />
          <FaSolidChessBoard class={styles.boardIcon} />
        </div>

        <h1 class={styles.title}>404</h1>
        <h2 class={styles.subtitle}>Pawn Not Found</h2>

        <p class={styles.message}>
          The page or tournament you're looking for? <a href="https://youtube.com/shorts/ZVv5Zu4SUHY?si=m4tXojJJJBCBBpA7">Stolen by Anish,</a> apparently… or it never even existed.
        </p>

        <div class={styles.actions}>
          <A href="/">
            <Button type="button" variant="outline">
              <div class={styles.buttonInner}>
                <TbHome size={28} />
                <div>Back to Home</div>
              </div>
            </Button>
          </A>
          <A href="/tournaments">
            <Button type="button">
              <div class={styles.buttonInner}>
                <TbSearch size={28} />
                <div>Browse Tournaments</div>
              </div>
            </Button>
          </A>
        </div>
      </div>
    </div>
  );
};

