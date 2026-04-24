import React from 'react'
import MovieCard from './MovieCard'
import {useState, useEffect} from 'react'
import {get} from '../data/httpClient'

export default function ContextMovieCard(){
    const [movie, setMovie] = useState([]);
    useEffect(()=>{
        get("/discover/movie").then((data)=>{
            
             console.log("Datos completos de API:", data);
            console.log("¿Existe results?", data?.results);
            console.log("Número de películas:", data?.results?.length);
            console.log("Primera película:", data?.results?.[0]);
            setMovie(data.results)


        });
    },[]);
    console.log("Estado movies actual:", movies);
    console.log("Longitud del arreglo:", movies.length);
    return(
         <div >
            <h1>ContextMovieCard</h1>
            {/* Recorrer el arreglo con map */}
            {movie.map((pelicula) => (
                <MovieCard key={pelicula.id} movie={pelicula} />
            ))}
            {/* Recorrer y mostrar información básica */}
            {movie.map((pelicula) => (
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
