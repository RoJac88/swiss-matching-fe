import { A, useNavigate } from "@solidjs/router"
import { useApi } from '../contexts/ApiContext';
import { createEffect, onMount, type Component } from "solid-js";
import { Button } from "../components/ui/Button";
import { BsGlobe, BsPeopleFill, BsPersonFillAdd, BsShareFill, BsShieldLockFill, BsTrophyFill } from "solid-icons/bs";
import { TbLogin, TbSearch, TbUserPlus } from "solid-icons/tb";
import { FaSolidChess } from "solid-icons/fa";
import styles from './Home.module.css';
import { useTitle } from "../contexts/TitleContext";

export const Home: Component = () => {
  const { resetTitle } = useTitle();
  const navigate = useNavigate();
  const { username } = useApi();
  createEffect(() => {
    if (username()) {
      navigate("/tournaments");
    }
  })
  onMount(() => resetTitle())
  return (
    <div class={styles.container}>
      <header class={styles.header}>
        <h1 class={styles.title}>
          <FaSolidChess />
          <div>Swiss Manager</div>
        </h1>
        <p class={styles.subtitle}>Effortlessly create, manage, and share Swiss format chess tournaments.</p>
        <div class={styles.ctaButtons}>
            <A href="/register">
              <Button type="button" variant="secondary">
                <div class={styles.buttonInner}>
                  <TbUserPlus size={24} />
                  <div class={styles.register}>Register</div>
                </div>
              </Button>
            </A>
            <A href="/login">
              <Button type="button" variant="outline">
                <div class={styles.buttonInner}>
                  <TbLogin size={28} />
                  <div>Login</div>
                </div>
              </Button>
            </A>
            <A href="/tournaments">
              <Button type="button">
                <div class={styles.buttonInner}>
                  <TbSearch size={28} />
                  <div>Browse Tournaments</div>
                </div>
              </Button>
            </A>
        </div>
      </header>

<section class={styles.features}>
        <h2 class={styles.featuresTitle}>Key Features</h2>
        <div class={styles.featuresGrid}>
          <div class={styles.featureCard}>
            <h3>
              <BsTrophyFill class={styles.featureIcon} />
              Swiss Format Tournaments
            </h3>
            <p>Create and manage tournaments with automatic pairings and result tracking.</p>
          </div>

          <div class={styles.featureCard}>
            <h3>
              <BsGlobe class={styles.featureIcon} />
              FIDE Integration
            </h3>
            <p>Fetch players from FIDE by ID, including updated ratings and stats.</p>
          </div>

          <div class={styles.featureCard}>
            <h3>
              <BsPersonFillAdd class={styles.featureIcon} />
              Custom Players & Late Joins
            </h3>
            <p>Register custom players and allow late entries without disrupting the tournament.</p>
          </div>

          <div class={styles.featureCard}>
            <h3>
              <BsShareFill class={styles.featureIcon} />
              Public Sharing
            </h3>
            <p>Store pairings and results publicly for easy linking and sharing.</p>
          </div>

          <div class={styles.featureCard}>
            <h3>
              <BsPeopleFill class={styles.featureIcon} />
              Player Management
            </h3>
            <p>Keep track of registered players for quick inclusion in future tournaments.</p>
          </div>

          <div class={styles.featureCard}>
            <h3>
              <BsShieldLockFill class={styles.featureIcon} />
              Secure Access
            </h3>
            <p>Only registered users can create tournaments, with edit permissions limited to creators. Guests can browse freely.</p>
          </div>
        </div>
      </section>

      <footer class={styles.footer}>
        <p>&copy; 2026 Swiss Manager. All rights reserved.</p>
      </footer>
    </div>
  )
}
