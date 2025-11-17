import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, TextInput, View,Text } from "react-native";
import { User } from "../model/user.model";
import userService from "../services/userService";


function UserUpdate() {
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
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
                setErrorMessage("Error updating user: " + error);
            });
        }
    };

    useEffect(() => {
        userService.getDetails()
            .then((user) => {
                setUser(user);
                setUsername(user.username);
                setEmail(user.email);
            }).catch((error) => {
                setErrorMessage("Error fetching user details: " + error);
            });
    }, []);

    return (
        <View>
            {errorMessage && <Text style={{ color: 'red' }}>{errorMessage}</Text>}
            <TextInput placeholder="Username" value={username} onChangeText={setUsername} />
            <TextInput placeholder="Email" value={email} onChangeText={setEmail} />
            <Button title="Update" onPress={() => {submitUpdate()}} />
        </View>
    );
}

export default UserUpdate;