import React from "react";
import {get} from "../data/httpClient"
import {useState, useEffect} from "react"
import {useParams} from "react-router-dom"

export default function MovieDetails() {

    const[movieInfo, setMovieInfo] = useState(null)
    const {movieId} = useParams()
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