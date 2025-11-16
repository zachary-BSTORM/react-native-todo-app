import { Text, View } from "react-native";
import LoginForm from "./components/loginForm";
import useAuth from "./hooks/useAuth";
import ScanProduct from "./pages/scanProduct";

export default function Index() {
  const {isAuthenticated} = useAuth();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      
      <Text>Bienvenue sur Todo App</Text>
      <Text>Votre application de gestion de tâches</Text>

{ isAuthenticated ? (
  <ScanProduct />
)
:
(

  <View style={{marginTop: 20 , width: '80%',borderColor: 'gray', borderWidth: 1, padding: 10, borderRadius: 15}}>
            <LoginForm />
      </View>
      )}

    </View>
  );
}
