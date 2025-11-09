import { useState, useEffect } from 'react';
import { useCinema } from '../../../context/CinemaContext';
import type { Day } from '../../../types/client';
import './Navigation.css';

export const Navigation: React.FC = () => {
  const [days, setDays] = useState<Day[]>([]);
  const { selectedDate, setSelectedDate } = useCinema();

  // Функция для получения понедельника текущей недели
  const getMondayOfWeek = (date: Date): Date => {
    const monday = new Date(date);
    const dayOfWeek = monday.getDay();
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // Если воскресенье, то -6 дней
    monday.setDate(monday.getDate() + diffToMonday);
    monday.setHours(0, 0, 0, 0);
    return monday;
  };

  // Функция для проверки - можно ли показывать кнопку "назад"
  const canShowPrevButton = (monday: Date): boolean => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const currentWeekMonday = getMondayOfWeek(today);

    // Можно показывать "назад" если текущая неделя > текущей недели сегодня
    return monday > currentWeekMonday;
  };

  const getWeekDays = (date: Date): Day[] => {
    const daysArray: Day[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Получаем понедельник выбранной недели
    const monday = getMondayOfWeek(date);

    // Добавляем кнопку "назад" только если можно
    if (canShowPrevButton(monday)) {
      daysArray.push({
        date: new Date(monday),
        day: '',
        number: '',
        today: false,
        chosen: false,
        weekend: false,
        prev: true
      });
    }

    // 7 дней начиная с понедельника
    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(monday);
      currentDate.setDate(monday.getDate() + i);

      const dayOfWeek = currentDate.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      const isToday = currentDate.toDateString() === today.toDateString();
      const isChosen = currentDate.toDateString() === selectedDate.toDateString();

      const dayNames = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
      const dayName = dayNames[dayOfWeek];

      daysArray.push({
        date: currentDate,
        day: dayName,
        number: currentDate.getDate().toString(),
        today: isToday,
        chosen: isChosen,
        weekend: isWeekend,
      });
    }

    // Всегда показываем кнопку "вперёд"
    daysArray.push({
      date: new Date(),
      day: '',
      number: '',
      today: false,
      chosen: false,
      weekend: false,
      next: true
    });

    return daysArray;
  };

  const handleDayClick = (day: Day) => {
    if (day.next) {
      // Следующая неделя (понедельник следующей недели)
      const nextMonday = getMondayOfWeek(selectedDate);
      nextMonday.setDate(nextMonday.getDate() + 7);
      setSelectedDate(nextMonday);
    } else if (day.prev) {
      // Предыдущая неделя (понедельник предыдущей недели)
      const prevMonday = getMondayOfWeek(selectedDate);
      prevMonday.setDate(prevMonday.getDate() - 7);
      setSelectedDate(prevMonday);
    } else {
      // Выбор конкретного дня
      setSelectedDate(day.date);
    }
  };

  const getDayAriaLabel = (day: Day): string => {
    if (day.prev) return "Предыдущая неделя";
    if (day.next) return "Следующая неделя";

    const date = new Date(day.date);
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    };
    const fullDate = date.toLocaleDateString('ru-RU', options);

    let label = fullDate;
    if (day.today) label += ' (сегодня)';
    if (day.chosen) label += ' (выбрано)';
    if (day.weekend) label += ' (выходной)';

    return label;
  };

  useEffect(() => {
    const weekDays = getWeekDays(selectedDate);
    setDays(weekDays);
  }, [selectedDate]);

  return (
    <nav className="page-nav">
      {days.map((day, index) => (
        <button
          key={index}
          className={`
            page-nav__day 
            ${day.today ? 'page-nav__day_today' : ''}
            ${day.chosen ? 'page-nav__day_chosen' : ''}
            ${day.weekend ? 'page-nav__day_weekend' : ''}
            ${day.next ? 'page-nav__day_next' : ''}
            ${day.prev ? 'page-nav__day_prev' : ''}
          `}
          onClick={() => handleDayClick(day)}
          type="button"
          aria-label={getDayAriaLabel(day)}
          aria-current={day.chosen ? 'date' : undefined}
        >
          <span className="page-nav__day-week">{day.day}</span>
          <span className="page-nav__day-number">{day.number}</span>
        </button>
      ))}
    </nav>
  );
};