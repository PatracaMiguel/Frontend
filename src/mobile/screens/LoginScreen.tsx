import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  TouchableWithoutFeedback,
  Keyboard, // ⬅️ Necesitas importar Keyboard
  StyleSheet,
  Image
} from "react-native";
import { useAuth } from "../../shared/auth/useAuth"; // Ajusta la ruta si es necesario


export function MobileLoginScreen() {
  const { login, isLoading } = useAuth(); // 💡 Credenciales de mock precargadas para testing
  const [email, setEmail] = useState("test@demo.com");
  const [password, setPassword] = useState("password");
  const [showPassword, setShowPassword] = useState(false);

  

  const handleLogin = async () => {
    // 1. Evita múltiples envíos
    if (isLoading) return; // 2. Validación simple (no enviamos campos vacíos)

    if (!email || !password) {
      Alert.alert("Error", "Por favor, ingresa correo y contraseña.");
      return;
    }

    try {
      // 3. Llama a la lógica de login compartida (con el mock)
      await login({ email, password }); // 4. Si es exitoso, el useAuth cambia el estado, y el MobileRouter //    redirige automáticamente a HomeScreen.
    } catch (error) {
      // 5. Muestra el mensaje de error del mock
      Alert.alert("Error de Inicio de Sesión", error.message);
    }
  };

  return (
    // ⬅️ Toca cualquier parte fuera de un input para esconder el teclado
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>

        <Image source={
          require("../images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />


        <Text style={styles.title}>Iniciar Sesión </Text>

        <Text style={styles.subTitle}> Ingresa tu correo </Text>
        <TextInput
          style={styles.correoContainer}
          placeholder="Correo Electrónico"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Text style={styles.subTitle}> Ingresa tu contraseña </Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword} // Oculta/Muestra contraseña
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.showPasswordButton}
          >
            <Text>{showPassword ? "Ocultar" : "Mostrar"}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[
            styles.loginButton,
            { backgroundColor: isLoading || !email || !password ?  "#979797" : "#B43C3F" }
          ]}
          onPress={handleLogin}
          disabled={isLoading || !email || !password}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Iniciar Sesión</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.hintText}>Usar: test@demo.com / password</Text>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 30,
    paddingTop: 60,
    backgroundColor: "#ffffffff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 40,
    alignSelf: "flex-start",
  },
  subTitle: {
    fontSize: 20,
    color: "#000000ff",
    marginBottom: 5 ,
    height: 30,
    alignSelf: "flex-start",
  },
  input: {
    height: 50,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: "#fff",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    width: "90%",
    borderColor: "#000000ff",
    borderWidth: 2,
    borderRadius: 20,
    marginBottom: 30,
    backgroundColor: "#fff",
    alignSelf: "center",
  },
  
  correoContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    width: "90%",
    borderColor: "#000000ff",
    borderWidth: 2,
    borderRadius: 20,
    marginBottom: 30,
    backgroundColor: "#fff",
    alignSelf: "center",
    marginTop: 40,
    },

  passwordInput: {
    flex: 1,
    paddingHorizontal: 15,
    height: "100%",
  },
  showPasswordButton: {
    paddingHorizontal: 15,
  },
  loginButton: {
    backgroundColor: "#979797",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    height: 50,
  },
  buttonText: {
    color: "#eceaeaff",
    fontSize: 18,
    fontWeight: "bold",
  },
  hintText: {
    marginTop: 20,
    fontSize: 12,
    color: "#777",
    textAlign: "center",
  },
  logo: {
    width: 300,
    height: 200,
    marginBottom: 20,
  },
});
