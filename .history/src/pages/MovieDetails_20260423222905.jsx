import React from "react";
import { get } from "../data/httpClient"
import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import getMovieImage from "../utils/getMovieImage"

export default function MovieDetails() {
    const { movieId } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);  // ← Agrega estado de loading
    
    useEffect(() => {
        setLoading(true);  // ← Inicia loading
        get("/movie/" + movieId)
            .then((data) => {
                console.log(data);
                setMovie(data);
            })
            .finally(() => {
                setLoading(false);  // ← Termina loading
            });
    }, [movieId]);

    // ✅ Maneja el estado de carga explícitamente
    if (loading) {
        return <div>Cargando detalles de la película...</div>;
    }

    // ✅ Si no hay película después de cargar, muestra error
    if (!movie) {
        return <div>No se encontró la película</div>;
    }

    const imageUrl = getMovieImage(movie.poster_path, 500);
    
    return (
        <div>
            <img src={imageUrl} alt={movie.title} />
            <h1>{movie.title}</h1>
        </div>
    );
}