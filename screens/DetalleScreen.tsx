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

import {
    deleteDoc,
    doc,
    onSnapshot,
    serverTimestamp,
    setDoc,
} from "firebase/firestore";

import { auth, db } from "../firebase/firebaseConfig";
import { Juego } from "../data/juegos";

export default function DetalleScreen({
    route,
    navigation,
}: any) {
    const { juego } = route.params as {
    juego: Juego;
    };

    const [esFavorito, setEsFavorito] =
    useState(false);

    const [comprobando, setComprobando] =
    useState(true);

    const [guardando, setGuardando] =
    useState(false);

    useEffect(() => {
    const usuario = auth.currentUser;

    if (!usuario) {
        setComprobando(false);
        return;
    }

    const referenciaFavorito = doc(
        db,
        "usuarios",
        usuario.uid,
        "favoritos",
        juego.id
    );

    const cancelarEscucha = onSnapshot(
        referenciaFavorito,
        (documento) => {
        setEsFavorito(documento.exists());
        setComprobando(false);
        },
        (error) => {
        console.error(
            "Error al comprobar favorito:",
            error
        );

        setComprobando(false);
        }
    );

    return cancelarEscucha;
    }, [juego.id]);

    const cambiarFavorito = async () => {
    const usuario = auth.currentUser;

    if (!usuario) {
        Alert.alert(
        "Sesión requerida",
        "Debes iniciar sesión para guardar favoritos."
        );

        return;
    }

    try {
        setGuardando(true);

        const referenciaFavorito = doc(
        db,
        "usuarios",
        usuario.uid,
        "favoritos",
        juego.id
        );

        if (esFavorito) {
        await deleteDoc(referenciaFavorito);

        Alert.alert(
            "Favoritos",
            `${juego.titulo} fue eliminado de favoritos.`
        );
        } else {
        await setDoc(referenciaFavorito, {
            id: juego.id,
            titulo: juego.titulo,
            genero: juego.genero,
            calificacion: juego.calificacion,
            descripcion: juego.descripcion,
            imagen: juego.imagen,
            fechaAgregado: serverTimestamp(),
        });

        Alert.alert(
            "Favoritos",
            `${juego.titulo} fue agregado correctamente.`
        );
        }
    } catch (error) {
        console.error(
        "Error al modificar favorito:",
        error
        );

        Alert.alert(
        "Error",
        "No se pudo actualizar el videojuego favorito."
        );
    } finally {
        setGuardando(false);
    }
    };

    return (
    <SafeAreaView style={styles.contenedor}>
        <ScrollView
        showsVerticalScrollIndicator={false}
        >
        <Image
            source={{ uri: juego.imagen }}
            style={styles.imagen}
        />

        <View style={styles.informacion}>
            <Text style={styles.titulo}>
            {juego.titulo}
            </Text>

            <Text style={styles.genero}>
            {juego.genero}
            </Text>

            <Text style={styles.calificacion}>
            Calificación: ⭐ {juego.calificacion}
            </Text>

            <Text style={styles.subtitulo}>
            Descripción
            </Text>

            <Text style={styles.descripcion}>
            {juego.descripcion}
            </Text>

            <TouchableOpacity
            style={styles.botonJugar}
            onPress={() =>
                Alert.alert(
                juego.titulo,
                "Esta función representa el acceso al videojuego seleccionado."
                )
            }
            >
            <Text style={styles.textoBoton}>
                Jugar
            </Text>
            </TouchableOpacity>

            <TouchableOpacity
            style={[
                styles.botonFavorito,
                esFavorito &&
                styles.botonEliminarFavorito,
                (guardando || comprobando) &&
                styles.botonDeshabilitado,
            ]}
            onPress={cambiarFavorito}
            disabled={guardando || comprobando}
            >
            {guardando || comprobando ? (
                <ActivityIndicator color="#ffffff" />
            ) : (
                <Text style={styles.textoBoton}>
                {esFavorito
                    ? "Eliminar de favoritos"
                    : "Agregar a favoritos"}
                </Text>
            )}
            </TouchableOpacity>

            <TouchableOpacity
            style={styles.botonRegresar}
            onPress={() => navigation.goBack()}
            >
            <Text style={styles.textoRegresar}>
                Regresar al catálogo
            </Text>
            </TouchableOpacity>
        </View>
        </ScrollView>
    </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
    flex: 1,
    backgroundColor: "#10131a",
    },

    imagen: {
    width: "100%",
    height: 280,
    },

    informacion: {
    padding: 22,
    },

    titulo: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "bold",
    },

    genero: {
    color: "#6ca8ff",
    fontSize: 18,
    marginTop: 8,
    },

    calificacion: {
    color: "#f5c451",
    fontSize: 17,
    marginTop: 10,
    },

    subtitulo: {
    color: "#ffffff",
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 25,
    },

    descripcion: {
    color: "#c6cad2",
    fontSize: 17,
    lineHeight: 25,
    marginTop: 10,
    },

    botonJugar: {
    backgroundColor: "#3478f6",
    borderRadius: 10,
    minHeight: 52,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 28,
    },

    botonFavorito: {
    backgroundColor: "#db8b18",
    borderRadius: 10,
    minHeight: 52,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
    },

    botonEliminarFavorito: {
    backgroundColor: "#c94c4c",
    },

    botonDeshabilitado: {
    opacity: 0.6,
    },

    botonRegresar: {
    borderWidth: 1,
    borderColor: "#6ca8ff",
    borderRadius: 10,
    minHeight: 52,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
    },

    textoBoton: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "bold",
    },

    textoRegresar: {
    color: "#6ca8ff",
    fontSize: 16,
    fontWeight: "bold",
    } ,
});