import { createSignal, type Component } from "solid-js"
import { TextInput } from "../components/ui/TextInput";
import { NumberInput } from "../components/ui/NumberInput";
import { Button } from "../components/ui/Button";
import { DateInput } from "../components/ui/DateInput";
import { useNavigate } from "@solidjs/router";
import { RadioInput } from "../components/ui/RadioInput";
import { Combobox } from "../components/ui/Combobox";
import { Flag, flagPositions } from "../components/Flag";
import styles from './NewTournament.module.css';
import { useApi } from "../contexts/ApiContext";

const federationOptions = Object.keys(flagPositions).map((fed) => ({
  label: fed,
  value: fed,
}))

export const NewTournament: Component = () => {
  const { createTournament, showToast } = useApi();
  const [fed, setFed] = createSignal('');
  const navigate = useNavigate();
  let formRef: HTMLFormElement | undefined;
  const onSubmit = async (ev: SubmitEvent) => {
    ev.preventDefault();
    if (!formRef) return;
    const formData = new FormData(formRef);
    const name = formData.get('name')?.toString() ?? '';
    const url = formData.get('url')?.toString() ?? '';
    const rounds = Number(formData.get('rounds')?.valueOf()) ?? 1;
    const timeCategory = formData.get('category')?.toString() ?? 'standard';
    const dateStr = formData.get('start-date') ?? '';
    const startDate = (new Date(dateStr.toString())).getTime() / 1000;
    const newTournament = { name, rounds, timeCategory, startDate, url, federation: fed() || undefined };
    try {
      const { id } = await createTournament(newTournament);
      navigate(`/tournaments/${id}`);
      showToast({ title: 'Tournament created!', message: 'Ready to add players!', variant: 'success' });
    } catch (err: any) {
      showToast({ title: 'Failed to create tournament', message: err.message || String(err), variant: 'error' })
      console.warn(err);
    }
  }
  return (
    <div class={styles.container}>
      <form ref={formRef} onSubmit={onSubmit}>
        <div class={styles.row}>
          <TextInput name='name' label='Name:' />
        </div>
        <div class={styles.row}>
          <div class={styles.urlWrap}>
            <TextInput name='url' label='Tournament URL:' />
          </div>
          <div class={styles.fedWrap}>
            <div class={styles.fedPreview}>
              <Flag federation={fed()} />
            </div>
            <Combobox
              name='federatiion'
              label='Federation:'
              items={[{ label: '', value: ''}, ...federationOptions]}
              onChange={(val) => setFed(val.value)}
            />
          </div>
          <div class={styles.roundWrap}>
            <NumberInput name='rounds' label='Rounds:' minValue={1} />
          </div>
          <RadioInput name='category' label='Time Control Category' items={[
            { label: 'Standard', value: 'standard' },
            { label: 'Rapid', value: 'rapid' },
            { label: 'Blitz', value: 'blitz' },
          ]} />
          <DateInput name="start-date" label="Start Date:" />
        </div>
        <div>
          <Button type="submit">Submit</Button>
        </div>
      </form>
    </div>
  )
}
