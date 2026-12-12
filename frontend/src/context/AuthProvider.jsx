import { useEffect, useState } from "react";
import { AuthContext } from "./authContext.js";
import {
    getCurrentUser,
    loginUser,
    logoutUser,
    registerUser,
} from "../api/auth.js";

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // On first load, ask the backend who is logged in (using the cookie)
    useEffect(() => {
        getCurrentUser()
            .then((data) => setUser(data.user))
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    async function login(credentials) {
        const data = await loginUser(credentials);
        setUser(data.user);
    }

    async function register(details) {
        await registerUser(details);
    }

    async function logout() {
        await logoutUser();
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
