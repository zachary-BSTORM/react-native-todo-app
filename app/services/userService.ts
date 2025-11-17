import AsyncStorage from "@react-native-async-storage/async-storage";
import apiClient from "../api/apiClient";

const userService = {

getDetails: async () => {
    try {
    const id = await AsyncStorage.getItem("userId");
    const response = await apiClient.get(`/auth/user/${id}`);
    return response.data.user;
    } catch (error) {
        throw error;   
    }
},
updateUser: async (id: string, username: string, email: string) => {
    try {
    const response = await apiClient.put(`/auth/updateUser/${id}`, { username, email });
    return response.data.user;
    } catch (error) {
     throw error;  
    }
},
    
};

export default userService;