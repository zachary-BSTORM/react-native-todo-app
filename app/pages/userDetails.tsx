import { Text,View,StyleSheet, Button } from "react-native";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { User } from "../model/user.model";
import userService from "../services/userService";

function UserDetails(){
    const [user,setUser] = useState<User|undefined>(undefined)
    
    useEffect(() => {
        userService.getDetails()
            .then((user) => {
                
                if(!user){
                    router.push("/");
                }
                setUser(user);
            });
    }, []);

    if (!user) return null;

    return(
        <View style={styles.container}>
            <View style={styles.content}>

                <Text style={styles.text}>Username: {user.username}</Text>
                <Text style={styles.text}>Email: {user.email}</Text>

                <Button title="Update User" onPress={() => router.push("/pages/userUpdate")} />
            
            </View>
        </View>    
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content:{
        fontSize: 20,
        marginBottom: 10,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#333',
    },
    text:{
        fontSize: 16,
        marginBottom: 5,
        textAlign: 'center',
        color: '#666',
    }
});

export default UserDetails;