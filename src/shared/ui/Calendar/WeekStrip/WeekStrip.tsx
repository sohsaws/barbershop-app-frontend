import { useEffect, useMemo, useRef } from 'react';
import styles from './styles/WeekStrip.module.css';
import { MonthSwitcher } from '../MonthSwitcher/MonthSwitcher';
import { isSameDay } from '../../../lib/date/isSameDay';
import ListScroll from '../../ListScroll/ListScroll';

interface WeekStripProps {
  month: Date;
  onMonthChange: (month: Date) => void;
  selectedDate: Date | null;
  onSelect: (date: Date) => void;
  availableDates: Date[];
}

function WeekStrip({ month, onMonthChange, selectedDate, onSelect, availableDates }: WeekStripProps) {
  const days = useMemo(
    () =>
      availableDates
        .filter((day) => day.getFullYear() === month.getFullYear() && day.getMonth() === month.getMonth())
        .sort((a, b) => a.getTime() - b.getTime()),
    [availableDates, month],
  );
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [selectedDate, days]);

  const shiftMonth = (delta: number) => {
    onMonthChange(new Date(month.getFullYear(), month.getMonth() + delta, 1));
  };

  return (
    <div className={styles.week}>
      <MonthSwitcher
        month={month}
        onPrev={() => shiftMonth(-1)}
        onNext={() => shiftMonth(1)}
      />

      <ListScroll gap={8}>
        {days.map((day) => {
          const isSelected = selectedDate !== null && isSameDay(day, selectedDate);
          const weekday = day
            .toLocaleDateString('ru-RU', { weekday: 'short' })
            .replace('.', '')
            .toUpperCase();

          return (
            <button
              key={day.getTime()}
              ref={isSelected ? activeRef : undefined}
              type="button"
              className={`${styles.day} ${isSelected ? styles.active : ''}`}
              onClick={() => onSelect(day)}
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
