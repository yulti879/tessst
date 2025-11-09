import { useState, useEffect } from 'react';
import { CinemaHall, Movie, Screening } from '../../types';
import { AdminLayout } from '../../components/admin/AdminLayout/AdminLayout';
import { AdminHeader } from '../../components/admin/AdminHeader/AdminHeader';
import { HallManagement } from '../../components/admin/HallManagement/HallManagement';
import { HallConfiguration } from '../../components/admin/HallConfiguration/HallConfiguration';
import { PriceConfiguration } from '../../components/admin/PriceConfiguration/PriceConfiguration';
import { ScheduleManagement } from '../../components/admin/ScheduleManagement/ScheduleManagement';
import { SalesControl } from '../../components/admin/SalesControl/SalesControl';
import { useAccordeon } from '../../hooks/useAccordeon';
import './AdminPage.css';

export const AdminPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Состояние для данных
  const [halls, setHalls] = useState<CinemaHall[]>([
    { id: '1', name: 'Зал 1', rows: 10, seatsPerRow: 8 },
    { id: '2', name: 'Зал 2', rows: 12, seatsPerRow: 10 }
  ]);

  const [movies, setMovies] = useState<Movie[]>([
  {
    id: '1',
    title: 'Звёздные войны XXIII: Атака клонированных клонов',
    poster: '/images/posters/poster1.jpg',
    synopsis: 'Эпическое космическое приключение',
    duration: 130,
    origin: 'США'
  },
  {
    id: '2', 
    title: 'Миссия выполнима',
    poster: '/images/posters/poster2.jpg',
    synopsis: 'Захватывающий шпионский боевик',
    duration: 120,
    origin: 'США'
  },
]);

  const [screenings, setScreenings] = useState<Screening[]>([]);

  // Используем хук аккордеона
  const { openSections, toggleSection } = useAccordeon({
    hallManagement: true,
    hallConfiguration: false,
    priceConfiguration: false,
    scheduleManagement: false,
    salesControl: false
  });


  // Проверяем авторизацию при загрузке
  useEffect(() => {
    const auth = localStorage.getItem('adminAuth') === 'true';
    setIsAuthenticated(auth);
    setIsLoading(false);
  }, []);

  // Обработчики авторизации
  const handleLogin = (email: string, password: string): boolean => {
    // Временная заглушка - потом заменить на API call
    if (email === 'admin@vkino.ru' && password === 'admin') {
      localStorage.setItem('adminAuth', 'true');
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    setIsAuthenticated(false);
  };

  // Обработчики для HallManagement
  const handleHallCreated = (newHall: CinemaHall) => {
    console.log('Создан зал:', newHall);
    setHalls(prev => [...prev, newHall]);
  };

  const handleHallDeleted = (hallId: string) => {
    console.log('Удален зал:', hallId);
    setHalls(prev => prev.filter(hall => hall.id !== hallId));
    // Также удаляем связанные сеансы
    setScreenings(prev => prev.filter(screening => screening.hallId !== hallId));
  };

  // Обработчики для ScheduleManagement
  const handleMovieAdded = (newMovie: Movie) => {
    console.log('Добавлен фильм:', newMovie);
    setMovies(prev => [...prev, newMovie]);
  };

  const handleMovieDeleted = (movieId: string) => {
  console.log('Удален фильм:', movieId);
  setMovies(prev => prev.filter(movie => movie.id !== movieId));
  // Также удаляем связанные сеансы
  setScreenings(prev => prev.filter(screening => screening.movieId !== movieId));
};

  const handleScreeningAdded = (newScreening: Omit<Screening, 'id'>) => {
    console.log('Добавлен сеанс:', newScreening);
    const screeningWithId: Screening = {
      ...newScreening,
      id: Date.now().toString()
    };
    setScreenings(prev => [...prev, screeningWithId]);
  };

  const handleScreeningDeleted = (screeningId: string) => {
    console.log('Удален сеанс:', screeningId);
    setScreenings(prev => prev.filter(screening => screening.id !== screeningId));
  };

  // Обработчики для HallConfiguration
  const handleHallConfigurationSaved = (hallConfig: any) => {
    console.log('Конфигурация зала сохранена:', hallConfig);
  };

  // Обработчики для PriceConfiguration
  const handlePricesSaved = (prices: any) => {
    console.log('Цены сохранены:', prices);
  };

  // Обработчики для SalesControl
  const handleSalesToggle = (salesOpen: boolean) => {
    console.log('Продажи:', salesOpen ? 'открыты' : 'закрыты');
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="loading">Загрузка...</div>
      </AdminLayout>
    );
  }

  // Показываем форму логина если не авторизован
  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  // Основной интерфейс админки
  return (
    <AdminLayout>
      <AdminHeader onLogout={handleLogout} />

      <main className="conf-steps">
        <HallManagement
          isOpen={openSections.hallManagement}
          onToggle={() => toggleSection('hallManagement')}
          halls={halls}
          onHallCreated={handleHallCreated}
          onHallDeleted={handleHallDeleted}
        />

        <HallConfiguration
          isOpen={openSections.hallConfiguration}
          onToggle={() => toggleSection('hallConfiguration')}
          halls={halls}
          onConfigurationSaved={handleHallConfigurationSaved}
        />

        <PriceConfiguration
          isOpen={openSections.priceConfiguration}
          onToggle={() => toggleSection('priceConfiguration')}
          halls={halls}
          onPricesSaved={handlePricesSaved}
        />

        <ScheduleManagement
          isOpen={openSections.scheduleManagement}
          onToggle={() => toggleSection('scheduleManagement')}
          halls={halls}
          movies={movies}
          screenings={screenings}
          onMovieAdded={handleMovieAdded}
          onScreeningAdded={handleScreeningAdded}
          onScreeningDeleted={handleScreeningDeleted}
        />

        <SalesControl
          isOpen={openSections.salesControl}
          onToggle={() => toggleSection('salesControl')}
          onSalesToggle={handleSalesToggle}
        />
      </main>
    </AdminLayout>
  );
};

// Компонент формы логина
interface LoginFormProps {
  onLogin: (email: string, password: string) => boolean;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onLogin(email, password);
    if (!success) {
      setError('Неверный email или пароль');
    }
  };

  return (
    <div className="admin-login">
      <header className="page-header">
        <h1 className="page-header__title">Идём<span>в</span>кино</h1>
        <span className="page-header__subtitle">Администраторррская</span>
      </header>

      <main>
        <section className="login">
          <header className="login__header">
            <h2 className="login__title">Авторизация</h2>
          </header>
          <div className="login__wrapper">
            <form className="login__form" onSubmit={handleSubmit}>
              <label className="login__label" htmlFor="email">
                E-mail
                <input
                  className="login__input"
                  type="email"
                  placeholder="example@domain.xyz"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
              <label className="login__label" htmlFor="pwd">
                Пароль
                <input
                  className="login__input"
                  type="password"
                  placeholder=""
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </label>
              {error && <div className="login__error">{error}</div>}
              <div className="text-center">
                <button type="submit" className="login__button">
                  Авторизоваться
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
};