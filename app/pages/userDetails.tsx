import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import useAuth from "../hooks/useAuth";
import { User } from "../model/user.model";
import userService from "../services/userService";

function UserDetails(){
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [userDetails, setUserDetails] = useState<User|undefined>(undefined);
    const { user } = useAuth();
    
    useEffect(() => {
        if (!user) {
            router.push("/");
            return;
        }

        userService.getDetails()
        .then((user) => {
            setUserDetails(user);
        })
        .catch ((error) =>{
        setErrorMessage("Error User Details :" + error);
        });

    }, [user]);


    return(
        <View style={styles.container}>
            {errorMessage && <Text style={{ color: 'red' }}>{errorMessage}</Text>}
            <View style={styles.content}>

                <Text style={styles.text}>Username: {userDetails?.username}</Text>
                <Text style={styles.text}>Email: {userDetails?.email}</Text>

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