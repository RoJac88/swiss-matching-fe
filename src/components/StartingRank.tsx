import { For, Show, type Component } from "solid-js";
import { useTournament } from "../contexts/TournamentContext";
import { Button } from "./ui/Button";
import styles from './StartingRank.module.css';
import { Flag } from "./Flag";
import { useApi } from "../contexts/ApiContext";
import { canEditTournament } from "../utils/permissions";

export const StartingRank: Component = () => {
  const { changeStatus, username, role, showToast } = useApi();
  const [data, { refetchTournament }] = useTournament();

  const canEdit = () => canEditTournament(username(), role(), data().username, data().endDate);

  const sortedPlayers = () => data().players.toSorted((a, b) => b.rating - a.rating)
  const changePlayerStatus = async (id: number, status: string) => {
    const newStatus = status === 'active' ? 'inactive' : 'active';
    try {
      await changeStatus(id, newStatus);
      refetchTournament();
    } catch (err: any) {
      showToast({ title: 'Failed to change player status', message: err.message || String(err), variant: 'error' })
      console.warn(err);
    }
  }
  return (
    <div>
      <h3 class={styles.header}>Starting Rank</h3>
      <Show when={sortedPlayers().length} fallback={<div>No players registered</div>}>
        <table class={styles.rankTable}>
          <thead>
            <tr>
              <th class={styles.rank}>Rank</th>
              <th class={styles.title}>Title</th>
              <th class={styles.name}>Name</th>
              <th class={styles.fide }>Fide ID</th>
              <th class={styles.fed}>FED</th>
              <th class={styles.elo}>Elo</th>
              <th class={styles.status}>Status</th>
              <Show when={canEdit()}>
                <th class={styles.action}>Action</th>
              </Show>
            </tr>
          </thead>
          <tbody>
            <For each={sortedPlayers()}>{(player, rank) =>
              <tr>
                <td class={styles.rank}>{rank() + 1}</td>
                <td class={styles.title}>{player.title}</td>
                <td class={styles.name}>{player.name}</td>
                <td class={styles.fide }>
                  <Show when={player.fideId}>{(id) =>
                    <a href={`https://ratings.fide.com/profile/${player.fideId}`}>{id()}</a>
                  }</Show>
                </td>
                <td class={styles.fed}><Flag federation={player.federation ?? ''} /></td>
                <td class={styles.elo}>{player.rating}</td>
                <td class={styles.status}>{player.status}</td>
                <Show when={canEdit()}>
                  <td class={styles.action}>
                    <Button
                      compact
                      type='button'
                      variant={player.status === 'active' ? 'outline' : 'primary'}
                      onClick={() => changePlayerStatus(player.id, player.status)}
                    >{player.status === 'active' ? 'Sit out' : 'Rejoin'}
                    </Button>
                  </td>
                </Show>
              </tr>
            }</For>
          </tbody>
        </table>
      </Show>
    </div>
  )
}
