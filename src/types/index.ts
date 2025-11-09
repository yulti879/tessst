// Базовые типы
export type SeatType = 'disabled' | 'standard' | 'vip' | 'taken';

// Основные сущности кинотеатра
export interface CinemaHall {
  id: string;
  name: string;
  rows: number;
  seatsPerRow: number;
  layout?: Seat[][];
  prices?: {
    standard: number;
    vip: number;
  };
}

export interface Movie {
  id: string;
  title: string;
  poster: string;
  synopsis: string;
  duration: number; // в минутах
  origin: string;
}

export interface Screening {
  id: string;
  movieId: string;
  hallId: string;
  startTime: string; // "HH:MM"
  date: string;      // "YYYY-MM-DD"
  duration: number;  // в минутах
}

export interface Seat {
  type: SeatType;
  row: number;
  number: number;
  price: number;
}