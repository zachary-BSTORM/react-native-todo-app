import { View, TextInput,Button } from "react-native";
import userService from "../services/userService";
import { useEffect, useState } from "react";
import { router } from "expo-router";
import { User } from "../model/user.model";


function UserUpdate() {
    const [user, setUser] = useState<User>()

    const [username, setUsername] = useState(user?.username || "");
    const [email, setEmail] = useState(user?.email || "");
    
    const submitUpdate = () => {
        if(user){
            userService.updateUser(String(user.id), username, email)
            .then((response) => {
                setUser(response);
                router.push("/pages/userDetails");
            })
            .catch((error) => {
                console.error("Error updating user:", error);
            });
        }
    };

    useEffect(() => {
        userService.getDetails()
            .then((user) => {
                setUser(user);
                setUsername(user.username);
                setEmail(user.email);
            });
    }, []);

    return (
        <View>
            <TextInput placeholder="Username" value={username} onChangeText={setUsername} />
            <TextInput placeholder="Email" value={email} onChangeText={setEmail} />
            <Button title="Update" onPress={() => {submitUpdate()}} />
        </View>
    );
}

export default UserUpdate;