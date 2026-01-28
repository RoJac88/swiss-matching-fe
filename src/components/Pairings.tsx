import { createEffect, createSignal, For, Match, Show, Switch, type Component } from "solid-js";
import { useTournament } from "../contexts/TournamentContext";
import { useSearchParams } from "@solidjs/router";
import { showRound } from "../utils/showRound";
import { RoundPicker } from "./RoundPicker";
import { showSection } from "../utils/showSection";
import { RadioInput } from "./ui/RadioInput";
import { FaSolidCheck, FaSolidChessBoard, FaSolidChevronRight, FaSolidTable } from "solid-icons/fa";
import { Button } from "./ui/Button";
import { Select } from "./ui/Select";
import { RoundPairing } from "../models";
import styles from './Pairings.module.css';
import { useApi } from "../contexts/ApiContext";
import { canEditTournament } from "../utils/permissions";
import { CircleLoader } from "./CircleLoader";

export const Pairings: Component = () => {
  const { generatePairings, updateResult, endTournament, username, role, showToast } = useApi();
  const [tdata, { refetchTournament, mutateTournament, setLastUpdatedPairing }] = useTournament();
  const [queryParams, setQueryParams] = useSearchParams();

  const [pendingResultSubmissions, setPendingResultSubmissions] = createSignal<number[]>([]);
  const clearPending = () => setPendingResultSubmissions([]);
  const addPending = (boardId: number) => setPendingResultSubmissions((prev) => [...prev, boardId]);
  const removePending = (boardId: number) => setPendingResultSubmissions((prev) => prev.filter((board) => board !== boardId));
  const isPending = (boardId: number) => pendingResultSubmissions().includes(boardId);

  const [selectedResults, setSelectedResults] = createSignal<string[]>([]);
  const updateSelectedResult = (boardId: number, result: string) =>  setSelectedResults((prev) => prev.map((p, i) => i === boardId ? result : p));

  const canEdit = () => canEditTournament(username(), role(), tdata().username, tdata().endDate);

  const [inactiveScores, setInactiveScores] = createSignal(tdata().players.filter((p) => p.status !== 'active').map((p) => ({id: p.id, name: p.name, score: 'loss'})));
  const [firstColor, setFirstColor] = createSignal('white');
  const [showEditPairings, setShowEditPairings] = createSignal(false);
  const updateInactiveScore = (id: number, score: string) => setInactiveScores((prev) => prev.map((p) => p.id === id ? {...p, score } : p));
  const inactiveScoresPayload = () => inactiveScores().map((s) => [s.id, s.score]);
  const requestPairings = async () => {
    const color = tdata().currentRound === 0 ? firstColor() : undefined;
    try {
      const { round } = await generatePairings(tdata().id, color, inactiveScoresPayload());
      refetchTournament();
      showToast({ title: 'Pairings generated', message: `Paired players for round ${round + 1}` });
      setQueryParams({ round: round + 1 }, { replace: true });
    } catch (err: any) {
      showToast({ title: 'Failed to generate pairings', message: err.message || String(err), variant: 'error' })
      console.warn(err);
    } finally {
      clearPending();
    }
  }
  const round = () => showRound(queryParams);
  const playerName = (id: number) => tdata().players.find((p) => p.id === id)?.name || ''
  const playerScore = (id: number) => ((tdata().standings[round() - 2] || []) .find((s) => s.playerId === id)?.score || 0)  / 2
  const pairingGaps = () => (tdata().gaps[round() - 1] || []).filter((g) => !g.isBye);
  const pairingByes = () => (tdata().gaps[round() - 1] || []).filter((g) => g.isBye);
  const submitGameResult = async (roundId: number, boardId: number, result: string) => {
    addPending(boardId);
    try {
      updateSelectedResult(boardId,result);
      setLastUpdatedPairing(Date.now());
      const { gameResult } = await updateResult(tdata().id, roundId, boardId, result);
      const newRoundResults = tdata().pairings[round() - 1].map((p) => p.boardNumber === boardId ? {...p, result: gameResult }: p);
      mutateTournament((tdata) => ({...tdata, pairings: tdata.pairings.map((p: RoundPairing, i: number) => i === round() - 1 ? newRoundResults : p)}));
    } catch (err: any) {
      showToast({ title: `Failed to update result for board ${boardId + 1}, round: ${round()}`, message: err.message || String(err), variant: 'error' })
      console.warn(err);
      updateSelectedResult(boardId, tdata().pairings[round() - 1][boardId].result || '*');
    } finally {
      removePending(boardId);
    }
  }
  const submitEnd = async () => {
    try {
      const { timestamp } = await endTournament(tdata().id);
      mutateTournament((tdata) => ({...tdata, endDate: timestamp }));
      showToast({ title: 'Tournament finished!', message: 'All results are final and can no loger be edited. Congratulations to the winner!', variant: 'success' })
      setQueryParams({ section: 'standings', round: tdata().numRounds }, { replace: true });
    } catch (err: any) {
      showToast({ title: 'Failed to end tournament', message: err.message || String(err), variant: 'error' });
    }
  }
  const hasRoundsToPair = () => tdata().currentRound < tdata().numRounds;
  const showingLatestRound = () => round() === tdata().currentRound;
    
  createEffect(() => {
    if ((!round() || round() > tdata().pairings.length) && showSection(queryParams) === 'pairings') {
      setQueryParams({ round: tdata().pairings.length }, { replace: true });
    }
  })
  createEffect(() => {
    if (round() && tdata()?.players) {
      setInactiveScores(tdata().players.filter((p) => p.status !== 'active').map((p) => ({id: p.id, name: p.name, score: 'loss'})))
    }
  })
  createEffect(() => {
    const roundPairings = tdata().pairings[round() - 1];
    if (!roundPairings) return;
    setSelectedResults(roundPairings.map((p) => p.result || '*'))
  })
  return (
    <div>
      <div class={styles.roundWrap}>
        <RoundPicker />
        <Switch>
          <Match when={hasRoundsToPair() && showingLatestRound() && !showEditPairings() && canEdit()}>
            <Button type='button' onClick={() => setShowEditPairings(true)}>
              <div class={styles.buttonInner}>
                <FaSolidTable />
                <div>Config Pairings</div>
              </div>
            </Button>
          </Match>
          <Match when={!showingLatestRound()}>
            <Button type='button' onClick={() => setQueryParams({ round: round() + 1 }, { replace: true })}>
              <FaSolidChevronRight />
            </Button>
          </Match>
          <Match when={canEdit() && !hasRoundsToPair() && showingLatestRound()}>
            <Button type='button' onClick={() => submitEnd()}>
              <div class={styles.buttonInner}>
                <FaSolidCheck />
                <div>End</div>
              </div>
            </Button>
          </Match>
        </Switch>
        </div>
      <Show when={canEdit() && showEditPairings() && tdata().currentRound < tdata().numRounds && showingLatestRound()}>
        <div class={styles.editPairings}>
          <div class={styles.editHeader}>Configure Round {tdata().currentRound + 1} pairings</div>
            <For each={inactiveScores()}>{(score) =>
              <div class={styles.inactiveScoreWrap}>
              <RadioInput
                label={score.name}
                name={`inactive-score-${score.id}`}
                value={score.score}
                onChange={(val) => updateInactiveScore(score.id, val)}
                variant="bold"
                items={[
                  { label: 'Win', value: 'win'},
                  { label: 'Draw', value: 'draw'},
                  { label: 'Loss', value: 'loss'},
                ]}
              />
              </div>
            }</For>
          <Show when={tdata().currentRound === 0}>
            <RadioInput
              label='First Seed Color'
              name='first-color'
              items={[
                { label: 'White', value: 'white' },
                { label: 'Black', value: 'black' },
              ]}
              value={firstColor()}
              onChange={(val) => setFirstColor(val)}
            />
          </Show>
          <div class={styles.editActions}>
            <Button type='button' onClick={requestPairings}>Generate Round {tdata().currentRound + 1}</Button>
            <Button type="button" onClick={() => setShowEditPairings(false)} variant="outline">Close</Button>
          </div>
        </div>
      </Show>
      <Show when={tdata().pairings && tdata().pairings.length} fallback={
        <div>No pairings for round {round()}</div>
      }>
        <div>
          <h3 class={styles.header}>Round {round()} pairings:</h3>
          <table class={styles.swissTable}>
            <thead>
              <tr>
                <th><FaSolidChessBoard size={18} /></th>
                <th>White</th>
                <th>Score</th>
                <th>Result</th>
                <th>Score</th>
                <th>Black</th>
                <Show when={round() === tdata().currentRound && !tdata().endDate && canEdit()}>
                  <th class={styles.selectResult}>Update result</th>
                </Show>
              </tr>
            </thead>
            <tbody>
              <For each={tdata().pairings[round() - 1]}>{(pairing) =>
                <tr>
                  <td class={styles.boardNumber}>{pairing.boardNumber + 1}</td>
                  <td class={`${styles.playerName} ${styles.white}`}>{playerName(pairing.whiteId)}</td>
                  <td>{playerScore(pairing.whiteId)}</td>
                  <td class={styles.result}>{pairing.result}</td>
                  <td>{playerScore(pairing.blackId)}</td>
                  <td class={`${styles.playerName} ${styles.black}`}>{playerName(pairing.blackId)}</td>
                  <Show when={round() === tdata().currentRound && !tdata().endDate && canEdit()}>
                    <td class={styles.selectResult}>
                      <div class={styles.selectWrap}>
                        <Select value={selectedResults()[pairing.boardNumber] || '*'} items={[
                          { label: '*', value: '*' },
                          { label: '1-0', value: '1-0' },
                          { label: '=-=', value: '=-=' },
                          { label: '0-1', value: '0-1' },
                          { label: '0-0', value: '0-0' },
                        ]}
                          onChange={(val) => submitGameResult(round() - 1, pairing.boardNumber, String(val))}
                          disabled={isPending(pairing.boardNumber)}
                        />
                        <Show when={isPending(pairing.boardNumber)}><CircleLoader /></Show>
                      </div>
                    </td>
                  </Show>
                </tr>
              }</For>
              <For each={pairingByes()}>{(bye) =>
                <tr>
                  <td> - </td>
                  <td class={styles.playerName}>{playerName(bye.playerId)}</td>
                  <td>{playerScore(bye.playerId)}</td>
                  <td>{bye.score / 2}</td>
                  <td></td>
                  <td>BYE</td>
                  <td></td>
                </tr>
              }</For>
              <For each={pairingGaps()}>{(gap) =>
                <tr>
                  <td> - </td>
                  <td class={styles.playerName}>{playerName(gap.playerId)}</td>
                  <td>{playerScore(gap.playerId)}</td>
                  <td>{gap.score / 2}</td>
                  <td></td>
                  <td>Not paired</td>
                  <td></td>
                </tr>
              }</For>
            </tbody>
          </table>
        </div>
      </Show>
    </div>
  )
}


