import { FlatList, Button, Text, View,StyleSheet } from "react-native";
import todoService from "../services/todoService";
import { useEffect, useState } from "react";
import { Todo } from "../model/todo.model";
import useAuth from "../hooks/useAuth";
import { router } from "expo-router";
import TodoComponent from "../components/todoComponent";


function Todos() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const { user } = useAuth();

    useEffect(() => {
        todoService.getTodos()
            .then((response) => {
                setTodos(response.data);
            })
            .catch((error) => {
                console.error("Error fetching todos:", error);
            });
    }, []);

        if (!user) {
            router.push("/");
            return null;
        }

    return (
        <View>
            <Text>Todos Page</Text>

            <View style={styles.containerAdd}>
                <Button title="Ajouter un todo" onPress={() => router.push("/pages/todoAdd")} />
            </View>

            <FlatList
                data={todos}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <TodoComponent todo={item} />}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    containerAdd:{
        padding: 16,
    }
});

export default Todos;
