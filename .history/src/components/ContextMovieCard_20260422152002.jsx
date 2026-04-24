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
            
            {/* Recorrer y mostrar información básica */}
            {movies.map((pelicula) => (
                <div key={pelicula.id}>
                    <h3>{pelicula.title}</h3>
                    <p>{pelicula.overview}</p>
                    <p>⭐ {pelicula.vote_average}</p>
                    <hr />
                </div>
            ))}
        </div>
    )
}
