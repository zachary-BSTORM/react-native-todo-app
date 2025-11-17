import AsyncStorage from "@react-native-async-storage/async-storage";
import apiClient from "../api/apiClient";
import { Todo } from "../model/todo.model";

const todoService = {

    addTodo: async (title: string, description: string) => {
        try {
            
            const id = await AsyncStorage.getItem("userId");
            
            return await apiClient.post<Todo>(`/todos/`, {
                title,
                description,
                userId: Number(id)
            });
        } catch (error) {
         throw error;  
        }
    },

    getTodos: async () => {
        try {
        const id = await AsyncStorage.getItem("userId");

        const response = await apiClient.get<Todo[]>(`/todos/all/${id}`);
        return response;
        } catch (error) {
         throw error;  
        }
    },

    getTodoById: async (id: string) => {
        try {
        const response = await apiClient.get<Todo>(`/todos/details/${id}`);
        return response.data;
        } catch (error) {
         throw error;  
        }
    },

    updateTodo: async (id: string, title: string, description: string, completed: boolean) => {
        try {
        const response = await apiClient.put<Todo>(`/todos/update/${id}`, {
            title,
            description,
            completed
        });
        return response.data;
        } catch (error) {
         throw error;  
        }
    },

    deleteTodo: async (id: string) => {
        try {
        const response = await apiClient.delete(`/todos/delete/${id}`);
        return response.data;
        } catch (error) {
         throw error;  
        }
    }
};

export default todoService;
