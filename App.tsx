import React, { useEffect, useState } from "react";

import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";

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
const Tabs = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function AcercaScreen() {
  return (
    <View style={styles.acercaContenedor}>
      <Text style={styles.acercaTitulo}>GameZone</Text>

      <Text style={styles.acercaTexto}>
        Aplicación móvil para consultar videojuegos,
        administrar favoritos y gestionar perfiles de usuario.
      </Text>

      <Text style={styles.acercaTexto}>
        Desarrollada con React Native, Expo,
        Firebase Authentication y Cloud Firestore.
      </Text>

      <Text style={styles.acercaAutor}>
        Proyecto final — Luis Burneo
      </Text>
    </View>
  );
}

function TabsNavigator() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#6ca8ff",
        tabBarInactiveTintColor: "#aab0bd",

        tabBarStyle: {
          height: 65,
          paddingTop: 6,
          paddingBottom: 7,
          backgroundColor: "#1b202b",
          borderTopColor: "#343b49",
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },

        tabBarIcon: () => {
          let icono = "🎮";

          if (route.name === "Favoritos") {
            icono = "❤️";
          }

          if (route.name === "Perfil") {
            icono = "👤";
          }

          return (
            <Text style={styles.iconoTab}>
              {icono}
            </Text>
          );
        },
      })}
    >
      <Tabs.Screen
        name="Inicio"
        component={InicioScreen}
        options={{
          title: "Catálogo",
        }}
      />

      <Tabs.Screen
        name="Favoritos"
        component={FavoritosScreen}
        options={{
          title: "Favoritos",
        }}
      />

      <Tabs.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{
          title: "Perfil",
        }}
      />
    </Tabs.Navigator>
  );
}

function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1b202b",
        },

        headerTintColor: "#ffffff",

        headerTitleStyle: {
          fontWeight: "bold",
        },

        drawerStyle: {
          backgroundColor: "#1b202b",
        },

        drawerActiveBackgroundColor: "#3478f6",
        drawerActiveTintColor: "#ffffff",
        drawerInactiveTintColor: "#d5d8df",
      }}
    >
      <Drawer.Screen
        name="Principal"
        component={TabsNavigator}
        options={{
          title: "GameZone",
          drawerLabel: "Inicio",
        }}
      />

      <Drawer.Screen
        name="Acerca"
        component={AcercaScreen}
        options={{
          title: "Acerca de GameZone",
          drawerLabel: "Acerca de",
        }}
      />
    </Drawer.Navigator>
  );
}

export default function App() {
  const [usuario, setUsuario] =
    useState<User | null>(null);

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
    <GestureHandlerRootView style={styles.aplicacion}>
      <NavigationContainer>
        <Stack.Navigator
          key={
            usuario
              ? "usuario-autenticado"
              : "usuario-no-autenticado"
          }
          initialRouteName={
            usuario ? "Aplicacion" : "Login"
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
            }}
          />

          <Stack.Screen
            name="Aplicacion"
            component={DrawerNavigator}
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
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  aplicacion: {
    flex: 1,
  },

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

  iconoTab: {
    fontSize: 20,
  },

  acercaContenedor: {
    flex: 1,
    backgroundColor: "#10131a",
    justifyContent: "center",
    padding: 28,
  },

  acercaTitulo: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },

  acercaTexto: {
    color: "#d5d8df",
    fontSize: 17,
    lineHeight: 26,
    textAlign: "center",
    marginBottom: 18,
  },

  acercaAutor: {
    color: "#6ca8ff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 15,
  },
});