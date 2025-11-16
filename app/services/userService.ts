import AsyncStorage from "@react-native-async-storage/async-storage";
import apiClient from "../api/apiClient";

const userService = {

getDetails: async () => {
    const id = await AsyncStorage.getItem("userId");
    const response = await apiClient.get(`/auth/user/${id}`);
    return response.data.user;
},
updateUser: async (id: string, username: string, email: string) => {
    const response = await apiClient.put(`/auth/updateUser/${id}`, { username, email });
    return response.data.user;
},




    
};

export default userService;