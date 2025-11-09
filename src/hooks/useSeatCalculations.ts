import { useCallback } from 'react';
import type { Seat } from '../types/client';

interface UseSeatCalculationsReturn {
  calculateTotalPrice: (seats: Seat[][], selectedSeats: string[]) => number;
  getSelectedSeatsInfo: (seats: Seat[][], selectedSeats: string[]) => string[];
}

export const useSeatCalculations = (): UseSeatCalculationsReturn => {
  const calculateTotalPrice = useCallback((seats: Seat[][], selectedSeats: string[]): number => {
    return selectedSeats.reduce((total, seatId) => {
      const [rowStr, seatStr] = seatId.split('-');
      const row = parseInt(rowStr) - 1;
      const seat = parseInt(seatStr) - 1;

      if (seats[row] && seats[row][seat]) {
        return total + seats[row][seat].price;
      }
      return total;
    }, 0);
  }, []);

  const getSelectedSeatsInfo = useCallback((seats: Seat[][], selectedSeats: string[]): string[] => {
    return selectedSeats.map(seatId => {
      const [row, seat] = seatId.split('-');
      const seatObj = seats[parseInt(row) - 1]?.[parseInt(seat) - 1];
      const seatType = seatObj?.type === 'vip' ? 'VIP' : 'Стандарт';
      return `Ряд ${row}, Место ${seat} (${seatType})`;
    });
  }, []);

  return {
    calculateTotalPrice,
    getSelectedSeatsInfo
  };
};