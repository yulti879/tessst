// src/pages/client/PaymentPage.tsx
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { BookingData, Ticket } from '../../types/client';
import { TicketLayout } from '../../components/client/TicketLayout/TicketLayout';
import { ClientLayout } from '../../components/client/ClientLayout';

export const PaymentPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false); // ← добавить состояние
  
  const bookingData = location.state as BookingData | null;

  const handleGetTicket = async () => {
    setIsLoading(true);
    try {
      // Имитация задержки "оплаты"
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const ticket: Ticket = {
        id: bookingData!.id,
        movieTitle: bookingData!.movieTitle,
        hallName: bookingData!.hallName,
        startTime: bookingData!.startTime,
        seats: bookingData!.selectedSeats,
        totalPrice: bookingData!.totalPrice,
        qrCode: `/images/qr-codes/${bookingData!.id}.png`,
        bookingTime: bookingData!.bookingTime
      };

      navigate('/ticket', { state: ticket });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ClientLayout>
      <TicketLayout
        type="payment"
        movieTitle={bookingData!.movieTitle}
        seats={bookingData!.selectedSeats.join(', ')}
        hall={bookingData!.hallName}
        startTime={bookingData!.startTime}
        cost={bookingData!.totalPrice}
        onGetTicket={handleGetTicket}
        isButtonDisabled={isLoading} // ← передаем состояние
      />
    </ClientLayout>
  );
};