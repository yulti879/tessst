import { useState } from 'react';
import { CinemaHall, Movie, Screening } from '../../../types';
import { ConfigSection } from '../ConfigSection/ConfigSection';
import { ConfigButton } from '../ConfigButton/ConfigButton';
import { DeleteForm } from '../DeleteForm/DeleteForm';
import { FormField } from '../FormField/FormField';
import { Popup } from '../Popup/Popup';
import { Poster } from '../Poster/Poster';

import './ScheduleManagement.css';

interface ScheduleManagementProps {
  isOpen: boolean;
  onToggle: () => void;
  halls: CinemaHall[];
  movies: Movie[];
  screenings: Screening[];
  onMovieAdded: (movie: Movie) => void;
  onMovieDeleted?: (movieId: string) => void;
  onScreeningAdded: (screening: Omit<Screening, 'id'>) => void;
  onScreeningDeleted?: (screeningId: string) => void;
}

export const ScheduleManagement: React.FC<ScheduleManagementProps> = ({
  isOpen,
  onToggle,
  halls,
  movies,
  screenings,
  onMovieAdded,
  onMovieDeleted,
  onScreeningAdded,
  onScreeningDeleted
}) => {
  const [isAddMoviePopupOpen, setIsAddMoviePopupOpen] = useState(false);
  const [isAddScreeningPopupOpen, setIsAddScreeningPopupOpen] = useState(false);
  const [isDeleteMoviePopupOpen, setIsDeleteMoviePopupOpen] = useState(false);
  const [isDeleteScreeningPopupOpen, setIsDeleteScreeningPopupOpen] = useState(false);
  const [movieToDelete, setMovieToDelete] = useState<Movie | null>(null);
  const [screeningToDelete, setScreeningToDelete] = useState<Screening | null>(null);

  const [newMovie, setNewMovie] = useState({
    title: '',
    duration: '',
    description: '',
    country: ''
  });

  const [newScreening, setNewScreening] = useState({
    hallId: '',
    movieId: '',
    startTime: '00:00',
    date: new Date().toISOString().split('T')[0]
  });

  const getTimeInMinutes = (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const hasTimeConflict = (hallId: string, startTime: string, date: string, duration: number): boolean => {
    const newStartMinutes = getTimeInMinutes(startTime);
    const newEndMinutes = newStartMinutes + duration;

    return screenings
      .filter(screening => screening.hallId === hallId && screening.date === date)
      .some(screening => {
        const existingStart = getTimeInMinutes(screening.startTime);
        const existingEnd = existingStart + screening.duration;

        return (newStartMinutes < existingEnd && newEndMinutes > existingStart);
      });
  };

  const handleAddMovie = (e: React.FormEvent) => {
  e.preventDefault();
  if (newMovie.title.trim() && newMovie.duration.trim()) {
    const movieId = Date.now().toString();
    
    const movie: Movie = {
      id: movieId,
      title: newMovie.title,
      poster: `/images/posters/poster-${movieId}.jpg`,
      synopsis: newMovie.description,
      duration: parseInt(newMovie.duration) || 120,
      origin: newMovie.country
    };

    onMovieAdded(movie);
    setIsAddMoviePopupOpen(false);
    setNewMovie({ title: '', duration: '', description: '', country: '' });
  }
};

  const handleDeleteMovie = (movie: Movie) => {
    setMovieToDelete(movie);
    setIsDeleteMoviePopupOpen(true);
  };

  const confirmDeleteMovie = (e: React.FormEvent) => {
    e.preventDefault();
    if (movieToDelete && onMovieDeleted) {
      onMovieDeleted(movieToDelete.id);
      setIsDeleteMoviePopupOpen(false);
      setMovieToDelete(null);
    }
  };

  const cancelDeleteMovie = () => {
    setIsDeleteMoviePopupOpen(false);
    setMovieToDelete(null);
  };

  const handleAddScreening = (e: React.FormEvent) => {
    e.preventDefault();
    if (newScreening.hallId && newScreening.movieId && newScreening.startTime) {
      const movie = movies.find(m => m.id === newScreening.movieId);
      const hall = halls.find(h => h.id === newScreening.hallId);

      if (!movie || !hall) return;

      if (hasTimeConflict(newScreening.hallId, newScreening.startTime, newScreening.date, movie.duration)) {
        alert('Невозможно добавить сеанс: время пересекается с существующим сеансом');
        return;
      }

      const screening: Omit<Screening, 'id'> = {
        movieId: movie.id,
        hallId: hall.id,
        startTime: newScreening.startTime,
        date: newScreening.date,
        duration: movie.duration
      };

      onScreeningAdded(screening);
      setIsAddScreeningPopupOpen(false);
      setNewScreening({ hallId: '', movieId: '', startTime: '00:00', date: new Date().toISOString().split('T')[0] });
    }
  };

  const handleDeleteScreening = (screening: Screening, e: React.MouseEvent) => {
    e.stopPropagation();
    setScreeningToDelete(screening);
    setIsDeleteScreeningPopupOpen(true);
  };

  const confirmDeleteScreening = (e: React.FormEvent) => {
    e.preventDefault();
    if (screeningToDelete && onScreeningDeleted) {
      onScreeningDeleted(screeningToDelete.id);
      setIsDeleteScreeningPopupOpen(false);
      setScreeningToDelete(null);
    }
  };

  const cancelAddMovie = () => {
    setIsAddMoviePopupOpen(false);
    setNewMovie({ title: '', duration: '', description: '', country: '' });
  };

  const cancelAddScreening = () => {
    setIsAddScreeningPopupOpen(false);
    setNewScreening({ hallId: '', movieId: '', startTime: '00:00', date: new Date().toISOString().split('T')[0] });
  };

  const cancelDeleteScreening = () => {
    setIsDeleteScreeningPopupOpen(false);
    setScreeningToDelete(null);
  };

  const getTimePosition = (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number);
    return (hours * 60 + minutes) * 0.5;
  };

  const getMovieTitle = (movieId: string): string => {
    return movies.find(m => m.id === movieId)?.title || 'Неизвестный фильм';
  };

  const getHallName = (hallId: string): string => {
    return halls.find(h => h.id === hallId)?.name || 'Неизвестный зал';
  };

  return (
    <ConfigSection
      title="Сетка сеансов"
      isOpen={isOpen}
      onToggle={onToggle}
    >
      <p className="conf-step__paragraph">
        <ConfigButton
          variant="accent"
          onClick={() => setIsAddMoviePopupOpen(true)}
        >
          Добавить фильм
        </ConfigButton>
      </p>

      {/* Попап добавления фильма */}
      <Popup
        isOpen={isAddMoviePopupOpen}
        onClose={cancelAddMovie}
        title="Добавление фильма"
      >
        <form onSubmit={handleAddMovie}>
          <div className="popup__container">
            <div className="popup__poster"></div>
            <div className="popup__form">
              <FormField
                label="Название фильма"
                name="title"
                type="text"
                placeholder="Например, «Гражданин Кейн»"
                value={newMovie.title}
                onChange={(e) => setNewMovie(prev => ({ ...prev, title: e.target.value }))}
                required
              />
              <FormField
                label="Продолжительность фильма (мин.)"
                name="duration"
                type="number"
                value={newMovie.duration}
                onChange={(e) => setNewMovie(prev => ({ ...prev, duration: e.target.value }))}
                required
              />
              <FormField
                label="Описание фильма"
                name="description"
                type="textarea"
                value={newMovie.description}
                onChange={(e) => setNewMovie(prev => ({ ...prev, description: e.target.value }))}
                required
              />
              <FormField
                label="Страна"
                name="country"
                type="text"
                value={newMovie.country}
                onChange={(e) => setNewMovie(prev => ({ ...prev, country: e.target.value }))}
                required
              />
            </div>
          </div>
          <div className="conf-step__buttons text-center">
            <ConfigButton
              variant="accent"
              type="submit"
            >
              Добавить фильм
            </ConfigButton>
            <ConfigButton
              variant="accent"
              onClick={() => {/* логика загрузки постера */ }}
              type="button"
            >
              Загрузить постер
            </ConfigButton>
            <ConfigButton
              variant="regular"
              onClick={cancelAddMovie}
              type="button"
            >
              Отменить
            </ConfigButton>
          </div>
        </form>
      </Popup>

      {/* Попап удаления фильма */}
      <Popup
        isOpen={isDeleteMoviePopupOpen}
        onClose={cancelDeleteMovie}
        title="Удаление фильма"
      >
        <DeleteForm
          message="Вы действительно хотите удалить фильм"
          itemName={movieToDelete?.title || ''}
          onSubmit={confirmDeleteMovie}
          onCancel={cancelDeleteMovie}
          submitText="Удалить"
        />
      </Popup>

      {/* Попап добавления сеанса */}
      <Popup
        isOpen={isAddScreeningPopupOpen}
        onClose={cancelAddScreening}
        title="Добавление сеанса"
      >
        <form onSubmit={handleAddScreening}>
          <FormField
            label="Название зала"
            name="hallId"
            type="select"
            value={newScreening.hallId}
            onChange={(e) => setNewScreening(prev => ({ ...prev, hallId: e.target.value }))}
            options={[
              { value: '', label: 'Выберите зал' },
              ...halls.map(hall => ({ value: hall.id, label: hall.name }))
            ]}
            required
          />
          <FormField
            label="Название фильма"
            name="movieId"
            type="select"
            value={newScreening.movieId}
            onChange={(e) => setNewScreening(prev => ({ ...prev, movieId: e.target.value }))}
            options={[
              { value: '', label: 'Выберите фильм' },
              ...movies.map(movie => ({ value: movie.id, label: movie.title }))
            ]}
            required
          />
          <FormField
            label="Дата сеанса"
            name="date"
            type="text"
            value={newScreening.date}
            onChange={(e) => setNewScreening(prev => ({ ...prev, date: e.target.value }))}
            required
          />
          <FormField
            label="Время начала"
            name="startTime"
            type="time"
            value={newScreening.startTime}
            onChange={(e) => setNewScreening(prev => ({ ...prev, startTime: e.target.value }))}
            required
          />
          <div className="conf-step__buttons text-center">
            <ConfigButton
              variant="accent"
              type="submit"
            >
              Добавить
            </ConfigButton>
            <ConfigButton
              variant="regular"
              onClick={cancelAddScreening}
              type="button"
            >
              Отменить
            </ConfigButton>
          </div>
        </form>
      </Popup>

      {/* Попап удаления сеанса */}
      <Popup
        isOpen={isDeleteScreeningPopupOpen}
        onClose={cancelDeleteScreening}
        title="Снятие с сеанса"
      >
        <DeleteForm
          message="Вы действительно хотите снять с сеанса фильм"
          itemName={screeningToDelete ? getMovieTitle(screeningToDelete.movieId) : ''}
          onSubmit={confirmDeleteScreening}
          onCancel={cancelDeleteScreening}
          submitText="Удалить"
        />
      </Popup>

      {/* Список фильмов с кнопками удаления */}
      <div className="conf-step__movies">
        {movies.map(movie => (
          <div key={movie.id} className="conf-step__movie">
            <Poster
              src={movie.poster}
              alt={`Постер фильма ${movie.title}`}
            />

            <h3 className="conf-step__movie-title">{movie.title}</h3>
            <p className="conf-step__movie-duration">{movie.duration} минут</p>

            {/* Кнопка удаления фильма */}
            <ConfigButton
              variant="trash"
              onClick={() => handleDeleteMovie(movie)}
              title="Удалить фильм"
              className="conf-step__movie-delete"
            />
          </div>
        ))}

        <p className="conf-step__paragraph">
          <ConfigButton
            variant="accent"
            onClick={() => setIsAddScreeningPopupOpen(true)}
          >
            Добавить сеанс
          </ConfigButton>
        </p>
      </div>

      {/* Расписание сеансов */}
      <div className="conf-step__seances">
        {halls.map(hall => (
          <div key={hall.id} className="conf-step__seances-hall">
            <h3 className="conf-step__seances-title">{hall.name}</h3>
            <div className="conf-step__seances-timeline">
              {screenings
                .filter(screening => screening.hallId === hall.id)
                .map(screening => {
                  const movie = movies.find(m => m.id === screening.movieId);
                  return (
                    <div
                      key={screening.id}
                      className="conf-step__seances-movie"
                      style={{
                        width: `${screening.duration}px`,
                        backgroundColor: `hsl(${Math.random() * 360}, 70%, 80%)`,
                        left: `${getTimePosition(screening.startTime)}px`
                      }}
                    >
                      <p className="conf-step__seances-movie-title">
                        {movie?.title || 'Неизвестный фильм'}
                      </p>
                      <p className="conf-step__seances-movie-start">{screening.startTime}</p>
                      <button
                        className="trash-seance"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteScreening(screening, e);
                        }}
                        title="Удалить сеанс"
                      >
                        <ConfigButton variant="trash" />
                      </button>
                    </div>
                  );
                })
              }
            </div>
          </div>
        ))}
      </div>

      <div className="conf-step__buttons text-center">
        <ConfigButton variant="regular">Отмена</ConfigButton>
        <ConfigButton variant="accent">Сохранить</ConfigButton>
      </div>
    </ConfigSection>
  );
};