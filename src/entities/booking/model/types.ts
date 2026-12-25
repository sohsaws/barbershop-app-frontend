export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export interface BookingDay {
  date: string;
  bookingsCount: number;
}

export interface MonthBookings {
  month: string;
  days: BookingDay[];
}

export interface BookingSlot {
  id: number;
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface ClientBooking {
  id: number;
  userId: number;
  status: BookingStatus;
  serviceTitle: string;
  barberId: number;
  barberName: string;
  barberUsername: string | null;
  barberAvatar: string | null;
  provisionSlot: BookingSlot;
}

export interface BarberBooking {
  id: number;
  accountId: number;
  accountUsername: string;
  clientName: string;
  status: BookingStatus;
  serviceTitle: string;
  provisionSlot: BookingSlot;
}
