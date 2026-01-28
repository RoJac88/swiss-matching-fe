import { createResource, createSignal, ErrorBoundary, onCleanup, onMount, Show, Suspense, type Component } from 'solid-js';
import { TournamentList } from '../components/TournamentList';
import { A } from '@solidjs/router';
import { Button } from '../components/ui/Button';
import { FaSolidPlus } from 'solid-icons/fa';
import { useApi } from '../contexts/ApiContext';
import { type TournamentSummary } from '../models';
import { TbEye, TbEyeOff } from 'solid-icons/tb';
import { SquareSpinner } from '../components/ui/SquareSpinner';
import { ErrorFallback } from '../components/ErrorFallback';
import { useTitle } from '../contexts/TitleContext';
import styles from './Tournaments.module.css';

export const Tournaments: Component = () => {
  const { listTournaments, username } = useApi();
  const { setTournamentTitle } = useTitle();
  const [tournamentList, { refetch }] = createResource(listTournaments);
  const [now, setNow] = createSignal((new Date().getTime() / 1000));
  const [showMine, setShowMine] = createSignal(true);
  const updateNowInterval = setInterval(() => {
    const dt = new Date();
    setNow(dt.getTime() / 1000);
  }, 2000);

  const allTournaments = () => tournamentList()?.tournaments as TournamentSummary[] || [] as TournamentSummary[];
  const myTournaments = () => allTournaments().filter((t) => t.username === username());
  const otherTournaments = () => allTournaments().filter((t) => t.username !== username());

  const buttonContent = () => showMine()
    ? <div class={styles.buttonInner}><TbEyeOff />Hide My Tournaments</div>
    : <div class={styles.buttonInner}><TbEye />Show My Tournaments</div>

  onMount(() => setTournamentTitle('Tournaments'))
  onCleanup(() => clearInterval(updateNowInterval));
  return (
    <div>
      <ErrorBoundary fallback={(err, reset) => <ErrorFallback error={err} reset={() => {reset(); refetch();}} /> }>
      <Suspense fallback={<div class={styles.loaderWrap}><SquareSpinner /></div>}>
        <Show when={username()}>
          <div class={styles.actions}>
          <A href="/tournaments/new">
            <Button type='button'>
              <div class={styles.create}><FaSolidPlus size={18} /> Create Tournament</div>
            </Button>
          </A>
          <Show when={myTournaments().length}>
            <Button type='button' variant='outline' onClick={() => setShowMine((prev) => !prev)}>{buttonContent()}</Button>
          </Show>
          </div>
        </Show>
        <Show when={showMine() && myTournaments().length}>
          <div class={styles.myTournamentsWrap}>
            <h2 class={styles.myTournamentsHeader}>My Tournaments</h2>
            <TournamentList now={now()} tournaments={myTournaments()} />
          </div>
        </Show>
        <Show when={otherTournaments().length}>
          <div class={styles.otherTournamentsWrap}>
            <TournamentList now={now()} tournaments={otherTournaments()} />
          </div>
        </Show>
        <Show when={allTournaments().length === 0}>
          <p class={styles.empty}>No tournaments here yet, register and make the first one!</p>
        </Show>
      </Suspense>
    </ErrorBoundary>
    </div>
  );
};

