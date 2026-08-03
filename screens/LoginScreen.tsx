import React, { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { signInWithEmailAndPassword } from "firebase/auth";
import { FirebaseError } from "firebase/app";

import { auth } from "../firebase/firebaseConfig";

export default function LoginScreen({ navigation }: any) {
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [cargando, setCargando] = useState(false);

    const correoValido = (valor: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
    };

    const obtenerMensajeError = (error: unknown) => {
    if (!(error instanceof FirebaseError)) {
        return "Ocurrió un error inesperado. Inténtalo nuevamente.";
    }

    switch (error.code) {
        case "auth/invalid-email":
        return "La dirección de correo electrónico no es válida.";

        case "auth/invalid-credential":
        case "auth/user-not-found":
        case "auth/wrong-password":
        return "El correo o la contraseña son incorrectos.";

        case "auth/user-disabled":
        return "Esta cuenta fue deshabilitada.";

        case "auth/too-many-requests":
        return "Se realizaron demasiados intentos. Espera unos minutos.";

        case "auth/network-request-failed":
        return "No se pudo conectar con Firebase. Revisa tu conexión.";

        default:
        return `No se pudo iniciar sesión. Código: ${error.code}`;
    }
    };

    const iniciarSesion = async () => {
    const correoLimpio = correo.trim().toLowerCase();

    if (!correoLimpio || !contrasena) {
        Alert.alert(
        "Campos incompletos",
        "Ingresa el correo electrónico y la contraseña."
        );
        return;
    }

    if (!correoValido(correoLimpio)) {
        Alert.alert(
        "Correo incorrecto",
        "Ingresa una dirección de correo electrónico válida."
        );
        return;
    }

    try {
        setCargando(true);

        await signInWithEmailAndPassword(
        auth,
        correoLimpio,
        contrasena
        );

        navigation.reset({
        index: 0,
        routes: [{ name: "Aplicacion" }],
        });
    } catch (error) {
        Alert.alert(
        "Error al iniciar sesión",
        obtenerMensajeError(error)
        );
    } finally {
        setCargando(false);
    }
    };

    return (
    <SafeAreaView style={styles.contenedor}>
        <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
        <ScrollView
            contentContainerStyle={styles.contenido}
            keyboardShouldPersistTaps="handled"
        >
            <View style={styles.logo}>
            <Text style={styles.logoTexto}>GZ</Text>
            </View>

            <Text style={styles.titulo}>GameZone</Text>

            <Text style={styles.subtitulo}>
            Inicia sesión para acceder a tu catálogo de videojuegos
            </Text>

            <View style={styles.formulario}>
            <Text style={styles.etiqueta}>
                Correo electrónico
            </Text>

            <TextInput
                style={styles.entrada}
                value={correo}
                onChangeText={setCorreo}
                placeholder="ejemplo@correo.com"
                placeholderTextColor="#777d89"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!cargando}
            />

            <Text style={styles.etiqueta}>Contraseña</Text>

            <TextInput
                style={styles.entrada}
                value={contrasena}
                onChangeText={setContrasena}
                placeholder="Ingresa tu contraseña"
                placeholderTextColor="#777d89"
                secureTextEntry
                autoCapitalize="none"
                editable={!cargando}
                onSubmitEditing={iniciarSesion}
            />

            <TouchableOpacity
                style={[
                styles.botonPrincipal,
                cargando && styles.botonDeshabilitado,
                ]}
                onPress={iniciarSesion}
                disabled={cargando}
            >
                {cargando ? (
                <ActivityIndicator color="#ffffff" />
                ) : (
                <Text style={styles.textoBotonPrincipal}>
                    Iniciar sesión
                </Text>
                )}
            </TouchableOpacity>

            <View style={styles.filaRegistro}>
                <Text style={styles.textoNormal}>
                ¿No tienes una cuenta?
                </Text>

                <TouchableOpacity
                onPress={() => navigation.navigate("Registro")}
                disabled={cargando}
                >
                <Text style={styles.enlace}> Regístrate</Text>
                </TouchableOpacity>
            </View>
            </View>
        </ScrollView>
        </KeyboardAvoidingView>
    </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
    flex: 1,
    backgroundColor: "#10131a",
    },

    flex: {
    flex: 1,
    },

    contenido: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 30,
    },

    logo: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#3478f6",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    },

    logoTexto: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "bold",
    },

    titulo: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
    },

    subtitulo: {
    color: "#aab0bd",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 23,
    marginTop: 8,
    marginBottom: 30,
    },

    formulario: {
    backgroundColor: "#1b202b",
    borderRadius: 16,
    padding: 20,
    },

    etiqueta: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 8,
    },

    entrada: {
    backgroundColor: "#10131a",
    color: "#ffffff",
    borderWidth: 1,
    borderColor: "#343b49",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 18,
    },

    botonPrincipal: {
    backgroundColor: "#3478f6",
    borderRadius: 10,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
    },

    botonDeshabilitado: {
    opacity: 0.65,
    },

    textoBotonPrincipal: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "bold",
    },

    filaRegistro: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
    },

    textoNormal: {
    color: "#aab0bd",
    fontSize: 15,
    },

    enlace: {
    color: "#6ca8ff",
    fontSize: 15,
    fontWeight: "bold",
    },
});