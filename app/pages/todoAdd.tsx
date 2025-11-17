import { router } from "expo-router";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import todoService from "../services/todoService";


function TodoAdd() {
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [todoTitle, setTodoTitle] = useState("");
    const [todoDescription, setTodoDescription] = useState("");

const addTodo = async () => {
    try {
        const response = await todoService.addTodo(todoTitle, todoDescription);
        if(response){
            router.push("/pages/todos");
        }

    } catch (error) {
        setErrorMessage("Erreur Todo Add : " + error);
    }
};

    return(
        <View>
            {errorMessage && <Text style={{ color: 'red' }}>{errorMessage}</Text>}
            <View>
                <Text>Titre</Text>
                <TextInput placeholder="..." value={todoTitle} onChangeText={setTodoTitle} />
            </View>
            <View>
                <Text>Description</Text>
                <TextInput placeholder="..." value={todoDescription} onChangeText={setTodoDescription} />
            </View>
            <View>
                <Button title="Ajouter" onPress={addTodo} />
            </View>
        </View>
    )
}

export default TodoAdd;
//  title: string;
//     completed: boolean;
//     description : string;
//     userId : number;