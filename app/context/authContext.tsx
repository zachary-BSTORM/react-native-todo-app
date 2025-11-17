import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useEffect, useState } from "react";
import { User } from "../model/user.model";
import authService from "../services/authService";


interface AuthContextType {
    isAuthenticated: boolean;
    user: User | null;
    setUserContext: (user: User) => void;
    login: (username: string, password: string) => void;
    register : (username: string, password: string, email: string) => void;
    logout: () => void;
}


export const AuthContext = createContext<AuthContextType | undefined>(undefined);


export const AuthProvider = ({ children }: { children: React.ReactNode }) => {

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState<User | null>(null);

    useEffect(()=> {
        const checkAuth = async () => {
            try {
            const user = await AsyncStorage.getItem('user');
            if(user) {
                setIsAuthenticated(true);
                setUser(JSON.parse(user));
            }
            } catch (error) {
                throw error;
            }
        };
        checkAuth();
    },[])
    const login = async (username: string, password: string) => {
        try {
        const user = await authService.login(username, password);

        setIsAuthenticated(true);
        setUser( user );
        } catch (error) {
            throw error;
        }
    };

    const register = async (username: string, password: string, email: string) => {
        try {
        const user = await authService.register(username, password, email);

        setIsAuthenticated(true);
        setUser( user );
        } catch (error) {
            throw error;
        }
    };

    const logout = () => {
        try {
        setIsAuthenticated(false);
        setUser(null);
        authService.logout();
        } catch (error) {
            throw error;
        }
    };  

    const setUserContext = (user: User) => {
        try {
            setUser(user);
        } catch (error) {
            console.error("Error setUserContext AuthContext :", error);
        }
    }

    return (
        <AuthContext.Provider value={{ isAuthenticated, user , login, register, logout, setUserContext }}>
            {children}
        </AuthContext.Provider>
    );

}

