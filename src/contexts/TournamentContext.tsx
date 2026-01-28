import { createContext, createResource, createSignal, type InitializedResource, type JSXElement, useContext } from 'solid-js';
import { TournamentData } from '../models';
import { useApi } from './ApiContext';

function makeTournamentContext (id: string, getTournament: (id: string) => Promise<any>) {
  const [lastRefetch, setLastRefetch] = createSignal<number | null>(null);
  const [lastUpdatedPairing, setLastUpdatedPairing] = createSignal<number | null>(null);
  const initialValue: TournamentData = {
    id: 0,
    username: '',
    name: '',
    timeCategory: '',
    currentRound: 0,
    numRounds: 0,
    startDate: 0,
    federation: '???',
    players: [],
    gaps: [],
    pairings: [],
    standings: [],
    updatedAt: 0,
  };
  const [tournamentData, { refetch, mutate: mutateTournament }] = createResource(() => id, getTournament, { initialValue });
  const refetchTournament = () => {
    const now = Date.now();
    setLastRefetch(now);
    setLastUpdatedPairing(now);
    return refetch();
  }
  return [
    tournamentData as InitializedResource<TournamentData>,
    { refetchTournament, mutateTournament, lastRefetch,lastUpdatedPairing, setLastUpdatedPairing }
  ] as const
};

type TournamentContextType = ReturnType<typeof makeTournamentContext>;
const TournamentContext = createContext<TournamentContextType>();

export function TournamentProvider(props: { children: JSXElement, id?: string })  {
  const { getTournament } = useApi();
  if (!props.id) throw new Error('No tournament id provided');
  return (
    <TournamentContext.Provider value={makeTournamentContext(props.id ,getTournament)}>
      {props.children}
    </TournamentContext.Provider>
  )
}

export function useTournament() {
  const ctx = useContext(TournamentContext);
  if (!ctx) throw new Error('useTournament must be used within a TournamentProvider');
  return ctx;
}
