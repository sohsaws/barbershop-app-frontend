import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styles from './styles/NotificationPage.module.css';
import { notificationService } from '@/entities/notification/api/notificationApi';
import type { NotificationResponse } from '@/entities/notification/model/types';

const formatDate = (iso: string): string => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

function NotificationPage() {
    const { id } = useParams<{ id: string }>();
    const notificationId = Number(id);

    const [notification, setNotification] = useState<NotificationResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id || Number.isNaN(notificationId)) {
            setError('Некорректный идентификатор уведомления');
            setLoading(false);
            return;
        }

        let cancelled = false;
        setLoading(true);
        setError(null);

        notificationService
            .getById(notificationId)
            .then((data) => {
                if (!cancelled) setNotification(data);
            })
            .catch((e) => {
                if (!cancelled) setError(e?.message ?? 'Не удалось загрузить уведомление');
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [id, notificationId]);

    if (loading) {
        return (
            <section className={styles.page}>
                <p className={styles.message}>Загрузка...</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className={styles.page}>
                <p className={styles.message}>{error}</p>
            </section>
        );
    }

    if (!notification) {
        return (
            <section className={styles.page}>
                <p className={styles.message}>Уведомление не найдено</p>
            </section>
        );
    }

    return (
        <section className={styles.page}>
            <div className={styles.banner} />

            <div className={styles.contentContainer}>
                <div className={styles.stylesUpContentContainer}>
                    <h1 className={styles.title}>{notification.title}</h1>
                    <p className={styles.date}>{formatDate(notification.createdAt)}</p>
                </div>
                <p className={styles.description}>{notification.description}</p>
            </div>

            <div className={styles.buttonContainer}>
                <button className={styles.deleteButton}>Удалить</button>
            </div>
        </section>
    );
}

export default NotificationPage;