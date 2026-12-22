import { useEffect, useMemo, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import styles from './styles/ClientSchedule.module.css';
import { WeekStrip } from '../../shared/ui/Calendar';
import { ClientBookingCard, bookingService, bookingQueryKeys, formatSlotDuration, formatSlotTime } from '../../entities/booking';
import { toIsoDate, parseIsoDate } from '../../shared/lib/date/isoDate';
import DefaultLoading from '../../shared/ui/DefaultLoading/DefaultLoading';
import DefaultError from '../../shared/ui/DefaultError/DefaultError';
import { ErrorHandlingMassage } from '../../shared/lib/api-error/apiErrorHandling';
import { AppointmentMenu } from './ui/AppointmentMenu';
import { openTelegramChat } from '../../shared/lib/telegram/openTelegramChat';

const DEFAULT_AVATAR = '/default-user.png';

type Availability = Awaited<ReturnType<typeof bookingService.getClientAvailability>>;

function getAvailableDates(availability: Availability | undefined, month: Date): Date[] {
  return availability?.days
    .map((day) => parseIsoDate(day.date))
    .filter((date) => date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth()) ?? [];
}

function pickNearestDate(dates: Date[], month: Date): Date | null {
  if (dates.length === 0) return null;

  const today = new Date();
  const monthIndex = month.getFullYear() * 12 + month.getMonth();
  const todayIndex = today.getFullYear() * 12 + today.getMonth();

  let anchor: Date;
  if (monthIndex === todayIndex) anchor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  else if (monthIndex < todayIndex) anchor = new Date(month.getFullYear(), month.getMonth() + 1, 0);
  else anchor = new Date(month.getFullYear(), month.getMonth(), 1);

  return dates.reduce((nearest, date) =>
    Math.abs(date.getTime() - anchor.getTime()) < Math.abs(nearest.getTime() - anchor.getTime()) ? date : nearest,
  );
}

function ClientSchedule() {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const isInitialized = useRef(false);

  const queryClient = useQueryClient();

  const monthParam = toIsoDate(currentMonth);
  const dayParam = selectedDate ? toIsoDate(selectedDate) : '';

  const { data: availability } = useQuery({
    queryKey: bookingQueryKeys.clientAvailability(monthParam),
    queryFn: () => bookingService.getClientAvailability(monthParam),
  });

  const availableDates = useMemo(() => getAvailableDates(availability, currentMonth), [availability, currentMonth]);

  useEffect(() => {
    if (!availability || isInitialized.current) return;
    isInitialized.current = true;
    setSelectedDate(pickNearestDate(availableDates, currentMonth));
  }, [availability, availableDates, currentMonth]);

  const handleMonthChange = async (month: Date) => {
    const monthKey = toIsoDate(month);
    const data = await queryClient.fetchQuery({
      queryKey: bookingQueryKeys.clientAvailability(monthKey),
      queryFn: () => bookingService.getClientAvailability(monthKey),
    });
    setCurrentMonth(month);
    setSelectedDate(pickNearestDate(getAvailableDates(data, month), month));
  };

  const { data: bookings, isPending, error } = useQuery({
    queryKey: bookingQueryKeys.clientDay(dayParam),
    queryFn: () => bookingService.getClientDay(dayParam),
    enabled: selectedDate !== null,
  });

  const cancelMutation = useMutation({
    mutationFn: (id: number) => bookingService.cancelClientBooking(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['booking', 'client'] }),
  });

  return (
    <div className={styles.schedule}>
      <WeekStrip
        month={currentMonth}
        onMonthChange={handleMonthChange}
        selectedDate={selectedDate}
        onSelect={setSelectedDate}
        availableDates={availableDates}
      />

      {!availability && <DefaultLoading />}

      {availability && availableDates.length === 0 && (
        <p className={styles.empty}>В этом месяце записей нет</p>
      )}

      {selectedDate && isPending && <DefaultLoading />}

      {selectedDate && error && <DefaultError text={ErrorHandlingMassage(error)} />}

      {selectedDate && bookings?.length === 0 && <p className={styles.empty}>На этот день записей нет</p>}

      {selectedDate && bookings?.map((item) => (
        <ClientBookingCard
          key={item.id}
          avatarUrl={item.barberAvatar ?? DEFAULT_AVATAR}
          barberName={item.barberName}
          serviceTitle={item.serviceTitle}
          time={formatSlotTime(item.provisionSlot.startTime)}
          duration={formatSlotDuration(item.provisionSlot.startTime, item.provisionSlot.endTime)}
          menu={
            <AppointmentMenu
              onWrite={() => openTelegramChat(item.barberUsername)}
              onCancel={() => cancelMutation.mutate(item.id)}
              isCancelling={cancelMutation.isPending}
            />
          }
        />
      ))}
    </div>
  );
}

export { ClientSchedule };
