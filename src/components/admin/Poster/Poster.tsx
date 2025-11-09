import './Poster.css';

interface PosterProps {
  src?: string;
  alt: string;
  className?: string;
}

export const Poster: React.FC<PosterProps> = ({ 
  src, 
  alt, 
  className = ''
}) => {
  const defaultPoster = '/images/posters/defaultPoster.png';
  
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = defaultPoster;
  };

  return (
    <img 
      className={`conf-step__movie-poster ${className}`}
      src={src || defaultPoster}
      alt={alt}
      onError={handleImageError}
    />
  );
};