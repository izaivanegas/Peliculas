

export default function MovieCard({movie}){

    const imageUrl = "https://image.tmdb.org/t/p/w300"+ movie.poster_path

    return(
        <div>
            <h3>Id pelicula: {movie.id}</h3>            
              <h4>{movie.title}</h4>
              <p>{movie.overview}</p>
              <p>⭐ {movie.vote_average}</p>
              <p>⭐ {movie.poster_path}</p>
              <img src={imageUrl} />
              
        </div>
    )
}