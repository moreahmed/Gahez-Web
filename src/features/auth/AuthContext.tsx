import { createContext, ReactNode, useContext, useState } from "react";

interface User {
  id: string;
  email: string;
}

export interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  login: (userData: User, token: string) => void;
  updateUser: (userData: Partial<User>) => void;
  updateToken: (token: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);

    const login = (userData: User, authToken: string) => {
        setUser(userData);
        setToken(authToken);
        setIsAuthenticated(true);
    }

    const updateUser = (userData: Partial<User>) => {
        setUser((prevUser) => {
            if (!prevUser) return prevUser;
            return { ...prevUser, ...userData } as User;
        });
    }

    const updateToken = (authToken: string) => {
        setToken(authToken);
    }

    const logout = () => {
        setUser(null);
        setToken(null);
        setIsAuthenticated(false);
    }

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                user,
                token,
                login,
                updateUser,
                updateToken,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}