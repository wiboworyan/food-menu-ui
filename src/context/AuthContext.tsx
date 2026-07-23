import {createContext, useEffect, useState} from "react";
import { authService } from "../services/authService";
import { storage } from "../utils/storage";
import type {LoginRequest, User} from "../types/auth";

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    login: (request: LoginRequest) => Promise<void>;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType>(
    {} as AuthContextType
);

export function AuthProvider(
    {children}: {children: React.ReactNode;}) {
    const [user, setUser] = useState<User | null>(null);
    const isAuthenticated = !!user;
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    const initAuth = async () => {
        const token = storage.getToken();
        if (!token) {
            setLoading(false);
            return;
        }
        try {
            const response = await authService.me();
            setUser(response.data);
        } catch (error) {
            storage.removeToken();
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    void initAuth();
}, []);

    async function login(request: LoginRequest): Promise<void> {
        const response = await authService.login(request);
        storage.saveToken(response.data.token);

        const me = await authService.me();
        setUser(me.data);
    }

    function logout(): void {
        storage.removeToken();
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{
                user,
                isAuthenticated,
                loading,
                login,
                logout
            }}>
            {children}
        </AuthContext.Provider>
    );

}