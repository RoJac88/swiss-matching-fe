import { Component, createSignal, For } from "solid-js";
import { TournamentSummary } from "../models"
import { A } from "@solidjs/router";
import { Flag } from "./Flag";
import { FaSolidBoltLightning, FaSolidHourglass, FaSolidPersonRunning, FaSolidQuestion } from "solid-icons/fa";
import { timeAgo } from "../utils/time";
import { Select } from "./ui/Select";
import styles from './TournamentList.module.css';

type Props = {
  tournaments: TournamentSummary[];
  now: number;
}

export const TournamentList: Component<Props> = (props: Props) => {
  const statusString = (t: TournamentSummary) => {
    if (t.endDate) return 'Finished';
    if (t.currentRound > 0) return 'Running';
    return 'Upcoming';
  }
  const status = (t: TournamentSummary) => {
    const s = statusString(t);
    if (t.endDate) return <div class={styles.finished}>{s}</div>;
    if (t.currentRound > 0) return <div class={styles.running}>{s}</div>;
    return <div class={styles.upcoming}>{s}</div>;
  }
  const timeCategoryIcon = (cat: string) => {
    if (cat === 'standard') return <FaSolidHourglass />;
    if (cat === 'rapid') return <FaSolidPersonRunning />;
    if (cat === 'blitz') return <FaSolidBoltLightning />;
    return <FaSolidQuestion  />;
  }
  const capitalize = (str: string) => str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
  const federations = () => [...new Set(props.tournaments.map((t) => t.federation))].map((f) => ({ label: f, value: f, icon: <Flag scale={0.60} federation={f} /> }));
  const timeControls = () => [...new Set(props.tournaments.map((t) => t.timeCategory))].map((tc) => ({ label: capitalize(tc), value: tc, icon: timeCategoryIcon(tc) }))
  const statuses = () => [...new Set(props.tournaments.map((t) => statusString(t)))].map((s) => ({ label: capitalize(s), value: s  }))

  const [federationFilter, setFederationFilter] = createSignal<number | string | undefined>(undefined);
  const [timeControlFilter, setTimeControlFilter] = createSignal<number | string | undefined>(undefined);
  const [statusFilter, setStatusFilter] = createSignal<number | string | undefined>(undefined);

  const filteredTournaments = () => props.tournaments.filter((t) =>
    (!federationFilter() || t.federation === federationFilter()) &&
    (!timeControlFilter() || t.timeCategory === timeControlFilter()) &&
    (!statusFilter() || statusString(t) === statusFilter())
  );

  return (
    <div class={styles.container}>
      <div class={styles.filters}>
        <h4 class={styles.filterTitle}>Filters:</h4>
        <div class={styles.federationFilter}>
          <Select items={[
            { label: 'All', value: ''},
            ...federations(),
          ]}
            placeholder="All"
            value={federationFilter()}
            label="Federations:"
            onChange={(val) => setFederationFilter(val)}
          />
        </div>
        <div class={styles.timeControlFilter}>
          <Select items={[
            { label: 'All', value: ''},
            ...timeControls(),
          ]}
            placeholder="All"
            value={timeControlFilter()}
            label="Time controls:"
            onChange={(val) => setTimeControlFilter(val)}
          />
        </div>
        <div class={styles.statusFilter}>
          <Select items={[
            { label: 'All', value: ''},
            ...statuses(),
          ]}
            placeholder="All"
            value={statusFilter()}
            label="Status:"
            onChange={(val) => setStatusFilter(val)}
          />
        </div>
      </div>
      <table class={styles.tournamentTable}>
        <thead>
          <tr>
            <th>Fed</th>
            <th>Name</th>
            <th>Time Control</th>
            <th>Status</th>
            <th>Rounds</th>
            <th>Last Update</th>
          </tr>
        </thead>
        <tbody>
          <For each={filteredTournaments()}>{(t) =>
            <tr>
              <td><Flag federation={t.federation} /></td>
              <td>
                <A href={`/tournaments/${t.id}`} >{t.name}</A>
              </td>
              <td>
                <div class={styles.timeCategory}>{timeCategoryIcon(t.timeCategory)} {capitalize(t.timeCategory)}</div>
              </td>
              <td>{status(t)}</td>
              <td>{t.currentRound} / {t.numRounds}</td>
              <td>{timeAgo(props.now - t.updatedAt)}</td>
            </tr>}
          </For>
        </tbody>
      </table>
    </div>
  )
}
