import React, { createContext, useContext, useState } from 'react';
import type { ClientMovie, CinemaState } from '../types/client';

interface CinemaContextType {
  movies: ClientMovie[];
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  selectedMovie?: ClientMovie;
  selectedTime?: string;
  selectedHall?: string;
  selectMovie: (movie: ClientMovie, time: string, hall: string) => void;
}

const CinemaContext = createContext<CinemaContextType | undefined>(undefined);

export const CinemaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedMovie, setSelectedMovie] = useState<ClientMovie>();
  const [selectedTime, setSelectedTime] = useState<string>();
  const [selectedHall, setSelectedHall] = useState<string>();

  const selectMovie = (movie: ClientMovie, time: string, hall: string) => {
    setSelectedMovie(movie);
    setSelectedTime(time);
    setSelectedHall(hall);
  };

  const movies: ClientMovie[] = [
    {
      id: '1',
      title: 'Первый фильм',
      poster: '/images/posters/poster1.jpg',
      synopsis: 'Описание первого фильма',
      duration: '130 минут',
      origin: 'США',
      halls: [
        {
          id: '1',
          name: 'Зал 1',
          times: ['10:20', '14:10', '18:40', '22:00']
        },
        {
          id: '2',
          name: 'Зал 2',
          times: ['11:15', '14:40', '16:00', '18:30', '21:00', '23:30']
        }
      ]
    },
    {
      id: '2',
      title: 'Альфа',
      poster: '/images/posters/poster2.jpg',
      synopsis: 'Описание второго фильма',
      duration: '96 минут',
      origin: 'Франция',
      halls: [
        {
          id: '1',
          name: 'Зал 1',
          times: ['10:20', '14:10', '18:40', '22:00']
        },
        {
          id: '2',
          name: 'Зал 2',
          times: ['11:15', '14:40', '16:00', '18:30', '21:00', '23:30']
        }
      ]
    },
    {
      id: '3',
      title: 'Хищник',
      poster: '/images/posters/poster2.jpg',
      synopsis: 'Описание третьего фильма',
      duration: '101 минута',
      origin: 'Канада, США',
      halls: [
        {
          id: '1',
          name: 'Зал 1',
          times: ['09:00', '10:10', '12:55', '14:15', '14:50', '16:30', '18:00', '18:50', '19:50', '20:55', '22:00']
        }
      ]
    }
  ];

  return (
    <CinemaContext.Provider value={{
      movies,
      selectedDate,
      setSelectedDate,
      selectedMovie,
      selectedTime,
      selectedHall,
      selectMovie
    }}>
      {children}
    </CinemaContext.Provider>
  );
};

export const useCinema = () => {
  const context = useContext(CinemaContext);
  if (!context) {
    throw new Error('useCinema must be used within CinemaProvider');
  }
  return context;
};