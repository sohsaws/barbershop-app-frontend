import { useState } from 'react';
import styles from './styles/WeekStrip.module.css';
import { MonthSwitcher } from '../MonthSwitcher/MonthSwitcher';
import ListScroll from '../../ListScroll/ListScroll';
import { isSameDay } from '../../../lib/date/isSameDay';

const getMonthDays = (date: Date): Date[] => {
  const daysCount = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  return Array.from(
    { length: daysCount },
    (_, index) => new Date(date.getFullYear(), date.getMonth(), index + 1),
  );
};

function WeekStrip() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const days = getMonthDays(currentMonth);

  const shiftMonth = (delta: number) => {
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

  return (
    <div className={styles.week}>
      <MonthSwitcher
        month={currentMonth}
        onPrev={() => shiftMonth(-1)}
        onNext={() => shiftMonth(1)}
      />

      <ListScroll gap="8px">
        {days.map((day) => {
          const isSelected = isSameDay(day, selectedDate);
          const weekday = day
            .toLocaleDateString('ru-RU', { weekday: 'short' })
            .replace('.', '')
            .toUpperCase();

          return (
            <button
              key={day.getDate()}
              type="button"
              className={`${styles.day} ${isSelected ? styles.active : ''}`}
              onClick={() => setSelectedDate(day)}
            >
              <span className={styles.weekday}>{weekday}</span>
              <span className={styles.number}>{day.getDate()}</span>
            </button>
          );
        })}
      </ListScroll>
    </div>
  );
}

export { WeekStrip };
