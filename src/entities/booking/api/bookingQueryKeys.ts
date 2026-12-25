export const bookingQueryKeys = {
  clientAvailability: (month: string) => ['booking', 'client', 'availability', month] as const,
  clientDay: (date: string) => ['booking', 'client', 'day', date] as const,
  barberAvailability: (month: string) => ['booking', 'barber', 'availability', month] as const,
  barberDay: (date: string) => ['booking', 'barber', 'day', date] as const,
};
