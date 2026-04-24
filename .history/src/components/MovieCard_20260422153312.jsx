

export default function MovieCard({movie}){
    return(
        <div>
            <h3>Id pelicula: {movie.id}</h3>
            <h4>{movie.id}</h4>
              <h4>{movie.title}</h4>
              <p>{movie.overview}</p>
              <p>⭐ {movie.vote_average}</p>
        </div>
    )
}