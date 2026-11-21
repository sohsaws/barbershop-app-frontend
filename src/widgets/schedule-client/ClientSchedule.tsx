import styles from './styles/ClientSchedule.module.css';
import { WeekStrip } from '../../features/schedule-week-strip';
import { AppointmentCard } from '../../shared/ui/AppointmentCard/AppointmentCard';

const appointments = [
  {
    id: 1,
    avatarUrl: '/default-user.png',
    name: 'Чел',
    serviceDescription: 'Удлиненная стрижка',
    time: '10:30',
    duration: '45 минут сеанс',
  },
  {
    id: 2,
    avatarUrl: '/default-user.png',
    name: 'Чел',
    serviceDescription: 'Удлиненная стрижка',
    time: '10:30',
    duration: '45 минут сеанс',
  },
];

function ClientSchedule() {
  return (
    <div className={styles.schedule}>
      <WeekStrip />

      {appointments.map((item) => (
        <AppointmentCard
          key={item.id}
          avatarUrl={item.avatarUrl}
          name={item.name}
          serviceDescription={item.serviceDescription}
          time={item.time}
          duration={item.duration}
          action={<button type="button" className={styles.cancel}>Отменить</button>}
        />
      ))}
    </div>
  );
}

export { ClientSchedule };
