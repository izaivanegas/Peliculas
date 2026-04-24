
import "./MovieCard.jsx"

export default function MovieCard({movie}){

    const imageUrl = "https://image.tmdb.org/t/p/w300"+ movie.poster_path

    return(
        <li>
          <img  width={230} src={imageUrl} alt={movie.title} />
        </li>
    )
}