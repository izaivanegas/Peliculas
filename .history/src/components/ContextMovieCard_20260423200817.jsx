import React from 'react'
import MovieCard from './MovieCard'
import {useState, useEffect} from 'react'
import {get} from '../data/httpClient'

import "./ContextMovieCard.css"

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
    
    return(
        
         <div >  
        
            <h1>Catalogo de peliculas actuales</h1>             
            <div className='container'>
                {movie.map((pelicula) => (
                            <MovieCard movie={pelicula} />                
                        ))}
            </div>
            {/* Recorrer y mostrar información básica */}
        
        </div>
    )
}
