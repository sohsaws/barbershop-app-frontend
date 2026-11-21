import styles from './styles/BarberSchedule.module.css';
import { MonthCalendar } from '../../features/schedule-month-calendar';
import { AppointmentCard } from '../../shared/ui/AppointmentCard/AppointmentCard';

const today = new Date();
const markedDates = [0, 2, 5, 9, 14, 21].map(
  (offset) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset),
);

const appointments = [
  {
    id: 1,
    name: 'Чел',
    serviceDescription: 'Удлиненная стрижка',
    time: '10:30',
    duration: '45 минут сеанс',
  },
  {
    id: 2,
    name: 'Чел',
    serviceDescription: 'Удлиненная стрижка',
    time: '10:59',
    duration: '45 минут сеанс',
  },
  {
    id: 3,
    name: 'Чел',
    serviceDescription: 'Удлиненная стрижка',
    time: '10:59',
    duration: '45 минут сеанс',
  },
  {
    id: 4,
    name: 'Чел',
    serviceDescription: 'Удлиненная стрижка',
    time: '10:59',
    duration: '45 минут сеанс',
  },
  {
    id: 5,
    name: 'Чел',
    serviceDescription: 'Удлиненная стрижка',
    time: '10:59',
    duration: '45 минут сеанс',
  },
];

function BarberSchedule() {
  return (
    <div className={styles.schedule}>
      <MonthCalendar markedDates={markedDates} />

      <div className={styles.divider}>
        <span className={styles.handle} />
      </div>

      {appointments.map((item) => (
        <AppointmentCard
          key={item.id}
          name={item.name}
          serviceDescription={item.serviceDescription}
          time={item.time}
          duration={item.duration}
        />
      ))}
    </div>
  );
}

export { BarberSchedule };
