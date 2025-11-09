// src/types/client.ts
import type { CinemaHall, Movie } from '.'; // импорт из index.ts

// Типы мест
export type SeatType = 'standard' | 'vip' | 'disabled' | 'taken';

export interface Seat {
  type: SeatType;
  row: number;
  number: number;
  price?: number;
}

// Навигация
export interface Day {
  date: Date;
  day: string;
  number: string;
  today: boolean;
  chosen: boolean;
  weekend: boolean;
  next?: boolean;
  prev?: boolean;
}

// Адаптированные для клиента интерфейсы
export interface ClientHall {
  id: string;
  name: string;
  times: string[];
  seats?: Seat[][]; // схема мест для клиентской части
}

export interface ClientMovie {
  id: string;
  title: string;
  poster: string;
  synopsis: string;
  duration: string; // "130 минут" - форматированная строка
  origin: string;
  halls: ClientHall[];
}

// Бронирование и билеты
export interface BookingData {
  id: string;
  movieTitle: string;
  startTime: string;
  hallName: string;
  selectedSeats: string[];
  seats: string[];
  totalPrice: number;
  bookingTime: string;
}

export interface Ticket {
  id: string;
  movieTitle: string;
  hallName: string;
  startTime: string;
  seats: string[];
  totalPrice: number;
  qrCode: string;
  bookingTime: string;
  bookingId?: string;
  expiresAt?: string;
  status?: 'active' | 'used' | 'cancelled';
}

// Контекст и пропсы
export interface CinemaState {
  selectedDate: Date;
  movies: ClientMovie[];
  setSelectedDate: (date: Date) => void;
  setMovies: (movies: ClientMovie[]) => void;
}

export interface MovieCardProps {
  movie: ClientMovie;
}

export interface HallScheduleProps {
  hall: ClientHall;
  movieTitle: string;
}

export interface TicketLayoutProps {
  type: 'payment' | 'ticket';
  movieTitle: string;
  seats: string;
  hall: string;
  startTime: string;
  cost?: number;
  qrCode?: string;
  onGetTicket?: () => void;
}