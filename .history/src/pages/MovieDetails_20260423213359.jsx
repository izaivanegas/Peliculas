import React from "react";
import {get} from "../data/httpClient"
import {useState, useEffect} from "react"
import {useParams} from "react-router-dom"

export default function MovieDetails() {

    const[movieInfo, setMovieInfo] = useState(null)
    //** El useParams es un hook que nos permite acceder a los parámetros de la URL. En este caso, el parámetro es el id de la película. */
    const {movieId} = useParams();
    console.log(movieId)
    useEffect(()=>{
        get("/movie/"+movieId).then((data)=>{
            setMovieInfo(data)
        })
    },[movieId]);


    return (
        <div>
        <h1>Movie Details</h1>
        </div>
    );
    } 