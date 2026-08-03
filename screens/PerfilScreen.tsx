import React, { useEffect, useState } from "react";

import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase/firebaseConfig";

type DatosUsuario = {
    uid?: string;
    nick?: string;
    edad?: number;
    correo?: string;
    foto?: string;
};

export default function PerfilScreen({ navigation }: any) {
    const [datosUsuario, setDatosUsuario] =
    useState<DatosUsuario | null>(null);

    const [cargando, setCargando] = useState(true);
    const [cerrandoSesion, setCerrandoSesion] =
    useState(false);

    useEffect(() => {
    cargarPerfil();
    }, []);

    const cargarPerfil = async () => {
    try {
        setCargando(true);

        const usuarioActual = auth.currentUser;

        if (!usuarioActual) {
        Alert.alert(
            "Sesión no disponible",
            "Debes iniciar sesión nuevamente."
        );

        return;
        }

        const referenciaUsuario = doc(
        db,
        "usuarios",
        usuarioActual.uid
        );

        const documentoUsuario =
        await getDoc(referenciaUsuario);

        if (documentoUsuario.exists()) {
        setDatosUsuario(
            documentoUsuario.data() as DatosUsuario
        );
        } else {
        setDatosUsuario({
            uid: usuarioActual.uid,
            correo: usuarioActual.email || "",
            nick: usuarioActual.displayName || "Usuario",
            foto: usuarioActual.photoURL || "",
        });
        }
    } catch (error) {
        console.error(
        "Error al obtener el perfil:",
        error
        );

        Alert.alert(
        "Error",
        "No fue posible cargar los datos del perfil."
        );
    } finally {
        setCargando(false);
    }
    };

    const confirmarCerrarSesion = () => {
    Alert.alert(
        "Cerrar sesión",
        "¿Estás seguro de que deseas salir de GameZone?",
        [
        {
            text: "Cancelar",
            style: "cancel",
        },
        {
            text: "Cerrar sesión",
            style: "destructive",
            onPress: cerrarSesion,
        },
        ]
    );
    };

    const cerrarSesion = async () => {
    try {
        setCerrandoSesion(true);

        await signOut(auth);
    } catch (error) {
        console.error(
        "Error al cerrar sesión:",
        error
        );

        Alert.alert(
        "Error",
        "No se pudo cerrar la sesión."
        );
    } finally {
        setCerrandoSesion(false);
    }
    };

    if (cargando) {
    return (
        <SafeAreaView style={styles.pantallaCarga}>
        <ActivityIndicator
            size="large"
            color="#3478f6"
        />

        <Text style={styles.textoCarga}>
            Cargando perfil...
        </Text>
        </SafeAreaView>
    );
    }

    const nick = datosUsuario?.nick || "Usuario";

    const correo =
    datosUsuario?.correo ||
    auth.currentUser?.email ||
    "No registrado";

    return (
    <SafeAreaView style={styles.contenedor}>
        <ScrollView
        contentContainerStyle={styles.contenido}
        showsVerticalScrollIndicator={false}
        >
        <Text style={styles.titulo}>Mi perfil</Text>

        <View style={styles.perfil}>
            {datosUsuario?.foto ? (
            <Image
                source={{ uri: datosUsuario.foto }}
                style={styles.foto}
            />
            ) : (
            <View style={styles.fotoVacia}>
                <Text style={styles.inicial}>
                {nick.charAt(0).toUpperCase()}
                </Text>
            </View>
            )}

            <Text style={styles.nombre}>{nick}</Text>

            <Text style={styles.correo}>{correo}</Text>

            <View style={styles.estado}>
            <View style={styles.puntoEstado} />

            <Text style={styles.textoEstado}>
                Cuenta activa
            </Text>
            </View>
        </View>

        <View style={styles.tarjeta}>
            <Text style={styles.tituloTarjeta}>
            Información personal
            </Text>

            <View style={styles.fila}>
            <View>
                <Text style={styles.etiqueta}>Nick</Text>

                <Text style={styles.valor}>{nick}</Text>
            </View>

            <Text style={styles.icono}>🎮</Text>
            </View>

            <View style={styles.separador} />

            <View style={styles.fila}>
            <View>
                <Text style={styles.etiqueta}>Edad</Text>

                <Text style={styles.valor}>
                {datosUsuario?.edad
                    ? `${datosUsuario.edad} años`
                    : "No registrada"}
                </Text>
            </View>

            <Text style={styles.icono}>🎂</Text>
            </View>

            <View style={styles.separador} />

            <View style={styles.fila}>
            <View style={styles.contenidoCorreo}>
                <Text style={styles.etiqueta}>
                Correo electrónico
                </Text>

                <Text
                style={styles.valor}
                numberOfLines={1}
                >
                {correo}
                </Text>
            </View>

            <Text style={styles.icono}>✉️</Text>
            </View>
        </View>

        <TouchableOpacity
            style={styles.botonPrincipal}
            onPress={() => navigation.navigate("Inicio")}
        >
            <Text style={styles.textoBotonPrincipal}>
            Volver al catálogo
            </Text>
        </TouchableOpacity>

        <TouchableOpacity
            style={[
            styles.botonCerrarSesion,
            cerrandoSesion && styles.botonDeshabilitado,
            ]}
            onPress={confirmarCerrarSesion}
            disabled={cerrandoSesion}
        >
            {cerrandoSesion ? (
            <ActivityIndicator color="#ff6b6b" />
            ) : (
            <Text style={styles.textoCerrarSesion}>
                Cerrar sesión
            </Text>
            )}
        </TouchableOpacity>
        </ScrollView>
    </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
    flex: 1,
    backgroundColor: "#10131a",
    },

    contenido: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 40,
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

    titulo: {
    color: "#ffffff",
    fontSize: 27,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 22,
    },

    perfil: {
    alignItems: "center",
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
    borderWidth: 4,
    borderColor: "#3478f6",
    backgroundColor: "#1b202b",
    justifyContent: "center",
    alignItems: "center",
    },

    inicial: {
    color: "#ffffff",
    fontSize: 52,
    fontWeight: "bold",
    },

    nombre: {
    color: "#ffffff",
    fontSize: 27,
    fontWeight: "bold",
    marginTop: 14,
    },

    correo: {
    color: "#aab0bd",
    fontSize: 15,
    marginTop: 5,
    },

    estado: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#183426",
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 7,
    marginTop: 12,
    },

    puntoEstado: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4cd97b",
    marginRight: 7,
    },

    textoEstado: {
    color: "#79e59a",
    fontSize: 13,
    fontWeight: "600",
    },

    tarjeta: {
    backgroundColor: "#1b202b",
    borderRadius: 16,
    padding: 18,
    marginTop: 27,
    },

    tituloTarjeta: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 18,
    },

    fila: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    },

    contenidoCorreo: {
    flex: 1,
    paddingRight: 15,
    },

    etiqueta: {
    color: "#89909e",
    fontSize: 13,
    marginBottom: 5,
    },

    valor: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
    },

    icono: {
    fontSize: 23,
    },

    separador: {
    height: 1,
    backgroundColor: "#303744",
    marginVertical: 15,
    },

    botonPrincipal: {
    backgroundColor: "#3478f6",
    borderRadius: 11,
    minHeight: 52,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
    },

    textoBotonPrincipal: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
    },

    botonCerrarSesion: {
    borderWidth: 1,
    borderColor: "#ff6b6b",
    borderRadius: 11,
    minHeight: 52,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 13,
    },

    textoCerrarSesion: {
    color: "#ff6b6b",
    fontSize: 16,
    fontWeight: "bold",
    },

    botonDeshabilitado: {
    opacity: 0.6,
    },
});