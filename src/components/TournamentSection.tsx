import { type Component } from 'solid-js';
import styles from './TournamentSection.module.css';
import { TbGitBranch, TbPencil, TbTrophy, TbUserCircle } from 'solid-icons/tb';

type Props = {
  name: string;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
}

const sectionIcon = (name: string, disabled?: boolean, active?: boolean) => {
  let color = disabled ? 'var(--clr-text-soft)' : 'var(--clr-text-primary)';
  if (active) color = 'var(--clr-primary)';
  switch (name) {
    case 'standings': {
      return <TbTrophy height={32} width={32} color={color} />;
    }
    case 'pairings': {
      return <TbGitBranch height={32} width={32} color={color} />;
    }
    case 'players': {
      return <TbUserCircle height={32} width={32} color={color} />
    }
    default: {
      return <></>;
    }
  }
}

export const TournamentSection: Component<Props> = (props) => (
  <div
    onClick={() => {
      if (!props.disabled && !props.active) props.onClick?.()
    }}
    classList={{
      [styles.wrapper]: true,
      [styles.disabled]: props.disabled,
      [styles.active]: props.active,
    }}
    >
    {sectionIcon(props.name, props.disabled, props.active)}
    <div class={styles.name}>{props.name}</div>
  </div>
)


