import { For, type Component } from "solid-js"
import { RoundButton } from "./RoundButton"
import { useTournament } from "../contexts/TournamentContext"
import { useSearchParams } from "@solidjs/router";
import { showRound } from "../utils/showRound";
import styles from './RoundPicker.module.css'

export const RoundPicker: Component = () => {
  const [tournamentData] = useTournament();
  const [queryParams, setQueryParams] = useSearchParams();
  const round = () => showRound(queryParams);
  const tournamentRounds = () => Array.from(
    { length: tournamentData()?.numRounds ?? 0 },
    (_, i) => ({ n: i+1, active: round() === i+1, disabled: !Boolean(tournamentData()?.standings[i])})
  );
  return (
    <div class={styles.container}>
      <For each={tournamentRounds()}>{(round) =>
        <RoundButton
          n={round.n}
          disabled={round.disabled}
          active={round.active}
          onClick={() => setQueryParams({ round: round.n }, { replace: true })}
        />
      }</For>
    </div>
  )
}
