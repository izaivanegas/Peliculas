import React from "react";
import {get} from "../data/httpClient"
import {useState, useEffect} from "react"
import {useParams} from "react-router-dom"
import getMovieImage from "../utils/getMovieImage"

export default function MovieDetails() {
  
    //** El useParams es un hook que nos permite acceder a los parámetros de la URL. En este caso, el parámetro es el id de la película. */
    const {movieId} = useParams();

      const[movie, setMovie] = useState(null)

   
    useEffect(()=>{
        get("/movie/"+movieId).then((data)=>{
            console.log(data)
            setMovie(data)
        })
    },[movieId]);


  // ✅ Si movie es null, NO intentes renderizar
    if (!movie) {
        return <div>Cargando...</div>  // ← Muestra loading mientras carga
    }
      // ✅ Aquí movie SÍ existe, podemos usarlo sin miedo
    const imageUrl = getMovieImage(movie.poster_path, 500);
    console.log(imageUrl)

    return (
        <div>
            <img src={imageUrl} alt={movie.title} />
        </div>
    );
    } 