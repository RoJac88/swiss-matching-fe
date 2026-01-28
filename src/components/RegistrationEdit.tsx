import { createEffect, createResource, createSignal, For, onMount, Show, type Component } from "solid-js";
import { CreatePlayerForm } from "./CreatePlayerForm";
import { RegisteredPlayer, type Player } from "../models";
import { useTournament } from "../contexts/TournamentContext";
import { Combobox } from "./ui/Combobox";
import { NumberInput } from "./ui/NumberInput";
import { Button } from "./ui/Button";
import { FaSolidPlus, FaSolidX } from "solid-icons/fa";
import { RadioInput } from "./ui/RadioInput";
import styles from './RegistrationEdit.module.css';
import { useApi } from "../contexts/ApiContext";

type Props = {
  onDismiss: () => void;
}

export const RegistrationEdit: Component<Props> = (props) => {
  const{ listPlayers, registerPlayer, showToast } = useApi();
  const [tdata, { refetchTournament }] = useTournament();
  const [players, { refetch: refetchPlayers, mutate: mutatePlayers }] = createResource(listPlayers);
  const [registrationRating, setRegistrationRating] = createSignal(0);

  const playerLabel = (player: Player) => `${player.lastName}, ${player.firstName}`

  const unregisteredPlayers = () => {
    const registeredPlayers = tdata().players.map((p: RegisteredPlayer) => p.playerId) || [];
    const availablePlayers: Player[] = players()?.players || [];
    const notRegistered = availablePlayers.filter((p: Player) => !registeredPlayers.includes(p.id));
    return notRegistered.map((p) => ({ label: playerLabel(p), value: p.id }));
  }

  const [showCreatePlayer, setShowCreatePlayer] = createSignal(false);
  const [selectedPlayer, setSelectedPlayer] = createSignal<{ label: string, value: number }| undefined>(undefined);
  const [playerStatus, setPlayerStatus] = createSignal('active');

  const defaultRating = (playerId: number) => {
    const player = players().players.find((p: Player) => p.id === playerId);
    if (!player) return undefined;
    const tournamentTimeCat = tdata().timeCategory;
    if (tournamentTimeCat === 'standard') {
      return player.rating || player.ratingRapid || player.ratingBlitz;
    }
    if (tournamentTimeCat === 'rapid') {
      return player.ratingRapid || player.rating || player.ratingBlitz;
    }
    if (tournamentTimeCat === 'blitz') {
      return player.ratingBlitz || player.ratingRapid || player.rating;
    }
    return undefined;
  }

  createEffect(() => {
    const players = unregisteredPlayers();
    if (players.length) {
      setSelectedPlayer(players[0]);
    } else {
      setSelectedPlayer(undefined);
    }
  })

  createEffect(() => {
    const playerId = selectedPlayer()?.value;
    if (!playerId || !tdata()?.timeCategory) return;
    const rating = defaultRating(playerId);
    setRegistrationRating(rating);
  })

  const [prevResults, setPrevResults] = createSignal<string[]>([]);
  const updatePrevResult = (index: number, newResult: string) => {
    setPrevResults((results) => results.map((prevResult, idx) => idx === index ? newResult : prevResult))
  }

  const onPlayerCreated = (id: any) => {
    setShowCreatePlayer(false);
    refetchPlayers().then(() => {
      const newPlayer = players().players.find((p: Player) => p.id === id);
      setSelectedPlayer({ label: playerLabel(newPlayer), value: id });
    });
  }

  const onPlayerUpdated = (player: Player) => {
    mutatePlayers((prev) => ({ ...prev, players: prev.players.map((p: Player) => p.fideId === player.fideId ? player : p)}));
    const updatedPlayer = players().players.find((p: Player) => p.id === player.id);
    setSelectedPlayer({ label: playerLabel(updatedPlayer), value: player.id });
  }

  const clickRegister = async () => {
    const playerId = selectedPlayer()?.value;
    if (!playerId) {
      return;
    }
    try {
      await registerPlayer(tdata().id, {
        playerId,
        rating: registrationRating() || 0,
        status: playerStatus(),
        absentResults: prevResults(),
      });
      refetchTournament();
    } catch (err: any) {
      showToast({ title: 'Failed to register player', message: err.message || String(err), variant: 'error' });
      console.warn(err);
    }
  }

  onMount(() => {
    setPrevResults(Array.from({ length: tdata().currentRound }, (_) => 'loss'))
  });


  return (
    <div class={styles.container}>
      <h3 class={styles.title}>Register Player</h3>
      <div class={styles.row}>
        <div class={styles.col}>
          <div class={styles.innerRow}>
            <Combobox
              items={unregisteredPlayers()}
              name='Players'
              label='Available players'
              value={selectedPlayer()}
              onChange={(value) => setSelectedPlayer(value)}
            />
            <Show when={!showCreatePlayer()}>
              <Button type='button' variant='outline' onClick={() => setShowCreatePlayer(true)}>
                <div class={styles.buttonInner}>
                  <div><FaSolidPlus /></div>
                  <div>New Player</div>
                </div>
              </Button>
            </Show>
          </div>
          <div class={styles.innerRow}>
            <div style={{ "max-width": '90px' }}>
            <NumberInput
              name={'Rating'}
              label={'Rating'}
              value={registrationRating()}
              maxValue={4000}
              minValue={0}
              onChange={(val) => setRegistrationRating(val)}
            />
            </div>
            <RadioInput
              label='Status:'
              name='status'
              items={[
                { label: 'active', value: 'active'},
                { label: 'inactive', value: 'inactive'},
              ]}
              value={playerStatus()}
              onChange={(v) => setPlayerStatus(v)}
            />
          </div>
          <div class={styles.prev}>
            <Show when={prevResults().length}>
              <h4>Prev Results</h4>
              <For each={prevResults()}>{(result, i) =>
                <div class={styles.prevItem}>
                  <RadioInput
                      label={`Round  ${i() + 1}:`}
                      name={`absent-${i()}`}
                      value={result}
                      items={[
                        { label: 'win', value: 'win' },
                        { label: 'draw', value: 'draw' },
                        { label: 'loss', value: 'loss' },
                      ]}
                      onChange={(val) => updatePrevResult(i(), val)}
                  />
                </div>
              }</For>
            </Show>
          </div>
          <div class={styles.actions}>
            <Button type='button' onClick={clickRegister}>Register</Button>
            <Button type='button' variant="outline" onClick={() => props.onDismiss()}>
              <div class={styles.buttonInner}>
                <FaSolidX />
                <div>Close</div>
              </div>
            </Button>
          </div>
        </div>
        <div class={styles.col}>
          <Show when={showCreatePlayer()}>
            <CreatePlayerForm onSuccess={onPlayerCreated} onCancel={() => setShowCreatePlayer(false)} onPlayerUpdated={onPlayerUpdated} />
          </Show>
        </div>
      </div>
    </div>
  );
}
