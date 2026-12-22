import { api } from "../../../shared/api/apiClient";
import type { BarberBooking, ClientBooking, MonthBookings } from "../model/types";

export const bookingService = {
  getClientAvailability: (month: string) =>
    api.get<MonthBookings>('/api/provision-booking/client/availability', { params: { month } }).then((res) => res.data),

  getClientDay: (date: string) =>
    api.get<ClientBooking[]>('/api/provision-booking/client', { params: { date } }).then((res) => res.data),

  cancelClientBooking: (id: number) =>
    api.post(`/api/provision-booking/client/cancel/${id}`).then((res) => res.data),

  getBarberAvailability: (month: string) =>
    api.get<MonthBookings>('/api/provision-booking/barber/availability', { params: { month } }).then((res) => res.data),

  getBarberDay: (date: string) =>
    api.get<BarberBooking[]>('/api/provision-booking/barber', { params: { date } }).then((res) => res.data),

  cancelBarberBooking: (id: number) =>
    api.post(`/api/provision-booking/barber/cancel/${id}`).then((res) => res.data),
};
