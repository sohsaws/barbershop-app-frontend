import styles from './styles/HomePage.module.css';
import CategoryList from '../../widgets/category-list';
import ProvisionCardList from '../../widgets/provision-list-home/ProvisionCardList';
import { Search, Funnel } from 'lucide-react';
import { AccountGreet } from '../../entities/account';
import { Link } from 'react-router';

function HomePage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <AccountGreet />
        <div
          role="search"
          className={styles.search}
        >
          <Link to="/search" className={styles.searchLink}>
            <Search className={styles.searchIcon} width={18} height={18} aria-hidden="true" />
            <span className={styles.searchPlaceholder}>Ищите по сервису...</span>
          </Link>
          <button
            type="button"
            className={styles.filterButton}
            aria-label="Open filters"
          >
            <Funnel size={19} aria-hidden="true" />
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <section aria-label="Categories">
          <CategoryList />
        </section>
        <section aria-label="Services">
          <ProvisionCardList />
        </section>
      </main>
    </div>
  )
}

export default HomePage
