import React from 'react'
import MovieCard from './MovieCard'
import {useState, useEffect} from 'react'
import {get} from '../data/httpClient'

import "./ContextMovieCard.css"

export default function ContextMovieCard(){
    const [movie, setMovie] = useState([]);
    useEffect(()=>{
        get("/discover/movie").then((data)=>{
            setMovie(data.results)


        });
    },[]);
    
    return(
        
         <div >  
        
                  
            <div className='container'>
                {movie.map((pelicula) => (
                            <MovieCard key={pelicula.id} movie={pelicula} />                
                        ))}
            </div>
        </div>
    )
}
