import React from "react";
import {get} from "../data/httpClient"
import {useState, useEffect} from "react"
import {useParams} from "react-router-dom"
import getMovieImage from "../utils/getMovieImage"

export default function MovieDetails() {
  
    //** El useParams es un hook que nos permite acceder a los parámetros de la URL. En este caso, el parámetro es el id de la película. */
    const {movieId} = useParams();

      const[movie, setMovie] = useState(null)

      const imageUrl = "https://image.tmdb.org/t/p/w500"+ movie?.poster_path|

    useEffect(()=>{
        get("/movie/"+movieId).then((data)=>{
            setMovie(data)
        })
    },[movieId]);


    return (
        <div>
            <img 
        </div>
    );
    } 