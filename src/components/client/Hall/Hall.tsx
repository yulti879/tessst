import { useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { Seat } from '../../../types';
import type { BookingData } from '../../../types/client';
import { useSeatSelection } from '../../../hooks/useSeatSelection';
import { useSeatCalculations } from '../../../hooks/useSeatCalculations';
import './Hall.css';

interface HallProps {
  movieTitle: string;
  startTime: string;
  hallName: string;
}

export const Hall: React.FC<HallProps> = ({ movieTitle, startTime, hallName }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // ДОБАВЛЯЕМ СОСТОЯНИЕ ЗАГРУЗКИ
  const [isLoading, setIsLoading] = useState(false);

  // Используем кастомные хуки
  const {
    selectedSeats,
    handleSeatClick,
    getSelectedCount,
    isSeatSelected
  } = useSeatSelection(6);

  const {
    calculateTotalPrice,
    getSelectedSeatsInfo
  } = useSeatCalculations();

  // Получаем данные из location state если переданы
  const {
    movieTitle: stateMovieTitle,
    startTime: stateStartTime,
    hallName: stateHallName
  } = location.state || {};

  const finalMovieTitle = stateMovieTitle || movieTitle;
  const finalStartTime = stateStartTime || startTime;
  const finalHallName = stateHallName || hallName;

  // Типизированный массив мест с разными типами и ценами
  const seats: Seat[][] = useMemo(() => [
    // Ряд 1 - VIP места
    [
      { type: 'disabled', row: 1, number: 1, price: 0 },
      { type: 'disabled', row: 1, number: 2, price: 0 },
      { type: 'vip', row: 1, number: 3, price: 800 },
      { type: 'vip', row: 1, number: 4, price: 800 },
      { type: 'vip', row: 1, number: 5, price: 800 },
      { type: 'vip', row: 1, number: 6, price: 800 },
      { type: 'vip', row: 1, number: 7, price: 800 },
      { type: 'disabled', row: 1, number: 8, price: 0 },
      { type: 'disabled', row: 1, number: 9, price: 0 }
    ],    
    // Ряд 2 - VIP места
    [
      { type: 'disabled', row: 2, number: 1, price: 0 },
      { type: 'vip', row: 2, number: 2, price: 800 },
      { type: 'vip', row: 2, number: 3, price: 800 },
      { type: 'vip', row: 2, number: 4, price: 800 },
      { type: 'vip', row: 2, number: 5, price: 800 },
      { type: 'vip', row: 2, number: 6, price: 800 },
      { type: 'vip', row: 2, number: 7, price: 800 },
      { type: 'vip', row: 2, number: 8, price: 800 },
      { type: 'disabled', row: 2, number: 9, price: 0 }
    ],
    // Ряд 3 - Стандартные места
    [
      { type: 'standard', row: 3, number: 1, price: 500 },
      { type: 'standard', row: 3, number: 2, price: 500 },
      { type: 'standard', row: 3, number: 3, price: 500 },
      { type: 'standard', row: 3, number: 4, price: 500 },
      { type: 'standard', row: 3, number: 5, price: 500 },
      { type: 'standard', row: 3, number: 6, price: 500 },
      { type: 'standard', row: 3, number: 7, price: 500 },
      { type: 'standard', row: 3, number: 8, price: 500 },
      { type: 'standard', row: 3, number: 9, price: 500 }
    ],
    // Ряд 4 - Стандартные места с занятыми
    [
      { type: 'standard', row: 4, number: 1, price: 500 },
      { type: 'standard', row: 4, number: 2, price: 500 },
      { type: 'taken', row: 4, number: 3, price: 500 },
      { type: 'taken', row: 4, number: 4, price: 500 },
      { type: 'standard', row: 4, number: 5, price: 500 },
      { type: 'standard', row: 4, number: 6, price: 500 },
      { type: 'taken', row: 4, number: 7, price: 500 },
      { type: 'standard', row: 4, number: 8, price: 500 },
      { type: 'standard', row: 4, number: 9, price: 500 }
    ],
    // Ряд 5 - Стандартные места
    [
      { type: 'standard', row: 5, number: 1, price: 500 },
      { type: 'standard', row: 5, number: 2, price: 500 },
      { type: 'standard', row: 5, number: 3, price: 500 },
      { type: 'standard', row: 5, number: 4, price: 500 },
      { type: 'standard', row: 5, number: 5, price: 500 },
      { type: 'standard', row: 5, number: 6, price: 500 },
      { type: 'standard', row: 5, number: 7, price: 500 },
      { type: 'standard', row: 5, number: 8, price: 500 },
      { type: 'standard', row: 5, number: 9, price: 500 }
    ],
    // Ряд 6 - Бюджетные места
    [
      { type: 'standard', row: 6, number: 1, price: 400 },
      { type: 'standard', row: 6, number: 2, price: 400 },
      { type: 'standard', row: 6, number: 3, price: 400 },
      { type: 'standard', row: 6, number: 4, price: 400 },
      { type: 'standard', row: 6, number: 5, price: 400 },
      { type: 'standard', row: 6, number: 6, price: 400 },
      { type: 'standard', row: 6, number: 7, price: 400 },
      { type: 'standard', row: 6, number: 8, price: 400 },
      { type: 'standard', row: 6, number: 9, price: 400 }
    ]
  ], []);

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert('Пожалуйста, выберите хотя бы одно место');
      return;
    }

    // ВКЛЮЧАЕМ ИНДИКАТОР ЗАГРУЗКИ
    setIsLoading(true);

    try {
      // Имитируем задержку "бронирования" (в реальном приложении здесь будет API запрос)
      await new Promise(resolve => setTimeout(resolve, 1500));

      // СОЗДАЕМ BookingData объект
      const bookingData: BookingData = {
        id: `booking-${Date.now()}`,
        movieTitle: finalMovieTitle,
        startTime: finalStartTime,
        hallName: finalHallName,
        selectedSeats: getSelectedSeatsInfo(seats, selectedSeats),
        seats: selectedSeats,
        totalPrice: calculateTotalPrice(seats, selectedSeats),
        bookingTime: new Date().toLocaleString('ru-RU')
      };

      // Переход на страницу оплаты
      navigate('/payment', { state: bookingData });

    } catch (error) {
      // Обработка ошибок (если бы было реальное API)
      console.error('Ошибка бронирования:', error);
      alert('Произошла ошибка при бронировании. Попробуйте ещё раз.');
    } finally {
      // ВЫКЛЮЧАЕМ ИНДИКАТОР ЗАГРУЗКИ В ЛЮБОМ СЛУЧАЕ
      setIsLoading(false);
    }
  };

  const totalPrice = calculateTotalPrice(seats, selectedSeats);

  return (
    <main>
      <section className="buying">
        <div className="buying__info">
          <div className="buying__info-description">
            <h2 className="buying__info-title">{finalMovieTitle}</h2>
            <p className="buying__info-start">Начало сеанса: {finalStartTime}</p>
            <p className="buying__info-hall">{finalHallName}</p>

            {/* Информация о выбранных местах */}
            {selectedSeats.length > 0 && (
              <div className="buying__info-selected">
                <p className="buying__info-seats">
                  Выбрано мест: {getSelectedCount()}
                </p>
                <p className="buying__info-price">
                  Общая стоимость: {totalPrice} ₽
                </p>
              </div>
            )}
          </div>

          <div className="buying__info-hint">
            <p>Выберите места и нажмите "Забронировать"</p>
          </div>
        </div>

        <div className="buying-scheme">
          <div className="buying-scheme__wrapper">
            {/* Схема мест */}
            {seats.map((row, rowIndex) => (
              <div key={rowIndex} className="buying-scheme__row">
                <span className="buying-scheme__row-number">{rowIndex + 1}</span>
                {row.map((seat, seatIndex) => {
                  const isSelected = isSeatSelected(rowIndex, seatIndex);

                  return (
                    <span
                      key={seatIndex}
                      className={`
                        buying-scheme__chair 
                        buying-scheme__chair_${seat.type}
                        ${isSelected ? 'buying-scheme__chair_selected' : ''}
                      `}
                      onClick={() => handleSeatClick(rowIndex, seatIndex, seat.type)}
                      title={`Ряд ${rowIndex + 1}, Место ${seatIndex + 1} - ${seat.type === 'vip' ? 'VIP' : 'Стандарт'}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          {/* Легенда */}
          <div className="buying-scheme__legend">
            <div className="col">
              <div className="buying-scheme__legend-price">
                <span className="buying-scheme__chair buying-scheme__chair_standard"></span>
                <span className="buying-scheme__legend-status">Свободно</span>
                <span className="buying-scheme__legend-cost">500 ₽</span>
              </div>
              <div className="buying-scheme__legend-price">
                <span className="buying-scheme__chair buying-scheme__chair_vip"></span>
                <span className="buying-scheme__legend-status">VIP</span>
                <span className="buying-scheme__legend-cost">800 ₽</span>
              </div>
            </div>
            <div className="col">
              <div className="buying-scheme__legend-price">
                <span className="buying-scheme__chair buying-scheme__chair_taken"></span>
                <span className="buying-scheme__legend-status">Занято</span>
              </div>
              <div className="buying-scheme__legend-price">
                <span className="buying-scheme__chair buying-scheme__chair_selected"></span>
                <span className="buying-scheme__legend-status">Выбрано</span>
              </div>
            </div>
          </div>
        </div>

        <button
          className={`
            accept-button 
            ${selectedSeats.length === 0 ? 'accept-button--disabled' : ''}
            ${isLoading ? 'accept-button--loading' : ''}
          `}
          onClick={handleBooking}
          disabled={selectedSeats.length === 0 || isLoading}
        >
          {isLoading ? (            
            'Бронируем...'
          ) : (            
            `Забронировать (${getSelectedCount()})`
          )}
        </button>
      </section>
    </main>
  );
};