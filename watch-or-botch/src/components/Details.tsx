import { useParams } from "react-router";
import { useState, useEffect } from "react";
import type { Movie } from "../types";

export default function Details(){
    const { id } = useParams();

    const [movie, setMovie] = useState<Movie | null>(null);
    const apiUrl = `https://localhost:/api.movies/${id}`;
    
    useEffect(() => {
        if (!id) return;

        fetch(apiUrl)
            .then((responce) => responce.json())
            .then((data) => setMovie(data));
    }, [id]);

    if (!movie) {
        return (
            <div className="min-h-screen bg-brown-200">
                
            </div>
        );
    }
    
    const hour = Math.floor(movie.runtime / 60);
    const minutes = movie.runtime % 60;

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString();
    };


    return (
        <div className="min-h-screen bg-brown-200">
            
        </div>
    )
}