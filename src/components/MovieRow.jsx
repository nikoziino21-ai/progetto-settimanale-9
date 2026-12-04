import { useEffect, useState } from 'react';

function MovieRow({ title, query, onSelectFilm }) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);

    fetch(`https://www.omdbapi.com/?apikey=221c173f&s=${encodeURIComponent(query)}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Fetch failed');
        }
        return res.json();
      })
      .then((data) => {
        if (data.Response === 'True' && data.Search) {
          setMovies(data.Search.slice(0, 6));
        } else {
          setMovies([]);
          setHasError(true);
        }
        setIsLoading(false);
      })
      .catch(() => {
        setHasError(true);
        setIsLoading(false);
      });
  }, [query]);

  return (
    <section className="mb-4 px-4">
      <h4 className="mb-3 fw-semibold">{title}</h4>

      {isLoading && (
        <div className="d-flex align-items-center gap-2 py-4 text-secondary">
          <div className="spinner-border spinner-border-sm text-danger" role="status" />
          <span>Loading...</span>
        </div>
      )}

      {!isLoading && hasError && (
        <div className="alert alert-danger py-2 small">
          Error loading movies.
        </div>
      )}

      {!isLoading && !hasError && (
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-6 g-3">
          {movies.map((movie) => (
            <div className="col" key={movie.imdbID}>
              <div className="movie-card" onClick={() => onSelectFilm(movie)}>
                <img
                  src={
                    movie.Poster !== 'N/A'
                      ? movie.Poster
                      : 'https://via.placeholder.com/300x445/222222/ffffff?text=No+Image'
                  }
                  alt={movie.Title}
                  className="movie-poster"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default MovieRow;
