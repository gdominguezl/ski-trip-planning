import styles from './EmptyState.module.css';

interface Props {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState(props: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>{props.title}</h2>
        {props.description && <p className={styles.description}>{props.description}</p>}
      </div>
      {props.actionLabel && (
        <button className={styles.button} onClick={props.onAction}>
          {props.actionLabel}
        </button>
      )}
    </div>
  );
}

export function EmptyStateContainer() {
  return <EmptyState title="No content available" />;
}
