
// installer Axios : npm install axios
// installer AsyncStorage : npm install @react-native-async-storage/async-storage
// installer jwt-decode : npm install jwt-decode
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { jwtDecode } from "jwt-decode";


const isTokenExpired = (token: string): boolean => {
    const payload : {exp : number} = jwtDecode(token);
    if(payload.exp)
    {
        const currentTime = Math.floor(Date.now() / 1000);
        return payload.exp < currentTime;
    }
    return true;
}

const clearToken = async () => {
    await AsyncStorage.removeItem("token");
}

const apiClient = axios.create({
    // baseURL: 'http://192.168.0.41:8080/api',  // Ip locale : ipConfig
    baseURL: 'http://10.0.2.2:8080/api',
    headers: {
        "Content-type": "application/json"
    }
});


    apiClient.interceptors.request.use( async (request) => {
        const token = await AsyncStorage.getItem("token");

        if(token){

            if(isTokenExpired(token)){
                clearToken();
            }
            else{
                request.headers.Authorization = `Bearer ${token}`;
            }

        }
        return request;
    });


    apiClient.interceptors.response.use(response => {
        return response;
    }, async (error) => {

        // if (error.response && error.response.status === 401)
        // {
        //     await clearToken();
        // }

        return Promise.reject(error);
    });


export default apiClient;