import React, { useEffect, useState } from "react";

import {
    ActivityIndicator,
    Alert,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    collection,
    deleteDoc,
    doc,
    onSnapshot,
} from "firebase/firestore";

import { auth, db } from "../firebase/firebaseConfig";
import { Juego } from "../data/juegos";

export default function FavoritosScreen({
    navigation,
}: any) {
    const [favoritos, setFavoritos] = useState<Juego[]>([]);
    const [cargando, setCargando] = useState(true);
    const [mensajeError, setMensajeError] = useState("");
    const [usandoCache, setUsandoCache] = useState(false);
    const [reintento, setReintento] = useState(0);

    useEffect(() => {
    const usuario = auth.currentUser;

    if (!usuario) {
        setMensajeError(
        "Debes iniciar sesión para consultar tus favoritos."
        );
        setCargando(false);
        return;
    }

    const claveCache =
        `@gamezone:favoritos:${usuario.uid}`;

    const cargarDatosGuardados = async () => {
        try {
        const contenido =
            await AsyncStorage.getItem(claveCache);

        if (contenido) {
            const listaGuardada =
            JSON.parse(contenido) as Juego[];

            setFavoritos(listaGuardada);
            setUsandoCache(true);
        }
        } catch (error) {
        console.error(
            "Error al leer favoritos guardados:",
            error
        );
        }
    };

    cargarDatosGuardados();

    const referenciaFavoritos = collection(
        db,
        "usuarios",
        usuario.uid,
        "favoritos"
    );

    const cancelarEscucha = onSnapshot(
        referenciaFavoritos,
        async (resultado) => {
        const listaFavoritos: Juego[] =
            resultado.docs.map((documento) => {
            const datos = documento.data();

            return {
                id: documento.id,
                titulo:
                datos.titulo ||
                "Videojuego sin título",
                genero:
                datos.genero ||
                "Género no disponible",
                calificacion:
                Number(datos.calificacion) || 0,
                descripcion:
                datos.descripcion ||
                "Descripción no disponible.",
                imagen: datos.imagen || "",
            };
            });

        setFavoritos(listaFavoritos);
        setMensajeError("");
        setUsandoCache(false);
        setCargando(false);

        try {
            await AsyncStorage.setItem(
            claveCache,
            JSON.stringify(listaFavoritos)
            );
        } catch (error) {
            console.error(
            "Error al guardar favoritos:",
            error
            );
        }
        },
        async (error) => {
        console.error(
            "Error al escuchar favoritos:",
            error
        );

        try {
            const contenido =
            await AsyncStorage.getItem(claveCache);

            if (contenido) {
            const listaGuardada =
                JSON.parse(contenido) as Juego[];

            setFavoritos(listaGuardada);
            setUsandoCache(true);
            setMensajeError("");
            } else {
            setMensajeError(
                "No fue posible cargar los favoritos."
            );
            }
        } catch {
            setMensajeError(
            "No fue posible cargar los favoritos."
            );
        } finally {
            setCargando(false);
        }
        }
    );

    return cancelarEscucha;
    }, [reintento]);

    const confirmarEliminacion = (juego: Juego) => {
    Alert.alert(
        "Eliminar favorito",
        `¿Deseas eliminar ${juego.titulo} de favoritos?`,
        [
        {
            text: "Cancelar",
            style: "cancel",
        },
        {
            text: "Eliminar",
            style: "destructive",
            onPress: () => eliminarFavorito(juego),
        },
        ]
    );
    };

    const eliminarFavorito = async (juego: Juego) => {
    const usuario = auth.currentUser;

    if (!usuario) {
        Alert.alert(
        "Sesión requerida",
        "Debes iniciar sesión nuevamente."
        );
        return;
    }

    try {
        await deleteDoc(
        doc(
            db,
            "usuarios",
            usuario.uid,
            "favoritos",
            juego.id
        )
        );

        Alert.alert(
        "Favoritos",
        `${juego.titulo} fue eliminado correctamente.`
        );
    } catch (error) {
        console.error(
        "Error al eliminar favorito:",
        error
        );

        Alert.alert(
        "Sin conexión",
        "No se pudo eliminar el favorito. Inténtalo cuando recuperes Internet."
        );
    }
    };

    const mostrarFavorito = ({
    item,
    }: {
    item: Juego;
    }) => (
    <View style={styles.tarjeta}>
        {item.imagen ? (
        <Image
            source={{ uri: item.imagen }}
            style={styles.imagen}
        />
        ) : (
        <View style={styles.imagenVacia}>
            <Text style={styles.iconoImagen}>🎮</Text>
        </View>
        )}

        <View style={styles.informacion}>
        <Text style={styles.tituloJuego}>
            {item.titulo}
        </Text>

        <Text style={styles.genero}>
            {item.genero}
        </Text>

        <Text style={styles.calificacion}>
            ⭐ {item.calificacion}
        </Text>

        <View style={styles.botones}>
            <TouchableOpacity
            style={styles.botonDetalle}
            onPress={() =>
                navigation.navigate("Detalle", {
                juego: item,
                })
            }
            >
            <Text style={styles.textoBotonDetalle}>
                Ver detalle
            </Text>
            </TouchableOpacity>

            <TouchableOpacity
            style={styles.botonEliminar}
            onPress={() =>
                confirmarEliminacion(item)
            }
            >
            <Text style={styles.textoEliminar}>
                Eliminar
            </Text>
            </TouchableOpacity>
        </View>
        </View>
    </View>
    );

    if (cargando && favoritos.length === 0) {
    return (
        <SafeAreaView style={styles.estadoContenedor}>
        <ActivityIndicator
            size="large"
            color="#3478f6"
        />

        <Text style={styles.textoEstado}>
            Cargando favoritos...
        </Text>
        </SafeAreaView>
    );
    }

    if (mensajeError) {
    return (
        <SafeAreaView style={styles.estadoContenedor}>
        <Text style={styles.iconoEstado}>⚠️</Text>

        <Text style={styles.tituloEstado}>
            Ocurrió un problema
        </Text>

        <Text style={styles.textoEstado}>
            {mensajeError}
        </Text>

        <TouchableOpacity
            style={styles.botonVolver}
            onPress={() =>
            setReintento((valor) => valor + 1)
            }
        >
            <Text style={styles.textoBotonVolver}>
            Reintentar
            </Text>
        </TouchableOpacity>
        </SafeAreaView>
    );
    }

    if (favoritos.length === 0) {
    return (
        <SafeAreaView style={styles.estadoContenedor}>
        <Text style={styles.iconoEstado}>❤️</Text>

        <Text style={styles.tituloEstado}>
            Aún no tienes favoritos
        </Text>

        <Text style={styles.textoEstado}>
            Abre un videojuego y presiona
            “Agregar a favoritos”.
        </Text>

        <TouchableOpacity
            style={styles.botonVolver}
            onPress={() =>
            navigation.navigate("Inicio")
            }
        >
            <Text style={styles.textoBotonVolver}>
            Explorar catálogo
            </Text>
        </TouchableOpacity>
        </SafeAreaView>
    );
    }

    return (
    <SafeAreaView style={styles.contenedor}>
        {usandoCache && (
        <View style={styles.avisoOffline}>
            <Text style={styles.textoOffline}>
            📵 Modo sin conexión: mostrando datos guardados
            </Text>
        </View>
        )}

        <View style={styles.encabezado}>
        <Text style={styles.titulo}>
            Mis favoritos
        </Text>

        <Text style={styles.subtitulo}>
            {favoritos.length} videojuego(s) guardado(s)
        </Text>
        </View>

        <FlatList
        data={favoritos}
        renderItem={mostrarFavorito}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        />
    </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
    flex: 1,
    backgroundColor: "#10131a",
    },

    avisoOffline: {
    backgroundColor: "#7a5414",
    paddingVertical: 10,
    paddingHorizontal: 15,
    },

     textoOffline: {
    color: "#ffffff",
    fontSize: 13,
    textAlign: "center",
    fontWeight: "600",
    },

    encabezado: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 18,
    },

    titulo: {
    color: "#ffffff",
    fontSize: 29,
    fontWeight: "bold",
    },

    subtitulo: {
    color: "#aab0bd",
    fontSize: 15,
    marginTop: 5,
    },

    lista: {
    paddingHorizontal: 15,
    paddingBottom: 25,
    },

    tarjeta: {
    backgroundColor: "#1b202b",
    borderRadius: 14,
    marginBottom: 17,
    overflow: "hidden",
    },

    imagen: {
    width: "100%",
    height: 170,
    },

    imagenVacia: {
    width: "100%",
    height: 170,
    backgroundColor: "#292f3c",
    justifyContent: "center",
    alignItems: "center",
    },

    iconoImagen: {
    fontSize: 55,
    },

    informacion: {
    padding: 16,
    },

    tituloJuego: {
    color: "#ffffff",
    fontSize: 21,
    fontWeight: "bold",
    },

    genero: {
    color: "#6ca8ff",
    fontSize: 15,
    marginTop: 6,
    },

    calificacion: {
    color: "#f5c451",
    fontSize: 15,
    marginTop: 7,
    },

    botones: {
    flexDirection: "row",
    marginTop: 16,
    },

    botonDetalle: {
    flex: 1,
    backgroundColor: "#3478f6",
    borderRadius: 9,
    minHeight: 43,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 7,
    },

    textoBotonDetalle: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "bold",
    },

    botonEliminar: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ff6b6b",
    borderRadius: 9,
    minHeight: 43,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 7,
    },

    textoEliminar: {
    color: "#ff6b6b",
    fontSize: 14,
    fontWeight: "bold",
    },

    estadoContenedor: {
    flex: 1,
    backgroundColor: "#10131a",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
    },

    iconoEstado: {
    fontSize: 64,
    marginBottom: 18,
    },

    tituloEstado: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    },

    textoEstado: {
    color: "#aab0bd",
    fontSize: 16,
    lineHeight: 23,
    textAlign: "center",
    marginTop: 12,
    },

    botonVolver: {
    backgroundColor: "#3478f6",
    borderRadius: 10,
    minHeight: 50,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
    marginTop: 24,
    },

    textoBotonVolver: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
    },
});