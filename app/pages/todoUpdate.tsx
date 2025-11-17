import { router } from "expo-router";
import { useLocalSearchParams } from "expo-router/build/hooks";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { Todo } from "../model/todo.model";
import todoService from "../services/todoService";

function TodoUpdate() {
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { id } = useLocalSearchParams<{ id: string }>();
    const [todo, setTodo] = useState<Todo | null>(null);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [completed, setCompleted] = useState(false);

    const submitUpdate = () => {
        if (id) {
            todoService.updateTodo(id, title, description, completed)
                .then((response) => {
                    router.push("/pages/todos");
                })
                .catch((error) => {
                    console.error("Error update todo:", error);
                });
        }
    };

    useEffect(() => {
        if (id) {
            todoService.getTodoById(id)
                .then((response) => {
                    if(response){
                        setTodo(response);
                        setTitle(response.title);
                        setDescription(response.description);
                        setCompleted(response.completed);
                    }
                }).catch((error) => {
                    setErrorMessage("Error fetch todo: " + error);
                });
        }
    }, [id]);

    return(
        <View style={styles.cardForm}>
            {errorMessage && <Text style={{ color: 'red' }}>{errorMessage}</Text>}
            {todo && (

                <View style={styles.cardFormInfo}>
                    <Text style={styles.cardFormText}>{todo?.title}</Text>
                    <View style={{ alignItems: "center" ,width:"100%"}}>
                        <TextInput style={styles.input} value={title} placeholder={todo?.title} onChangeText={setTitle} />
                        <TextInput style={styles.input} value={description} placeholder={todo?.description} onChangeText={setDescription} />
                        <Switch value={completed} onValueChange={setCompleted} />
                        <Pressable style={styles.buttonEdit} onPress={submitUpdate}>
                            <Text>Edit</Text>
                        </Pressable>
                    </View>
                </View>

            )}
        </View>
    )
}

const styles = StyleSheet.create({
cardForm:{
    padding: 10,
    width: "80%",
    marginHorizontal:"auto",
    backgroundColor: "#00000070",
    borderRadius: 15,
    marginBottom: 10,
},
cardFormInfo:{
    backgroundColor: "#ffffffff",
    alignItems: "center",
    padding: 10,
    borderRadius: 15,
    width: "100%",
},
cardFormText : {
    color: "#000000",
    fontSize: 16,
    fontWeight: "500",
},
input:{
    height: 40,
    width: "80%",
    margin:'auto',
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    textAlign: "center",
},
buttonEdit:{
    backgroundColor: "green",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
}
});

export default TodoUpdate;