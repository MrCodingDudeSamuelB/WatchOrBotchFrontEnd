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