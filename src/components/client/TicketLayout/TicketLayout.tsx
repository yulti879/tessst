import './TicketLayout.css';

interface TicketLayoutProps {
  type: 'payment' | 'ticket';
  movieTitle: string;
  seats: string;
  hall: string;
  startTime: string;
  cost?: number; // только для payment
  qrCode?: string; // только для ticket
  onGetTicket?: () => void; // только для payment
  isButtonDisabled?: boolean;
}

export const TicketLayout: React.FC<TicketLayoutProps> = ({
  type,
  movieTitle,
  seats,
  hall,
  startTime,
  cost,
  qrCode,
  onGetTicket,
  isButtonDisabled = false
}) => {
  return (
    <main>
      <section className="ticket">
        <header className="ticket__check">
          <h2 className="ticket__check-title">
            {type === 'payment' ? 'Вы выбрали билеты:' : 'Электронный билет'}
          </h2>
        </header>

        <div className="ticket__info-wrapper">
          <p className="ticket__info">
            На фильм: <span className="ticket__details ticket__title">{movieTitle}</span>
          </p>
          <p className="ticket__info">
            Места: <span className="ticket__details ticket__chairs">{seats}</span>
          </p>
          <p className="ticket__info">
            В зале: <span className="ticket__details ticket__hall">{hall}</span>
          </p>
          <p className="ticket__info">
            Начало сеанса: <span className="ticket__details ticket__start">{startTime}</span>
          </p>

          {type === 'payment' && cost !== undefined && (
            <p className="ticket__info">
              Стоимость: <span className="ticket__details ticket__cost">{cost}</span> рублей
            </p>
          )}

          {type === 'payment' ? (
            <>
              <button
                className="accept-button"
                onClick={onGetTicket}
                disabled={isButtonDisabled}
              >
                Получить код бронирования
              </button>
              <p className="ticket__hint">
                После оплаты билет будет доступен в этом окне, а также придёт вам на почту.
                Покажите QR-код нашему контролёру у входа в зал.
              </p>
            </>
          ) : (
            <>
              {qrCode && (
                <img
                  className="ticket__info-qr"
                  src={qrCode}
                  alt="QR код билета"
                />
              )}
              <p className="ticket__hint">
                Покажите QR-код нашему контролёру для подтверждения бронирования.
              </p>
            </>
          )}

          <p className="ticket__hint">Приятного просмотра!</p>
        </div>
      </section>
    </main>
  );
};