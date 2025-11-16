import { View, Text,TextInput,Button,StyleSheet } from 'react-native';
import useAuth from '../hooks/useAuth';
import { useState } from 'react';

function LoginForm() {
    const {login} = useAuth();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const submitForm = () => {
        login(username, password);
    }
    
  return (
    <View style={styles.card}>
        <Text style={styles.text}>Connectez-vous</Text>
        <TextInput style={styles.input} placeholder="Email" value={username} onChangeText={setUsername} />
        <TextInput style={styles.input} placeholder="Mot de passe" secureTextEntry={true} value={password} onChangeText={setPassword} />
        <Button title="Se connecter" onPress={submitForm} />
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