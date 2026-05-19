
import {View, StyleSheet, Text,  Button, Alert } from "react-native";
import { BackgroundColor } from "@/constants/theme";
import * as WebBrowser from 'expo-web-browser';



export default function LogIn(){
    const handleLogin = async () => {
        console.log("Kliknięto przycisk!");
    try {
        const response = await fetch('http://192.168.0.129:8000/auth/login/');
        const data = await response.json();
        if (data.url){
            console.log("Adres ze Spotify to:", data.url);
            const result = await WebBrowser.openAuthSessionAsync(data.url,'spotiftracker://');

            if (result.type === 'success' && result.url) {
                const urlObj = new URL(result.url);
                const code = urlObj.searchParams.get('code');

            if (code) {
                const callbackResponse = await fetch('http://192.168.0.129:8000/auth/callback/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ code: code })
                })
                const callbackData = await callbackResponse.json();
                console.log("Odpowiedź z Django:", callbackData);

                Alert.alert( "Zalogowano pomyślnie!");
            } else {
                Alert.alert("Błąd", "Nie znaleziono kodu autoryzacji w linku zwrotnym.");
            }
}
        } else{
            Alert.alert("Błąd", "Backend nie zwrócił adresu URL logowania.");
        }
    }catch(error){
        console.log("BŁĄD SIECI:", error);
        Alert.alert("Błąd");
    }
    
    };
    return (
        <View style={styles.container}>
            <Text>Ekran Logowania</Text>
            <Button title = "Zaloguj się" onPress={handleLogin}></Button>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: BackgroundColor
  },
});