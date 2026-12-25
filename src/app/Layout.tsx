import styles from './styles/Layout.module.css';
import { useLocation, useNavigate, useOutlet } from 'react-router-dom';
import { ArrowLeft, Bell, Settings } from 'lucide-react';
import BottomNav from '../shared/ui/BottomNav/BottomNav';
import Logo from '../shared/ui/Logo/Logo';
import { SocialLinksModal } from '../features/social-links';

const pageTitles: Record<string, string> = {
  '/': '',
  '/schedule': 'Записи',
  '/profile': 'Профиль',
  '/notifications': 'Уведомления',
  '/settings': 'Настройки',
  '/search': 'Поиск',
  '/barber-services': 'Услуги',
  '/barber-services/create': 'Создать услугу',
}

const mainPaths = ['/', '/schedule', '/profile'];

function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const outlet = useOutlet();

  const currentTitle = pageTitles[location.pathname];
  const isMainPage = mainPaths.includes(location.pathname);

  const handleBack = () => {
    const hasHistory = location.key !== 'default';
    if (hasHistory) {
      navigate(-1);
    } else {
      navigate('/', { replace: true, state: { direction: 'back' } });
    }
  };

  return (
    <div className={styles.page}>
      <>
        <header className={styles.header}>
          <div className={styles.brand}>
            {isMainPage ? (
              <>
                <Logo />
                <span className={styles.appName}>Trimly</span>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleBack}
                  aria-label="Назад"
                  className={styles.backLink}
                >
                  <ArrowLeft size={24} />
                </button>
                <h1 className={styles.title}>{currentTitle}</h1>
              </>
            )}
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.actionButton}
              onClick={() => navigate('/notifications')}
              aria-label="Уведомления"
            >
              <Bell className={styles.actionIcon} />
            </button>
            <button
              type="button"
              className={styles.actionButton}
              onClick={() => navigate('/settings')}
              aria-label="Настройки"
            >
              <Settings className={styles.actionIcon} />
            </button>
          </div>
        </header>

        <main className={styles.main}>{outlet}</main>
      </>

      <BottomNav />
      <SocialLinksModal />
    </div>
  )
}

export default Layout