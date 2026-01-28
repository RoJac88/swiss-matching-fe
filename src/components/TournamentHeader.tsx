import { onMount, Show, type Component } from "solid-js";
import { useTournament } from "../contexts/TournamentContext";
import { Flag } from "./Flag";
import { useApi } from "../contexts/ApiContext";
import styles from './TournamentHeader.module.css';
import { useTitle } from "../contexts/TitleContext";

const fmtTimestamp = (timestamp: number) => {
    const dt = new Date(timestamp * 1000);
    return dt.toLocaleDateString();
}

export const TournamentHeader: Component = () => {
  const { setTournamentTitle } = useTitle();
  const { username } = useApi();
  const [tournamentData] = useTournament();
  const isOwner = () => Boolean(username() && username() === tournamentData()?.username);
  const endDate = () => {
    const timestamp = tournamentData().endDate;
    if (!timestamp) return 'Ongoing';
    return fmtTimestamp(timestamp)
  }
  onMount(() => {
    setTournamentTitle(tournamentData().name);
  })
  return (
    <div class={styles.container}>
      <div class={styles.top}>
        <div>
          <Flag federation={tournamentData().federation} />
        </div>
        <h1 class={styles.title}>{tournamentData().name}</h1>
      </div>
      <div class={styles.props}>
        <Show when={tournamentData().url}>{(url) =>
          <div class={styles.row}>
            <div class={styles.label}>Tournament link:</div>
            <div class={styles.value}><a href={url()} class={styles.url}>{url()}</a></div>
          </div>
        }</Show>
        <div class={styles.row}>
          <div class={styles.label}>Owner:</div>
          <div classList={{ [styles.value]: true, [styles.owner]: isOwner() }}>{tournamentData().username}</div>
        </div>
        <div class={styles.row}>
          <div class={styles.label}>Start:</div>
          <div class={styles.value}>{fmtTimestamp(tournamentData().startDate)}</div>
        </div>
        <div class={styles.row}>
          <div class={styles.label}>End:</div>
          <div class={styles.value}>{endDate()}</div>
        </div>
        <div class={styles.row}>
          <div class={styles.label}>Rounds:</div>
          <div class={styles.value}>{tournamentData().currentRound}/{tournamentData().numRounds}</div>
        </div>
        <div class={styles.row}>
          <div class={styles.label}>Time control:</div>
          <div class={styles.value}>{tournamentData().timeCategory}</div>
        </div>
        <div class={styles.row}>
          <div class={styles.label}>Players registered:</div>
          <div class={styles.value}>{tournamentData().players.length}</div>
        </div>
      </div>
    </div>
  )
}
