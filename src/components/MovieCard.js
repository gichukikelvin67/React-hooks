

function MovieCard({ movie }) {
  return (
   <div className="movie-card">
    <img
    src={movie.postURL}
    alt={movie.title}
    className="movie-image"
   />
   <h2>{movie.title}</h2>
   <p>{movie.description}</p>
   <h3>{movie.rating}</h3>
   </div>
   );
   }

export default MovieCard;