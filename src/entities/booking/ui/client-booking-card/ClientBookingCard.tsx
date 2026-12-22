import type { ReactNode } from 'react';
import styles from './styles/ClientBookingCard.module.css';
import { Avatar } from '../../../../shared/ui/Avatar/Avatar';

interface ClientBookingCardProps {
  avatarUrl: string;
  barberName: string;
  serviceTitle: string;
  time: string;
  duration: string;
  menu?: ReactNode;
}

function ClientBookingCard({
  avatarUrl,
  barberName,
  serviceTitle,
  time,
  duration,
  menu,
}: ClientBookingCardProps) {
  return (
    <div className={styles.card}>
      {menu && <div className={styles.menu}>{menu}</div>}
      <Avatar
        photo={avatarUrl}
        alt={barberName}
        className={styles.avatar}
      />
      <div className={styles.content}>
        <p className={styles.name}>{barberName}</p>
        <p className={styles.service}>{serviceTitle}</p>
        <div className={styles.divider} />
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
      </div>
    </div>
  );
}

export { ClientBookingCard };
