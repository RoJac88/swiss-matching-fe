import {
  type Component,
  ErrorBoundary,
  Suspense,
  Show,
} from "solid-js";
import { useParams, useSearchParams } from "@solidjs/router"
import { TournamentHeader } from "../components/TournamentHeader";
import { Pairings } from "../components/Pairings";
import { Standings } from "../components/Standings";
import { TournamentProvider } from "../contexts/TournamentContext";
import { Tabs } from "../components/ui/Tabs";
import { showSection } from "../utils/showSection";
import { PlayersSection } from "../components/PlayersSection";
import { FaSolidChessPawn, FaSolidHandshake, FaSolidTrophy } from "solid-icons/fa";
import { SquareSpinner } from "../components/ui/SquareSpinner";
import { ErrorFallback } from "../components/ErrorFallback";
import { NotFound } from "./NotFound";
import styles from './Tournament.module.css';

export const Tournament: Component = () => {
  const pathParams = useParams();
  const [queryParams, setQueryParams] = useSearchParams();

  return (
    <>
      <ErrorBoundary fallback={(err) => 
        <Show
          when={err.cause === 'TournamentNotFound'}
          fallback={<ErrorFallback error={err} />}
          >
           <NotFound />
         </Show>
      }>
        <Suspense fallback={<div class={styles.loaderWrap}><SquareSpinner /></div>}>
          <TournamentProvider id={pathParams.id}>
            <TournamentHeader />
            <Tabs label={'section'} items={{
              players: {
                trigger: <div class={styles.trigger}><FaSolidChessPawn size={26} />Players</div>,
                content: <PlayersSection />,
              },
              standings: {
                trigger: <div class={styles.trigger}><FaSolidTrophy size={26} />Standings</div>,
                content: <Standings />,
              },
              pairings: {
                trigger: <div class={styles.trigger}><FaSolidHandshake size={26} />Pairings</div>,
                content: <Pairings />,
              },
            }} value={showSection(queryParams)} onChange={(value) => setQueryParams({ section: value }, { replace: true })} />
          </TournamentProvider>
        </Suspense>
      </ErrorBoundary>
    </>
  );
}
