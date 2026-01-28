import { createSignal, Show, type Component } from "solid-js";
import { TextInput } from "./ui/TextInput";
import { NumberInput } from "./ui/NumberInput";
import { Button } from "./ui/Button";
import { FaSolidDatabase } from "solid-icons/fa";
import { useApi } from "../contexts/ApiContext";
import { Select } from "./ui/Select";
import { CircleLoader } from "./CircleLoader";
import { type Player } from "../models";
import styles from './CreatePlayerForm.module.css';

type Props = {
  onPlayerUpdated: (player: Player) => void;
  onSuccess?: (id: any) => void;
  onCancel?: () => void;
}

export const CreatePlayerForm: Component<Props> = (props) => {
  const { createPlayer, getPlayerFromFide, showToast } = useApi();
  const [firstName, setFirstName] = createSignal('');
  const [lastName, setLastName] = createSignal('');
  const [federation, setFederation] = createSignal('');
  const [fideId, setFideID] = createSignal(0);
  const [rating, setRating] = createSignal(0);
  const [ratingRapid, setRatingRapid] = createSignal(0);
  const [ratingBlitz, setRatingBlitz] = createSignal(0);
  const [title, setTitle] = createSignal('');
  const [canCheckFide, setCanCheckFide] = createSignal(true);
  const onSubmit = async (ev: SubmitEvent) => {
    ev.preventDefault();
    const payload = {
      firstName: firstName(),
      lastName: lastName(),
      federation: federation() || undefined,
      fideId: fideId() || undefined,
      rating: rating() || undefined,
      ratingRapid: ratingRapid() || undefined,
      ratingBlitz: ratingBlitz() || undefined,
      title: title() || undefined,
    };
    try {
      const { id } = await createPlayer(payload);
      if (id) props.onSuccess?.(id);
    } catch (err: any) {
      console.warn(err);
      showToast({ title: 'Failed to create player', message: err.message || String(err), variant: 'error'});
    }
  }
  const getFideData = async () => {
    if (!canCheckFide()) return;
    setCanCheckFide(false);
    try {
      const response = await getPlayerFromFide(fideId());
      if (response.type === 'fidePlayer') {
        const { player } = response;
        setFirstName(player.firstName);
        setLastName(player.lastName);
        setRating(player.rating);
        setRatingRapid(player.ratingRapid);
        setRatingBlitz(player.ratingBlitz);
        setTitle(player.title);
        setFederation(player.federation);
      }
      if (response.type === 'playerExists') {
        const { id } = response;
        props.onSuccess?.(id);
      }
      if (response.type === 'playerUpdated') {
        const { player } = response;
        props.onPlayerUpdated(player);
      }
    } catch (err: any) {
      showToast({ title: 'Failed to search for FIDE player', message: err.message || String(err), variant: 'warning' });
    } finally {
      setCanCheckFide(true);
    }
  }
  return (
    <div class={styles.root}>
      <h3 class={styles.header}>New Player</h3>
      <form onSubmit={onSubmit}>
        <div class={styles.row}>
          <NumberInput
            name='fide-id'
            label='FIDE ID:'
            value={fideId()}
            onChange={(value) => setFideID(value)}
          />
          <Show fallback={<div class={styles.loaderWrap}><CircleLoader /></div>} when={canCheckFide()}>
          <Button type='button' onClick={getFideData} variant="outline">
            <div class={styles.buttonInner}>
              <div><FaSolidDatabase /></div>
              <div>Sync FIDE</div>
            </div>
          </Button>
          </Show>
        </div>
        <div class={styles.row}>
          <TextInput
            name='first-name'
            label='First Name:'
            value={firstName()}
            onChange={(value) => setFirstName(value)}
          />
          <TextInput
            name='last-name'
            label='Last Name:'
            value={lastName()}
            onChange={(value) => setLastName(value)}
          />
        </div>
        <div class={styles.row}>
          <TextInput
            name='federation'
            label='Federation:'
            value={federation()}
            onChange={(value) => setFederation(value)}
          />
          <div class={styles.title}>
            <Select
              label='Title:'
              value={title() || ''}
              items={[
                { label: '', value: ''},
                { label: 'GM', value: 'GM'},
                { label: 'IM', value: 'IM'},
                { label: 'FM', value: 'FM'},
                { label: 'CM', value: 'CM'},
                { label: 'NM', value: 'NM'},
                { label: 'WGM', value: 'WGM'},
                { label: 'WIM', value: 'WIM'},
                { label: 'WFM', value: 'WFM'},
                { label: 'WCM', value: 'WCM'},
                { label: 'WNM', value: 'WNM'},
              ]}
              onChange={(v) => setTitle(v?.toString() || '')}
            />
          </div>
        </div>
        <div class={styles.row}>
          <NumberInput
            name='rating'
            label='Rating:'
            value={rating()}
            onChange={(value) => setRating(value)}
          />
          <NumberInput
            name='rating-rapid'
            label='Rapid Rating:'
            value={ratingRapid()}
            onChange={(value) => setRatingRapid(value)}
          />
          <NumberInput
            name='rating-blitz'
            label='Blitz Rating:'
            value={ratingBlitz()}
            onChange={(value) => setRatingBlitz(value)}
          />
        </div>
        <div class={styles.actions}>
          <Button type="submit">Create</Button>
          <Button type="button" variant="outline" onClick={() => props.onCancel?.()}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
