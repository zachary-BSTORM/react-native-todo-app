import AsyncStorage from "@react-native-async-storage/async-storage";
import apiClient from "../api/apiClient";
import { Todo } from "../model/todo.model";

const todoService = {

    addTodo: async (title: string, description: string) => {
        const id = await AsyncStorage.getItem("userId");

        return await apiClient.post<Todo>(`/todos/`, {
            title,
            description,
            userId: Number(id)
        });
    },

    getTodos: async () => {
        const id = await AsyncStorage.getItem("userId");

        const response = await apiClient.get<Todo[]>(`/todos/all/${id}`);
        return response;
    },

    getTodoById: async (id: string) => {
        const response = await apiClient.get<Todo>(`/todos/details/${id}`);
        return response.data;
    },

    updateTodo: async (id: string, title: string, description: string, completed: boolean) => {
        const response = await apiClient.put<Todo>(`/todos/update/${id}`, {
            title,
            description,
            completed
        });
        return response.data;
    },

    deleteTodo: async (id: string) => {
        const response = await apiClient.delete(`/todos/delete/${id}`);
        return response.data;
    }
};

export default todoService;
