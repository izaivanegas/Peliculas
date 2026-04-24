import React from 'react'
import MovieCard from './MovieCard'
import {useState, useEffect} from 'react'
import {get} from '../data/httpClient'

export default function ContextMovieCard(){
    const [movie, setMovie] = useState([]);
    useEffect(()=>{
        get("/discover/movie").then((data)=>setMovie(data.results));
    },[]);

    return(
        <div >
            <h1>ContextMovieCard</h1>
            {movie.map((pelicula)=>(
                console.log(pelicula.movie)
                <MovieCard key={pelicula.id} movie={pelicula.movie} />
                
            ))}
        </div>
    )
}
