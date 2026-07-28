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

import {
    doc,
    getDoc,
} from "firebase/firestore";

import {
    auth,
    db,
} from "../firebase/firebaseConfig";

type DatosUsuario = {
    uid: string;
    nick: string;
    edad: number;
    correo: string;
    foto: string;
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

        navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
        });

        return;
        }

        const referenciaUsuario = doc(
        db,
        "usuarios",
        usuarioActual.uid
        );

        const documentoUsuario =
        await getDoc(referenciaUsuario);

        if (!documentoUsuario.exists()) {
        Alert.alert(
            "Perfil no encontrado",
            "No se encontraron los datos del usuario en Firestore."
        );

        return;
        }

        const datos =
        documentoUsuario.data() as DatosUsuario;

        setDatosUsuario(datos);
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

        navigation.reset({
        index: 0,
        routes: [{ name: "Login" }],
        });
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

    return (
    <SafeAreaView style={styles.contenedor}>
        <ScrollView
        contentContainerStyle={styles.contenido}
        showsVerticalScrollIndicator={false}
        >
        <View style={styles.encabezado}>
            <TouchableOpacity
            style={styles.botonRegresar}
            onPress={() => navigation.navigate("Inicio")}
            >
            <Text style={styles.iconoRegresar}>←</Text>
            </TouchableOpacity>

            <Text style={styles.tituloPantalla}>
            Mi perfil
            </Text>

            <View style={styles.espacioEncabezado} />
        </View>

        <View style={styles.perfil}>
            {datosUsuario?.foto ? (
            <Image
                source={{
                uri: datosUsuario.foto,
                }}
                style={styles.foto}
            />
            ) : (
            <View style={styles.fotoVacia}>
                <Text style={styles.inicial}>
                {datosUsuario?.nick
                    ?.charAt(0)
                    .toUpperCase() || "U"}
                </Text>
            </View>
            )}

            <Text style={styles.nombre}>
            {datosUsuario?.nick || "Usuario"}
            </Text>

            <Text style={styles.correo}>
            {datosUsuario?.correo ||
                auth.currentUser?.email}
            </Text>

            <View style={styles.estado}>
            <View style={styles.puntoEstado} />

            <Text style={styles.textoEstado}>
                Cuenta activa
            </Text>
            </View>
        </View>

        <View style={styles.tarjetaDatos}>
            <Text style={styles.tituloSeccion}>
            Información personal
            </Text>

            <View style={styles.filaDato}>
            <View>
                <Text style={styles.etiquetaDato}>
                Nick
                </Text>

                <Text style={styles.valorDato}>
                {datosUsuario?.nick || "No registrado"}
                </Text>
            </View>

            <Text style={styles.iconoDato}>🎮</Text>
            </View>

            <View style={styles.separador} />

            <View style={styles.filaDato}>
            <View>
                <Text style={styles.etiquetaDato}>
                Edad
                </Text>

                <Text style={styles.valorDato}>
                {datosUsuario?.edad
                    ? `${datosUsuario.edad} años`
                    : "No registrada"}
                </Text>
            </View>

            <Text style={styles.iconoDato}>🎂</Text>
            </View>

            <View style={styles.separador} />

            <View style={styles.filaDato}>
            <View style={styles.contenidoCorreo}>
                <Text style={styles.etiquetaDato}>
                Correo electrónico
                </Text>

                <Text
                style={styles.valorDato}
                numberOfLines={1}
                >
                {datosUsuario?.correo ||
                    auth.currentUser?.email ||
                    "No registrado"}
                </Text>
            </View>

            <Text style={styles.iconoDato}>✉️</Text>
            </View>
        </View>

        <View style={styles.estadisticas}>
            <View style={styles.datoEstadistica}>
            <Text style={styles.numeroEstadistica}>
                6
            </Text>

            <Text style={styles.textoEstadistica}>
                Videojuegos
            </Text>
            </View>

            <View style={styles.lineaVertical} />

            <View style={styles.datoEstadistica}>
            <Text style={styles.numeroEstadistica}>
                {datosUsuario?.edad || "—"}
            </Text>

            <Text style={styles.textoEstadistica}>
                Edad
            </Text>
            </View>
        </View>

        <TouchableOpacity
            style={styles.botonCatalogo}
            onPress={() => navigation.navigate("Inicio")}
        >
            <Text style={styles.textoBotonCatalogo}>
            Volver al catálogo
            </Text>
        </TouchableOpacity>

        <TouchableOpacity
            style={[
            styles.botonCerrarSesion,
            cerrandoSesion &&
                styles.botonDeshabilitado,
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
    paddingBottom: 35,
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

    encabezado: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 10,
    marginBottom: 20,
    },

    botonRegresar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#1b202b",
    justifyContent: "center",
    alignItems: "center",
    },

    iconoRegresar: {
    color: "#ffffff",
    fontSize: 27,
    marginTop: -2,
    },

    tituloPantalla: {
    color: "#ffffff",
    fontSize: 23,
    fontWeight: "bold",
    },

    espacioEncabezado: {
    width: 42,
    },

    perfil: {
    alignItems: "center",
    },

    foto: {
    width: 135,
    height: 135,
    borderRadius: 68,
    borderWidth: 4,
    borderColor: "#3478f6",
    },

    fotoVacia: {
    width: 135,
    height: 135,
    borderRadius: 68,
    borderWidth: 4,
    borderColor: "#3478f6",
    backgroundColor: "#1b202b",
    justifyContent: "center",
    alignItems: "center",
    },

    inicial: {
    color: "#ffffff",
    fontSize: 55,
    fontWeight: "bold",
    },

    nombre: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 15,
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

    tarjetaDatos: {
    backgroundColor: "#1b202b",
    borderRadius: 16,
    padding: 18,
    marginTop: 27,
    },

    tituloSeccion: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 18,
    },

    filaDato: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    },

    contenidoCorreo: {
    flex: 1,
    paddingRight: 15,
    },

    etiquetaDato: {
    color: "#89909e",
    fontSize: 13,
    marginBottom: 5,
    },

    valorDato: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
    },

    iconoDato: {
    fontSize: 23,
    },

    separador: {
    height: 1,
    backgroundColor: "#303744",
    marginVertical: 15,
    },

    estadisticas: {
    flexDirection: "row",
    backgroundColor: "#1b202b",
    borderRadius: 16,
    marginTop: 17,
    paddingVertical: 18,
    },

    datoEstadistica: {
    flex: 1,
    alignItems: "center",
    },

    numeroEstadistica: {
    color: "#6ca8ff",
    fontSize: 24,
    fontWeight: "bold",
    },

    textoEstadistica: {
    color: "#c6cad2",
    fontSize: 13,
    marginTop: 4,
    },

    lineaVertical: {
    width: 1,
    backgroundColor: "#343b49",
    },

    botonCatalogo: {
    backgroundColor: "#3478f6",
    borderRadius: 11,
    minHeight: 52,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
    },

    textoBotonCatalogo: {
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