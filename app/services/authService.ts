import AsyncStorage from "@react-native-async-storage/async-storage";
import apiClient from "../api/apiClient";
import { User } from "../model/user.model";

const authService = {

    register: async (username: string, email: string, password: string) => {
        try {
            const response = await apiClient.post('/auth/register', {
                username,
                email,
                password
            });

            await AsyncStorage.setItem("token", response.data.token);
            await AsyncStorage.setItem("userId", response.data.user.id.toString());
            return response.data.user;

        } catch (error) {
            throw error;
        }
    },

    login: async (email: string, password: string) => {
        try {
            const response = await apiClient.post<{token : string,user:User}>('/auth/login', {
                email,
                password
            });

            await AsyncStorage.setItem("token", response.data.token);
            await AsyncStorage.setItem("userId", response.data.user.id.toString());
            return response.data.user;
        } catch (error) {
            throw error;
        }
    },
    updatePassword: async (userId: string, newPassword: string) => {
        try {
            return await apiClient.put(`/auth/updatePassword`, {
                id : userId,
                newPassword
            });
        } catch (error) {
            throw error;
        }
    },

    logout: async () => {
        try {
            AsyncStorage.removeItem("token");
            AsyncStorage.removeItem("userId");
        } catch (error) {
            throw error;
        }
    }
    
};

export default authService;