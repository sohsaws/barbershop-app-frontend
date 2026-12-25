import styles from './styles/BarberBookingCard.module.css';
import type { BookingStatus } from '../../model/types';
import { openTelegramChat } from '../../../../shared/lib/telegram/openTelegramChat';

const statusLabels: Record<BookingStatus, string> = {
  PENDING: 'Ожидает',
  CONFIRMED: 'Подтверждена',
  COMPLETED: 'Выполнено',
  CANCELLED: 'Отменено',
};

const statusClassNames: Record<BookingStatus, string> = {
  PENDING: styles.pending,
  CONFIRMED: styles.confirmed,
  COMPLETED: styles.completed,
  CANCELLED: styles.cancelled,
};

interface BarberBookingCardProps {
  name: string;
  username: string;
  serviceTitle: string;
  time: string;
  duration: string;
  status: BookingStatus;
  onCancel: () => void;
  isCancelling: boolean;
}

function BarberBookingCard({
  name,
  username,
  serviceTitle,
  time,
  duration,
  status,
  onCancel,
  isCancelling,
}: BarberBookingCardProps) {
  const canCancel = status === 'PENDING' || status === 'CONFIRMED';

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <p className={styles.name}>{name}</p>
        <span className={`${styles.status} ${statusClassNames[status]}`}>
          {statusLabels[status]}
        </span>
      </div>
      <p className={styles.service}>{serviceTitle}</p>
      <div className={styles.meta}>
        <svg
          className={styles.icon}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span className={styles.time}>{time}</span>
        <span className={styles.dot}>•</span>
        <span className={styles.duration}>{duration}</span>
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.write}
          onClick={() => openTelegramChat(username)}
        >
          Написать
        </button>
        {canCancel && (
          <button
            type="button"
            className={styles.remove}
            aria-label="Отменить запись"
            onClick={onCancel}
            disabled={isCancelling}
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

export { BarberBookingCard };
