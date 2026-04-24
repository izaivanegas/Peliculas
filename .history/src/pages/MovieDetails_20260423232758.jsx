import React from "react";
import { get } from "../data/httpClient"
import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import getMovieImage from "../utils/getMovieImage"
import "./MovieDetails.css"

export default function MovieDetails() {
    const { movieId } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    const[genres, setGenres] = useState([]);
    
    console.log("1. Componente renderizando", { movieId, loading, movie }); // ← LOG 1
    
    useEffect(() => {
        console.log("2. useEffect ejecutándose, movieId:", movieId); // ← LOG 2
        setLoading(true);
        
        get("/movie/" + movieId)
            .then((data) => {
                console.log("3. Datos recibidos:", data); // ← LOG 3
                setMovie(data);
                setGenres(data.genres[0]);

               
            })
            .catch((error) => {
                console.error("4. Error:", error); // ← LOG 4
            })
            .finally(() => {
                setLoading(false);
                console.log("5. Loading terminado"); // ← LOG 5
            });
    }, [movieId]);

    console.log("6. Antes del return conditional", { loading, movie }); // ← LOG 6

    if (loading) {
        console.log("7. Mostrando loading"); // ← LOG 7
        return <div>Cargando detalles de la película...</div>;
    }

    if (!movie) {
        console.log("8. No hay película, movie es:", movie); // ← LOG 8
        return <div>No se encontró la película con ID: {movieId}</div>;
    }

    console.log("9. Renderizando película:", movie.title); // ← LOG 9
    const imageUrl = getMovieImage(movie.poster_path, 500);
    console.log("10. Image URL:", imageUrl); // ← LOG 10
    
    return (
        <div className="detailsContainer" >
            
            <img src={imageUrl} alt={movie.title} className="col movieImage"/>
            <div className="movieDetails col">
                 <p className="titulo"><strong>Título:</strong> {movie.title} - {movie.release_date}</p>
            <p className="genero"><strong>Genero:</strong> {genres?.name}</p>
            <p className="descripcion"><strong>Descripción:</strong> {movie.overview}</p>
                </div>
           

           
        </div>
    );
}