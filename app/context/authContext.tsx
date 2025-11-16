import { createContext, useEffect, useState } from "react";
import { User } from "../model/user.model";
import  authService  from "../services/authService";
import AsyncStorage from "@react-native-async-storage/async-storage";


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
            const user = await AsyncStorage.getItem('user');
            if(user) {
                setIsAuthenticated(true);
                setUser(JSON.parse(user));
            }
        };
        checkAuth();
    },[])
    const login = async (username: string, password: string) => {

        const user = await authService.login(username, password);
        console.log(user);
        

        setIsAuthenticated(true);
        setUser( user );
    };

    const register = async (username: string, password: string, email: string) => {

        const user = await authService.register(username, password, email);

        setIsAuthenticated(true);
        setUser( user );
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
        authService.logout();
    };  

    const setUserContext = (user: User) => {
        setUser(user);
    }

    return (
        <AuthContext.Provider value={{ isAuthenticated, user , login, register, logout, setUserContext }}>
            {children}
        </AuthContext.Provider>
    );

}

