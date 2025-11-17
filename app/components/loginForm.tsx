import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import useAuth from '../hooks/useAuth';

function LoginForm() {
    const {login} = useAuth();


    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const submitForm = async () => {
        try {
            setErrorMessage(null);
            await login(username, password);
        } catch (error) {
            setErrorMessage("Erreur Login : " + (error instanceof Error ? error.message : "Une erreur est survenue"));
        }
    }
    
  return (
    <View style={styles.card}>
        <Text style={styles.text}>Connectez-vous</Text>
        <TextInput style={styles.input} placeholder="Email" value={username} onChangeText={setUsername} />
        <TextInput style={styles.input} placeholder="Mot de passe" secureTextEntry={true} value={password} onChangeText={setPassword} />
        <Button title="Se connecter" onPress={submitForm} />
        {errorMessage && <Text style={{ color: 'red' }}>{errorMessage}</Text>}
    </View>
  )
};

const styles = StyleSheet.create( {
card : {
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'center',
    fontSize: 18,
},
text:{
    textAlign: 'center',
    marginBottom: 10,
},
input: {
    height: 40,
    width: '80%',
    margin: 'auto',
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
    textAlign: 'center',
}
});

export default LoginForm;