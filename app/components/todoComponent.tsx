import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Todo } from "../model/todo.model";
import todoService from "../services/todoService";

function TodoComponent({todo} : {todo: Todo}) {

    const deleteTodo = () => {
        todoService.deleteTodo(String(todo.id))
            .then(() => {
                console.log("Todo deleted:", todo.id);
                router.push("/pages/todos");
            })
            .catch((error) => {
                console.error("Error deleting todo:", error);
            });
    }

    return (
        <View style={styles.card}>
            <View style={todo.completed ? {...styles.cardInfo, backgroundColor: "#757775ff"} : styles.cardInfo}>

                <Text style={styles.cardText}>{todo.title}</Text>
                <Text style={styles.cardText}>{todo.description}</Text>

                <View style={styles.viewButton}>
                    <Pressable style={styles.buttonEdit} onPress={() => router.push(`../pages/todoUpdate?id=${todo.id}`)}>
                        <Text style={styles.cardText}>Edit</Text>
                    </Pressable>

                    <Pressable style={styles.buttonDelete} onPress={deleteTodo}>
                        <Text style={styles.cardText}>Delete</Text>
                    </Pressable>
                </View>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 10,
        width: "80%",
        marginHorizontal:"auto",
        backgroundColor: "#00000070",
        borderRadius: 15,
        marginBottom: 10,
    },
    cardInfo:{
        backgroundColor: "#ffffffff",
        alignItems: "center",
        padding: 10,
        borderRadius: 15,
    },
    cardText : {
        color: "#000000",
        fontSize: 16,
        fontWeight: "500",
    },
    viewButton:{
        flexDirection: "row",
        justifyContent: "space-between",
        width: "60%",
        marginTop: 10,
    },
    buttonEdit:{
        backgroundColor: "#0188067f",
        padding: 10,
        borderRadius: 10,
    },
    buttonDelete:{
        backgroundColor: "#990b01aa",
        padding: 10,
        borderRadius: 10,
    }
});

export default TodoComponent;