import {Link} from 'react-router-dom'
import "./MovieCard.css"
import style from "../components/MovieCard.module.css"
export default function MovieCard({movie}){

    const imageUrl = "https://image.tmdb.org/t/p/w300"+ movie.poster_path

    return(
        <li className="movieCard">
        <Link to={"/movie/"+movie.id}>
            <img  width={230} src={imageUrl} alt={movie.title} className="movieImage"/>
        </Link>
          <div className="movieTitle">{movie.title}</div>
        </li>
    )
}