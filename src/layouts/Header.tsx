import { Show, type Component } from "solid-js";
import { FaSolidChess, FaSolidUser } from "solid-icons/fa";
import { useApi } from "../contexts/ApiContext";
import { TbLogin, TbLogout, TbSettings, TbUserPlus } from "solid-icons/tb";
import { A } from "@solidjs/router";
import { Button } from "../components/ui/Button";
import styles from './Header.module.css';

export const Header: Component = () => {
  const { username, role, logout } = useApi();
  return (
    <header class={styles.container}>
      <A href="/" end>
        <div class={styles.siteTitle}>
          <FaSolidChess />
          <div>Swiss Manager</div>
        </div>
      </A>
      <div class={styles.userWrap}>
        <Show fallback={
          <>
            <A href="/login">
              <Button type="button" variant="outline">
                <div class={styles.buttonInner}>
                  <TbLogin size={28} />
                  <div>Login</div>
                </div>
              </Button>
            </A>
            <A href="/register">
              <Button type="button" variant="secondary">
                <div class={styles.buttonInner}>
                  <TbUserPlus size={26} />
                  <div class={styles.register}>Register</div>
                </div>
              </Button>
            </A>
          </>
        } when={username()}>{(user) =>
          <>
          <div classList={{ [styles.username]: true, [styles.admin]: role() === 'admin' }}>
            <div>{user()}</div>
            <Show when={role() === 'admin'} fallback={<FaSolidUser />}>
              <TbSettings size={26} />
            </Show>
            
          </div>
          <Button type='button' variant="outline" onClick={logout}>
            <div class={styles.buttonInner}>
              <TbLogout />
              <div>Logout</div>
            </div>
          </Button>
          </>
        }</Show>
      </div>
    </header>
  );
}
