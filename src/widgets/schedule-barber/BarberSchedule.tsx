import { useMemo, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import styles from './styles/BarberSchedule.module.css';
import { MonthCalendar, MonthSwitcher, type MonthCalendarHandle } from '../../shared/ui/Calendar';
import { BarberBookingCard, bookingService, bookingQueryKeys, formatSlotDuration, formatSlotTime } from '../../entities/booking';
import { toIsoDate, parseIsoDate } from '../../shared/lib/date/isoDate';
import DefaultLoading from '../../shared/ui/DefaultLoading/DefaultLoading';
import DefaultError from '../../shared/ui/DefaultError/DefaultError';
import { ErrorHandlingMassage } from '../../shared/lib/api-error/apiErrorHandling';

function BarberSchedule() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const calendarRef = useRef<MonthCalendarHandle>(null);

  const queryClient = useQueryClient();

  const monthParam = toIsoDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1));
  const dayParam = toIsoDate(selectedDate);

  const { data: availability } = useQuery({
    queryKey: bookingQueryKeys.barberAvailability(monthParam),
    queryFn: () => bookingService.getBarberAvailability(monthParam),
  });

  const markedDates = useMemo(
    () =>
      availability?.days.map((day) => parseIsoDate(day.date)) ?? [],
    [availability],
  );

  const { data: bookings, isPending, error } = useQuery({
    queryKey: bookingQueryKeys.barberDay(dayParam),
    queryFn: () => bookingService.getBarberDay(dayParam),
  });

  const cancelMutation = useMutation({
    mutationFn: (id: number) => bookingService.cancelBarberBooking(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['booking', 'barber'] }),
  });

  return (
    <div className={styles.schedule}>
      <MonthSwitcher
        month={currentMonth}
        onPrev={() => calendarRef.current?.goToMonth(-1)}
        onNext={() => calendarRef.current?.goToMonth(1)}
      />

      <MonthCalendar
        ref={calendarRef}
        month={currentMonth}
        onMonthChange={setCurrentMonth}
        selectedDate={selectedDate}
        onSelect={setSelectedDate}
        markedDates={markedDates}
        keyboardNavigation
      />

      <div className={styles.divider}>
        <span className={styles.handle} />
      </div>

      {isPending && <DefaultLoading />}

      {error && <DefaultError text={ErrorHandlingMassage(error)} />}

      {bookings?.length === 0 && <p className={styles.empty}>На этот день записей нет</p>}

      {bookings?.map((item) => (
        <BarberBookingCard
          key={item.id}
          name={item.clientName}
          username={item.accountUsername}
          serviceTitle={item.serviceTitle}
          time={formatSlotTime(item.provisionSlot.startTime)}
          duration={formatSlotDuration(item.provisionSlot.startTime, item.provisionSlot.endTime)}
          status={item.status}
          onCancel={() => cancelMutation.mutate(item.id)}
          isCancelling={cancelMutation.isPending}
        />
      ))}
    </div>
  );
}

export { BarberSchedule };
