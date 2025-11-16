import { TextInput,Text, View,Button } from "react-native";
import { useState } from "react";
import todoService from "../services/todoService";
import { router } from "expo-router";


function TodoAdd() {
    const [todoTitle, setTodoTitle] = useState("");
    const [todoDescription, setTodoDescription] = useState("");

const addTodo = async () => {
    try {
        const response = await todoService.addTodo(todoTitle, todoDescription);
        if(response){
            router.push("/pages/todos");
        }

    } catch (error) {
        console.error("Erreur lors de l'ajout du todo :", error);
    }
};

    return(
        <View>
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