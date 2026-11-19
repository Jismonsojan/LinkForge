import { useState } from "react";
import { AuthContext } from "./AuthProvider";

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(() => localStorage.getItem("token"));

    const [user, setUser]= useState(()=> {
        const storedUser = localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : null;
    });

    const login = (newToken, userData) => {
        localStorage.setItem("token", newToken);
        localStorage.setItem("user", JSON.stringify(userData));

        setToken(newToken);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
    };

    const isSignedIn = !!token;

    return (
        <AuthContext.Provider
            value={{ token, user, isSignedIn, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    )
}