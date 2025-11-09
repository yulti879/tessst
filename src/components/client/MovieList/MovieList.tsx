import { useCinema } from '../../../context/CinemaContext';
import { MovieCard } from '../MovieCard/MovieCard';

export const MovieList: React.FC = () => {
  const { movies } = useCinema();

  return (
    <main>
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </main>
  );
};