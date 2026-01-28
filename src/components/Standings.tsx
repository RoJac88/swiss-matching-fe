import { createEffect, For, Show, type Component } from "solid-js";
import { useTournament } from "../contexts/TournamentContext";
import { useSearchParams } from "@solidjs/router";
import { showRound } from "../utils/showRound";
import { RoundPicker } from "./RoundPicker";
import { showSection } from "../utils/showSection";
import styles from './Standings.module.css';

export const Standings: Component = () => {
  const [queryParams, setQueryParams] = useSearchParams();
  const round = () => showRound(queryParams);
  const [tdata, { refetchTournament, lastRefetch, lastUpdatedPairing }] = useTournament();
  const standings = () => tdata().standings[round() - 1] ?? [];
  const playerName = (id: number) => tdata().players.find((p) => p.id === id)?.name || '?'
  createEffect(() => {
    if ((!round() || round() > tdata().pairings.length) && showSection(queryParams) === 'standings') {
      setQueryParams({ round: tdata().pairings.length }, { replace: true });
    }
  })
  createEffect(() => {
    if (!tdata.loading && showSection(queryParams) === 'standings') {
      if (lastRefetch() !== lastUpdatedPairing()) refetchTournament()
    }
  })
  return (
    <>
      <RoundPicker />
      <Show when={standings().length}>
      <h3 class={styles.header}>Standings after {round()} rounds:</h3>
      <table class={styles.standingsTable}>
        <thead>
          <tr>
            <th>Pos</th>
            <th>Player</th>
            <th>Score</th>
            <th>MB</th>
            <th>CB</th>
            <th>BH</th>
            <th>PR</th>
          </tr>
        </thead>
        <tbody>
          <For each={standings()}>{(standing, i) =>
            <tr>
              <td class={styles.pos}>{i() + 1}</td>
              <td class={styles.player}>{playerName(standing.playerId)}</td>
              <td class={styles.score}>{standing.score / 2}</td>
              <td class={styles.tb}>{standing.medianBuchholz / 2}</td>
              <td class={styles.tb}>{standing.cutOneBuchholz / 2}</td>
              <td class={styles.tb}>{standing.buchholz / 2}</td>
              <td class={styles.tb}>{standing.progressive/ 2}</td>
            </tr>
          }</For>
        </tbody>
      </table>
      </Show>
    </>
  )
}
