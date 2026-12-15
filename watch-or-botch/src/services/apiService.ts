const API_URL = "https://localhost:7174";

// GET request
export const getUsers = async () => {
    try {
        const response = await fetch(`${API_URL}/users`);

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        return await response.json();
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
};

// POST request
export const createUser = async (userData: {
    name: string;
    email: string;
}) => {
    try {
        const response = await fetch(`${API_URL}/users`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });

        if (!response.ok) {
            throw new Error("Failed to create user");
        }

        return await response.json();
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
};

export interface Genre {
    id: number;
    title: string;
}

export interface AudienceRating {
    id: number;
    title: string;
}

export interface Review {
    id: number;
}

export interface Movie {
    id: number;
    genreId: number;
    audienceRatingId: number;
    genre: Genre | null;
    audienceRating: AudienceRating | null;
    title: string;
    synopsis: string;
    runtime: number;
    releasedate: string;
    imageUrl: string;
    review: Review[] | null;
}

export
 const getMovies = async (): Promise<Movie[]> => {
    try {
        const response = await fetch(`${API_URL}/api/movies`);

        if (!response.ok) {
            throw new Error("Failed to fetch movies");
        }

        return await response.json();
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
};