import { useEffect, useState } from 'react';
import styles from './styles/NotificationsPage.module.css';
import { notificationService } from '@/entities/notification/api/notificationApi';
import type { NotificationResponse } from '@/entities/notification/model/types';
import { useNavigate } from 'react-router-dom';

type UiNotification = {
    id: number;
    title: string;
    date: string;
    description: string;
    unread: boolean;
};

const formatDate = (iso: string): string => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const toUi = (n: NotificationResponse): UiNotification => ({
    id: n.id,
    title: n.title,
    date: formatDate(n.createdAt),
    description: n.description,
    unread: !n.read,
});

function NotificationsPage() {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState<UiNotification[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [removingId, setRemovingId] = useState<number | null>(null);

    useEffect(() => {
        let cancelled = false;

        setLoading(true);
        setError(null);

        notificationService
            .getByAccountId()
            .then((data) => {
                if (!cancelled) setNotifications(data.map(toUi));
            })
            .catch((e) => {
                if (!cancelled) setError(e?.message ?? 'Не удалось загрузить уведомления');
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    const handleMarkAsRead = (id: number) => {
        setNotifications((prev) =>
            prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
        );
        // TODO: когда появится эндпоинт на бэке — вызвать notificationService.markAsRead(id)
    };

    const handleOpenNotification = (id: number) => {
        handleMarkAsRead(id);
        navigate(`/notifications/${id}`);
    };

    const handleRemove = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        setRemovingId(id);

        setTimeout(() => {
            setNotifications((prev) => prev.filter((item) => item.id !== id));
            setRemovingId(null);
        }, 300);
        // TODO: когда появится эндпоинт на бэке — вызвать notificationService.remove(id)
    };

    if (loading) {
        return (
            <section className={styles.page}>
                <div className={styles.emptyState}>
                    <p className={styles.message}>Загрузка...</p>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className={styles.page}>
                <div className={styles.emptyState}>
                    <p className={styles.message}>{error}</p>
                </div>
            </section>
        );
    }

    return (
        <section className={styles.page}>
            {notifications.length === 0 ? (
                <div className={styles.emptyState}>
                    <p className={styles.message}>Уведомлений пока нет</p>
                </div>
            ) : (
                <div className={styles.notificationsContainer}>
                    {notifications.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => handleOpenNotification(item.id)}
                            className={`${styles.notificationCard} ${
                                item.unread ? styles.unread : ''
                            } ${removingId === item.id ? styles.removing : ''}`}
                        >
                            <div className={styles.iconContainer}>
                                <svg
                                    className={styles.icon}
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="8" x2="12" y2="12" />
                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                </svg>
                            </div>

                            <div className={styles.contentContainer}>
                                <div className={styles.contentContainerUp}>
                                    <p className={styles.title}>{item.title}</p>
                                    <div className={styles.metaRight}>
                                        <span className={styles.date}>{item.date}</span>
                                        <button
                                            type="button"
                                            className={styles.removeBtn}
                                            onClick={(e) => handleRemove(e, item.id)}
                                            aria-label="Удалить уведомление"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                </div>
                                <p className={styles.description}>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default NotificationsPage;