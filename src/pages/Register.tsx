import { createSignal, onMount, type Component } from "solid-js"
import { TextInput } from "../components/ui/TextInput";
import { Button } from "../components/ui/Button";
import { useApi } from "../contexts/ApiContext";
import styles from './Register.module.css';
import { useNavigate } from "@solidjs/router";
import { SquareSpinner } from "../components/ui/SquareSpinner";
import { useTitle } from "../contexts/TitleContext";

export const Register: Component = () => {
  const { registerUser, showToast } = useApi();
  const { setTournamentTitle } = useTitle();
  const navigate = useNavigate();
  const [loading, setLoading] = createSignal(false);
  const [username, setUsername] = createSignal('');
  const [password, setPassword] = createSignal('');
  const [confirmPassword, setConfirmPassword] = createSignal('');
  const [email, setEmail] = createSignal('');
  const [usernameError, setUsernameError] = createSignal<string | null>(null);
  const onSubmit = (ev: SubmitEvent) => {
    ev.preventDefault();
    if (passwordError()) return;
    setUsernameError(null);
    setLoading(true);
    registerUser(username(), password(), email() || undefined)
      .then(() => {
        navigate('/login');
        showToast({ title: 'User created', message: `Successfully created user: ${username()}`, variant: 'success' });
      })
      .catch((err: any) => {
        showToast({ title: 'Failed to created user', message: err.message || String(err), variant: 'error' });
        if (err.cause === 'UsernameTaken') {
          setUsernameError('Pick a different username');
        }
    })
    .finally(() => setLoading(false))
  }
  const passwordError = () => password() !== confirmPassword();
  onMount(() => setTournamentTitle('Register'));
  return (
    <div class={styles.container}>
      <div classList={{ [styles.loadingOverlay]: true, [styles.hidden]: !loading() }}>
        <SquareSpinner />
      </div>
      <h2 class={styles.header}>User Registration</h2>
      <form onSubmit={onSubmit}>
        <div class={styles.row}>
          <TextInput
            name='username'
            label='Username'
            value={username()}
            onChange={(val) => setUsername(val)}
            validationState={usernameError() ? 'invalid' : 'valid'}
            error={usernameError() || ''}
          />
        </div>
        <div class={styles.row}>
          <TextInput
            type='password'
            name='password'
            label='Password'
            value={password()}
            onChange={(val) => setPassword(val)}
            validationState={passwordError() ? 'invalid' : 'valid'}
            error={passwordError() ? 'passwords must match' : ''}
          />
        </div>
        <div class={styles.row}>
          <TextInput
            type='password'
            name='confirm-password'
            label='Confirm Password'
            value={confirmPassword()}
            onChange={(val) => setConfirmPassword(val)}
            validationState={passwordError() ? 'invalid' : 'valid'}
            error={passwordError() ? 'passwords must match' : ''}
          />
        </div>
        <div class={styles.row}>
          <TextInput
            name='email'
            type='email'
            label='Email (optional)'
            value={email()}
            onChange={(val) => setEmail(val)}
          />
        </div>
        <Button type='submit'>Submit</Button>
      </form>
    </div>
  )
}
