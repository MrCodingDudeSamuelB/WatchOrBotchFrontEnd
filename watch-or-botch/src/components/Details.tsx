import { useParams, Link } from "react-router";
import { useState, useEffect } from "react";
import type { Movie } from "../types";

export default function Details() {
    const { id } = useParams();
    const [movie, setMovie] = useState<Movie | null>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        if (!id) return;

        setMovie(null);
        setError(false);

        fetch(`https://localhost:7174/api/movies/${id}`)
            .then((response) => {
                if (!response.ok) throw new Error(response.statusText);
                return response.json();
            })
            .then((data: Movie) => setMovie(data))
            .catch(() => setError(true));
    }, [id]);

    if (error || !movie) {
        return (
            <div className="mx-auto max-w-7xl p-8">
                <p>{error ? "Couldn't load that movie." : "Loading..."}</p>
            </div>
        );
    }

    const hours = Math.floor(movie.runtime / 60);
    const minutes = movie.runtime % 60;
    const releaseDate = new Date(movie.releaseDate).toLocaleDateString(undefined, { timeZone: "UTC" });
    const reviews = (movie.reviews ?? []).filter((review) => review.isPublished);

    return (
        <div className="mx-auto max-w-7xl p-8">
            <Link to="/" className="font-semibold text-red-800 hover:underline">← Back to movies</Link>

            <div className="mt-4 overflow-hidden rounded-2xl border-4 border-amber-400 shadow-2xl [background-image:repeating-linear-gradient(90deg,#7f1d1d_0px,#b91c1c_30px,#7f1d1d_60px)]">
                <div className="flex flex-col items-center gap-8 bg-black/30 p-8 text-white md:flex-row md:items-start">
                    <img src={movie.imageUrl} alt={movie.title} className="aspect-[2/3] w-64 shrink-0 rounded-lg border-4 border-amber-100 object-cover shadow-2xl" />

                    <div>
                        <h1 className="font-serif text-5xl font-bold drop-shadow-lg">{movie.title}</h1>

                        <div className="mt-4 flex flex-wrap gap-2 text-sm">
                            {[movie.genre?.title, movie.audienceRating?.title, `${hours}h ${minutes}m`, releaseDate].map((item, index) => (
                                <span key={index} className="rounded-full bg-amber-100 px-3 py-1 font-semibold text-red-900">{item}</span>
                            ))}
                        </div>

                        <p className="mt-6 text-2xl font-bold text-amber-300">
                            {movie.averageRating == null
                                ? "No ratings yet"
                                : `★ ${movie.averageRating.toFixed(1)} out of 5 (${movie.reviewCount} reviews)`}
                        </p>
                        <p className="mt-4 text-lg leading-relaxed">{movie.description}</p>
                    </div>
                </div>
            </div>

            <h2 className="mt-12 border-b-2 border-red-800/30 pb-2 font-serif text-3xl font-bold">Reviews</h2>

            {reviews.length === 0 && <p className="mt-6">No reviews yet.</p>}

            <div className="mt-6 grid gap-4 md:grid-cols-2">
                {reviews.map((review) => (
                    <div key={review.id} className="rounded-xl border-l-4 border-red-700 bg-white p-5 shadow-lg">
                        <div className="flex justify-between gap-4">
                            <p className="font-serif font-bold">{review.user?.name ?? "Anonymous"}</p>
                            <p className="font-semibold text-red-700">★ {review.rating}</p>
                        </div>
                        <p className="mt-2">{review.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}