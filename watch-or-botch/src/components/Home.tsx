import { useState, useEffect } from "react";
import { Link } from "react-router";
import type { Movie } from "../types";

export default function Home() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetch("https://localhost:7174/api/movies")
            .then((response) => {
                if (!response.ok) throw new Error(response.statusText);
                return response.json();
            })
            .then((data: Movie[]) => setMovies(data))
            .catch(() => setError(true))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="mx-auto max-w-7xl p-8">
            <div className="overflow-hidden rounded-2xl border-4 border-amber-400 shadow-2xl [background-image:repeating-linear-gradient(90deg,#7f1d1d_0px,#b91c1c_30px,#7f1d1d_60px)]">
                <div className="px-6 py-16 text-center text-white [background-image:radial-gradient(ellipse_at_20%_0%,rgba(255,240,200,0.45),transparent_50%),radial-gradient(ellipse_at_80%_0%,rgba(255,240,200,0.45),transparent_50%)]">
                    <h1 className="font-serif text-6xl font-bold drop-shadow-lg">Watch or Botch</h1>
                    <p className="mt-4 text-xl text-amber-100">Is it worth Watching, or did they Botch it?</p>
                </div>
                <div className="h-4 bg-amber-900" />
            </div>

            <h2 className="mt-12 border-b-2 border-red-800/30 pb-2 font-serif text-3xl font-bold">Now Showing</h2>

            {loading && <p className="mt-6">Loading...</p>}
            {error && <p className="mt-6">Couldn't load movies.</p>}
            {!loading && !error && movies.length === 0 && <p className="mt-6">No movies yet.</p>}

            <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
                {movies.map((movie) => (
                    <Link
                        key={movie.id}
                        to={`/movies/${movie.id}`}
                        className="overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-black/5 transition hover:-translate-y-2 hover:shadow-2xl"
                    >
                        <img src={movie.imageUrl} alt={movie.title} className="aspect-[2/3] w-full object-cover" />
                        <div className="p-4">
                            <h3 className="font-serif text-lg font-bold">{movie.title}</h3>
                            <p className="text-sm text-gray-600">{movie.genre?.title}</p>
                            <p className="mt-2 text-sm font-semibold text-red-700">
                                {movie.averageRating == null ? "No ratings yet" : `★ ${movie.averageRating.toFixed(1)} out of 5`}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}