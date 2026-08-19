import React from "react";

const MovieCard = ({
  movie: {
    id,
    title,
    vote_average,
    poster_path,
    release_date,
    original_language,
    genre_ids,
  },
  genres,
}) => {
  const genreNames = (genre_ids || [])
    .map((genreId) => genres.find((genre) => genre.id === genreId)?.name)
    .filter(Boolean)
    .slice(0, 2);

  return (
    <a
      className="movie-card"
      href={`https://www.themoviedb.org/movie/${id}`}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open details for ${title}`}
    >
      <img
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500/${poster_path}`
            : "/no-movie.png"
        }
        alt={title}
      />

      <div className="mt-4">
        <h3>{title}</h3>

        {genreNames.length > 0 && (
          <div className="genres" aria-label="Movie categories">
            {genreNames.map((genre) => (
              <span key={genre}>{genre}</span>
            ))}
          </div>
        )}

        <div className="content">
          <div className="rating">
            <img src="star.svg" alt="Star Icon" />
            <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
          </div>

          <span>•</span>
          <p className="lang">{original_language}</p>

          <span>•</span>
          <p className="year">
            {release_date ? release_date.split("-")[0] : "N/A"}
          </p>
        </div>
      </div>
    </a>
  );
};
export default MovieCard;
