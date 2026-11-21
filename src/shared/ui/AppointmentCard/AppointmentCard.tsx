import type { ReactNode } from 'react';
import styles from './styles/AppointmentCard.module.css';
import { Avatar } from '../Avatar/Avatar';

interface AppointmentCardProps {
  avatarUrl?: string;
  name: string;
  serviceDescription: string;
  time: string;
  duration: string;
  action?: ReactNode;
}

function AppointmentCard({
  avatarUrl,
  name,
  serviceDescription,
  time,
  duration,
  action,
}: AppointmentCardProps) {
  return (
    <div className={styles.card}>
      {avatarUrl && (
        <Avatar
          photo={avatarUrl}
          alt={name}
          className={styles.avatar}
        />
      )}
      <div className={styles.content}>
        <p className={styles.name}>{name}</p>
        <p className={styles.service}>{serviceDescription}</p>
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
        {action && <div className={styles.action}>{action}</div>}
      </div>
    </div>
  );
}

export { AppointmentCard };
