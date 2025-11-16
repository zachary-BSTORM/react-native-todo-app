import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "./components/navbar";
import { View } from "react-native";
import { AuthProvider } from "./context/authContext";

export default function RootLayout() {
  return (
    <SafeAreaView>
      <AuthProvider>
      
        <View style={{ height: '92%' }}>
          <Stack 
            screenOptions={{ 
              headerShown: false 
            }}
          />
        </View>

          <Navbar/>

      </AuthProvider>
    </SafeAreaView>
  );
}
