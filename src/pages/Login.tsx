import { createSignal, onMount, type Component } from 'solid-js';
import { Button } from '../components/ui/Button';
import { TextInput } from '../components/ui/TextInput';
import { useApi } from '../contexts/ApiContext';
import { useNavigate } from '@solidjs/router';
import { SquareSpinner } from '../components/ui/SquareSpinner';
import styles from './Login.module.css';
import { useTitle } from '../contexts/TitleContext';

export const Login:  Component = () => {
  let formRef: HTMLFormElement | undefined;
  const { login, showToast } = useApi();
  const { setTournamentTitle } = useTitle();
  const [loading, setLoading] = createSignal(false);
  const navigate = useNavigate();
  const onSubmit = (ev: SubmitEvent) => {
    ev.preventDefault();
    const form = formRef;
    if (!form) return;
    const formData = new FormData(form);
    const username = formData.get('username');
    const password = formData.get('password');
    if (!username || !password) {
      showToast({ title: 'Form Incomplete', message: 'Missing username or password', variant: 'warning' });
      return;
    }
    setLoading(true);
    login(String(username), String(password))
      .then(() => {
        navigate('/tournaments');
        showToast({ title: 'Login successful', message: `Welcome ${username}`, variant: 'success' });
      })
      .catch((err) => {
        showToast({ title: `Login failed for user: ${username}`, message: err.message || String(err), variant: 'error' });
      })
      .finally(() => setLoading(false))
  }

  onMount(() => setTournamentTitle('Login'));
  return (
    <div class={styles.container}>
      <div classList={{ [styles.loadingOverlay]: true, [styles.hidden]: !loading() }}>
        <SquareSpinner />
      </div>
      <h2 class={styles.header}>Sign In</h2>
      <form onSubmit={onSubmit} ref={formRef}>
        <div class={styles.row}>
          <TextInput
            name='username'
            label='Username'
          />
        </div>
        <div class={styles.row}>
          <TextInput
            type='password'
            name='password'
            label='Password'
          />
        </div>
        <Button type='submit'>Login</Button>
      </form>
    </div>
  )
}
