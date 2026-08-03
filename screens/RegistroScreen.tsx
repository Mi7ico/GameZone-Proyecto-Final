import React, { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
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
import * as ImagePicker from "expo-image-picker";

import {
    ImageManipulator,
    SaveFormat,
} from "expo-image-manipulator";

import {
    createUserWithEmailAndPassword,
    deleteUser,
} from "firebase/auth";

import {
    doc,
    serverTimestamp,
    setDoc,
} from "firebase/firestore";

import { FirebaseError } from "firebase/app";

import { auth, db } from "../firebase/firebaseConfig";

export default function RegistroScreen({ navigation }: any) {
    const [foto, setFoto] = useState("");
    const [nick, setNick] = useState("");
    const [edad, setEdad] = useState("");
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [confirmarContrasena, setConfirmarContrasena] =
    useState("");

    const [cargando, setCargando] = useState(false);
    const [procesandoFoto, setProcesandoFoto] = useState(false);

    const correoValido = (valor: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
    };

    const contrasenaSegura = (valor: string) => {
    const tieneMayuscula = /[A-Z]/.test(valor);
    const tieneMinuscula = /[a-z]/.test(valor);
    const tieneNumero = /[0-9]/.test(valor);

    return (
        valor.length >= 8 &&
        tieneMayuscula &&
        tieneMinuscula &&
        tieneNumero
    );
    };

    const obtenerMensajeError = (error: unknown) => {
    if (!(error instanceof FirebaseError)) {
        return "Ocurrió un error inesperado. Inténtalo nuevamente.";
    }

    switch (error.code) {
        case "auth/email-already-in-use":
        return "Ya existe una cuenta registrada con ese correo.";

        case "auth/invalid-email":
        return "La dirección de correo electrónico no es válida.";

        case "auth/weak-password":
        return "La contraseña es demasiado débil.";

        case "auth/network-request-failed":
        return "No se pudo conectar con Firebase. Revisa tu conexión.";

        case "auth/too-many-requests":
        return "Se realizaron demasiados intentos. Espera unos minutos.";

        case "permission-denied":
        case "firestore/permission-denied":
        return "Firestore rechazó la operación. Revisa las reglas de seguridad.";

        default:
        return `No se pudo completar el registro. Código: ${error.code}`;
    }
    };

    const seleccionarFoto = async () => {
    try {
        const permiso =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permiso.granted) {
        Alert.alert(
            "Permiso necesario",
            "Debes permitir el acceso a la galería para seleccionar una fotografía."
        );
        return;
        }

        const resultado =
        await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.7,
        });

        if (resultado.canceled) {
        return;
        }

        setProcesandoFoto(true);

        const uriSeleccionada = resultado.assets[0].uri;

        const contexto =
        ImageManipulator.manipulate(uriSeleccionada);

        contexto.resize({
        width: 240,
        height: 240,
        });

        const imagenRenderizada =
        await contexto.renderAsync();

        const imagenGuardada =
        await imagenRenderizada.saveAsync({
            compress: 0.45,
            format: SaveFormat.JPEG,
            base64: true,
        });

        if (!imagenGuardada.base64) {
        throw new Error("No se pudo convertir la fotografía.");
        }

        const fotoBase64 =
        `data:image/jpeg;base64,${imagenGuardada.base64}`;

        setFoto(fotoBase64);
    } catch {
        Alert.alert(
        "Error con la fotografía",
        "No fue posible seleccionar o procesar la imagen."
        );
    } finally {
        setProcesandoFoto(false);
    }
    };

    const validarFormulario = () => {
    const nickLimpio = nick.trim();
    const correoLimpio = correo.trim().toLowerCase();
    const edadNumero = Number(edad);

    if (
        !foto ||
        !nickLimpio ||
        !edad ||
        !correoLimpio ||
        !contrasena ||
        !confirmarContrasena
    ) {
        Alert.alert(
        "Campos incompletos",
        "Completa todos los campos y selecciona una fotografía."
        );
        return false;
    }

    if (nickLimpio.length < 3) {
        Alert.alert(
        "Nick incorrecto",
        "El nick debe contener al menos 3 caracteres."
        );
        return false;
    }

    if (
        !Number.isInteger(edadNumero) ||
        edadNumero < 1 ||
        edadNumero > 120
    ) {
        Alert.alert(
        "Edad incorrecta",
        "Ingresa una edad válida entre 1 y 120 años."
        );
        return false;
    }

    if (!correoValido(correoLimpio)) {
        Alert.alert(
        "Correo incorrecto",
        "Ingresa una dirección de correo electrónico válida."
        );
        return false;
    }

    if (!contrasenaSegura(contrasena)) {
        Alert.alert(
        "Contraseña poco segura",
        "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número."
        );
        return false;
    }

    if (contrasena !== confirmarContrasena) {
        Alert.alert(
        "Contraseñas diferentes",
        "La contraseña y su confirmación no coinciden."
        );
        return false;
    }

    return true;
    };

    const registrarUsuario = async () => {
    if (!validarFormulario()) {
        return;
    }

    const nickLimpio = nick.trim();
    const correoLimpio = correo.trim().toLowerCase();
    const edadNumero = Number(edad);

    try {
        setCargando(true);

        const credencial =
        await createUserWithEmailAndPassword(
            auth,
            correoLimpio,
            contrasena
        );

        try {
        await setDoc(
            doc(db, "usuarios", credencial.user.uid),
            {
            uid: credencial.user.uid,
            nick: nickLimpio,
            edad: edadNumero,
            correo: correoLimpio,
            foto: foto,
            fechaRegistro: serverTimestamp(),
            }
        );
        } catch (errorFirestore) {
        await deleteUser(credencial.user);
        throw errorFirestore;
        }

        Alert.alert(
        "Registro exitoso",
        "Tu cuenta de GameZone fue creada correctamente.",
        [
            {
            text: "Continuar",
            onPress: () =>
                navigation.reset({
                index: 0,
                routes: [{ name: "Aplicacion" }],
                }),
            },
        ]
        );
    } catch (error) {
        Alert.alert(
        "Error al registrarse",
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
            <Text style={styles.titulo}>Crear cuenta</Text>

            <Text style={styles.subtitulo}>
            Registra tus datos para ingresar a GameZone
            </Text>

            <TouchableOpacity
            style={styles.selectorFoto}
            onPress={seleccionarFoto}
            disabled={procesandoFoto || cargando}
            >
            {procesandoFoto ? (
                <View style={styles.fotoVacia}>
                <ActivityIndicator
                    size="large"
                    color="#6ca8ff"
                />

                <Text style={styles.textoFoto}>
                    Procesando...
                </Text>
                </View>
            )  : foto ? (
                <Image
                source={{ uri: foto }}
                style={styles.foto}
                />
            ) : (
                <View style={styles.fotoVacia}>
                <Text style={styles.simboloFoto}>+</Text>

                <Text style={styles.textoFoto}>
                    Seleccionar foto
                </Text>
                </View>
            )}
            </TouchableOpacity>

            <View style={styles.formulario}>
            <Text style={styles.etiqueta}>Nick</Text>

            <TextInput
                style={styles.entrada}
                value={nick}
                onChangeText={setNick}
                placeholder="Ejemplo: PlayerLuis"
                placeholderTextColor="#777d89"
                autoCapitalize="words"
                editable={!cargando}
            />

            <Text style={styles.etiqueta}>Edad</Text>

            <TextInput
                style={styles.entrada}
                value={edad}
                onChangeText={(texto) =>
                setEdad(texto.replace(/[^0-9]/g, ""))
                }
                placeholder="Ejemplo: 25"
                placeholderTextColor="#777d89"
                keyboardType="number-pad"
                maxLength={3}
                editable={!cargando}
            />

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
                placeholder="Mínimo 8 caracteres"
                placeholderTextColor="#777d89"
                secureTextEntry
                autoCapitalize="none"
                editable={!cargando}
            />

            <Text style={styles.ayuda}>
                Debe contener una mayúscula, una minúscula y un número.
            </Text>

            <Text style={styles.etiqueta}>
                Confirmar contraseña
            </Text>

            <TextInput
                style={styles.entrada}
                value={confirmarContrasena}
                onChangeText={setConfirmarContrasena}
                placeholder="Repite la contraseña"
                placeholderTextColor="#777d89"
                secureTextEntry
                autoCapitalize="none"
                editable={!cargando}
            />

            <TouchableOpacity
                style={[
                styles.botonPrincipal,
                cargando && styles.botonDeshabilitado,
                ]}
                onPress={registrarUsuario}
                disabled={cargando || procesandoFoto}
            >
                {cargando ? (
                <ActivityIndicator color="#ffffff" />
                ) : (
                <Text style={styles.textoBotonPrincipal}>
                    Registrarme
                </Text>
                )}
            </TouchableOpacity>

            <View style={styles.filaLogin}>
                <Text style={styles.textoNormal}>
                ¿Ya tienes una cuenta?
                </Text>

                <TouchableOpacity
                onPress={() => navigation.navigate("Login")}
                disabled={cargando}
                >
                <Text style={styles.enlace}>
                    {" "}
                    Inicia sesión
                </Text>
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
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 45,
    },

    titulo: {
    color: "#ffffff",
    fontSize: 31,
    fontWeight: "bold",
    textAlign: "center",
    },

    subtitulo: {
    color: "#aab0bd",
    fontSize: 16,
    textAlign: "center",
    marginTop: 7,
    marginBottom: 22,
    },

    selectorFoto: {
    alignSelf: "center",
    marginBottom: 24,
    },

    foto: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: "#3478f6",
    },

    fotoVacia: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#6ca8ff",
    backgroundColor: "#1b202b",
    alignItems: "center",
    justifyContent: "center",
    },

    simboloFoto: {
    color: "#6ca8ff",
    fontSize: 42,
    lineHeight: 45,
    },

    textoFoto: {
    color: "#c6cad2",
    fontSize: 13,
    marginTop: 3,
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
    marginBottom: 17,
    },

    ayuda: {
    color: "#8f96a3",
    fontSize: 12,
    lineHeight: 17,
    marginTop: -10,
    marginBottom: 17,
    },

    botonPrincipal: {
    backgroundColor: "#3478f6",
    borderRadius: 10,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
    },

    botonDeshabilitado: {
    opacity: 0.65,
    },

    textoBotonPrincipal: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "bold",
    },

    filaLogin: {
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