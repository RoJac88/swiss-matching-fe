import { createSignal, Show, type Component } from "solid-js";
import { RegistrationEdit } from "./RegistrationEdit";
import { StartingRank } from "./StartingRank";
import { FaSolidPencil } from "solid-icons/fa";
import { Button } from "./ui/Button";
import { canEditTournament } from "../utils/permissions";
import { useTournament } from "../contexts/TournamentContext";
import { useApi } from "../contexts/ApiContext";

export const PlayersSection: Component = () => {
  const [showEdit, setShowEdit] = createSignal(false);
  const { username, role } = useApi();
  const [tdata] = useTournament();
  const canEdit = () => canEditTournament(username(), role(), tdata().username, tdata().endDate);
  return (
    <div>
      <Show when={canEdit()}>
        <Show when={showEdit()} fallback={
          <Button type='button' onClick={() => setShowEdit((prev) => !prev)}>
            <div style={{ display: 'flex', "align-items": 'center', gap: '8px' }}><div><FaSolidPencil /></div><div>Edit</div></div>
          </Button>
        }>
          <RegistrationEdit onDismiss={() => setShowEdit(false)} />
        </Show>
      </Show>
      <StartingRank />
    </div>
  )
}
