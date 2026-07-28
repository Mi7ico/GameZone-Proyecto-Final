import React, { useEffect, useState } from "react";

import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  NavigationContainer,
} from "@react-navigation/native";

import {
  createNativeStackNavigator,
} from "@react-navigation/native-stack";

import {
  onAuthStateChanged,
  User,
} from "firebase/auth";

import { auth } from "./firebase/firebaseConfig";

import LoginScreen from "./screens/LoginScreen";
import RegistroScreen from "./screens/RegistroScreen";
import InicioScreen from "./screens/InicioScreen";
import DetalleScreen from "./screens/DetalleScreen";
import FavoritosScreen from "./screens/FavoritosScreen";
import PerfilScreen from "./screens/PerfilScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  const [usuario, setUsuario] = useState<User | null>(null);
  const [verificandoSesion, setVerificandoSesion] =
    useState(true);

  useEffect(() => {
    const cancelarObservador = onAuthStateChanged(
      auth,
      (usuarioFirebase) => {
        setUsuario(usuarioFirebase);
        setVerificandoSesion(false);
      },
      (error) => {
        console.error(
          "Error al comprobar la sesión:",
          error
        );

        setUsuario(null);
        setVerificandoSesion(false);
      }
    );

    return cancelarObservador;
  }, []);

  if (verificandoSesion) {
    return (
      <View style={styles.pantallaCarga}>
        <ActivityIndicator
          size="large"
          color="#3478f6"
        />

        <Text style={styles.textoCarga}>
          Cargando GameZone...
        </Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={
          usuario ? "Inicio" : "Login"
        }
        screenOptions={{
          headerStyle: {
            backgroundColor: "#1b202b",
          },
          headerTintColor: "#ffffff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
          contentStyle: {
            backgroundColor: "#10131a",
          },
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="Registro"
          component={RegistroScreen}
          options={{
            title: "Crear cuenta",
            headerBackTitle: "Atrás",
          }}
        />

        <Stack.Screen
          name="Inicio"
          component={InicioScreen}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="Detalle"
          component={DetalleScreen}
          options={{
            title: "Detalle del videojuego",
          }}
        />

        <Stack.Screen
          name="Favoritos"
          component={FavoritosScreen}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="Perfil"
          component={PerfilScreen}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  pantallaCarga: {
    flex: 1,
    backgroundColor: "#10131a",
    justifyContent: "center",
    alignItems: "center",
  },

  textoCarga: {
    color: "#ffffff",
    fontSize: 16,
    marginTop: 15,
  },
});