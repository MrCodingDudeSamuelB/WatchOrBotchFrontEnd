import { useEffect, useState } from "react";
import { getMovies } from "../../services/apiService";
import type { Movie } from "../../services/apiService";

export default function Home() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getMovies()
            .then(setMovies)
            .catch(() => setError("Could not load movies"))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-md">
                <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900">Noteworthy technology acquisitions 2021</h5>
                <p className="mb-3 font-normal text-gray-700">Here are the biggest enterprise technology acquisitions of 2021 so far.</p>
                <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-blue-300">
                Read more
            </a>
        </div>


            <h1>Movies</h1>
            {movies.map((movie) => (
                <div key={movie.id}>
                    <h3>{movie.title}</h3>
                    <img className="imagePosterSize" src={movie.imageUrl} alt={movie.title} width={150} />
                    <h3><br></br></h3>
                     <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-blue-300">
                        Read more
                    </a>
                    {/* <p>{movie.genre?.title} | {movie.audienceRating?.title}</p> */}
                    {/* <p>{movie.runtime} min | {movie.releasedate}</p> */}
                    {/* <p>{movie.synopsis}</p> */}
                    <h3><br></br></h3>
                </div>
            ))}
        </div>
    );
}