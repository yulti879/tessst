import './MoviePoster.css';

interface MoviePosterProps {
    title: string;
    poster: string;
}

export const MoviePoster: React.FC<MoviePosterProps> = ({ title, poster }) => (
    <div className="movie__poster">
        <img
            className="movie__poster-image"
            alt={title}
            src={poster}
        />
    </div>
);