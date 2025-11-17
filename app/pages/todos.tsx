import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import TodoComponent from "../components/todoComponent";
import useAuth from "../hooks/useAuth";
import { Todo } from "../model/todo.model";
import todoService from "../services/todoService";


function Todos() {
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [todos, setTodos] = useState<Todo[]>([]);
    const { user } = useAuth();

    useEffect(() => {
                if (!user) {
            router.push("/");
            return;
        }
        todoService.getTodos()
            .then((response) => {
                if(response){
                    setTodos(response.data);
                }
            })
            .catch((error) => {
                setErrorMessage("Error Todos: " + error);
            });
    }, [user]);


    return (
        <View>
            <Text>Todos Page</Text>
            {errorMessage && <Text style={{ color: 'red' }}>{errorMessage}</Text>}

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
