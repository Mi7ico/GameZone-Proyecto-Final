import React from "react";
import {
    View,
    Text,
    FlatList,
    Image,
    StyleSheet,
    TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { juegos, Juego } from "../data/juegos";

export default function FavoritosScreen({ navigation }: any) {
    const juegosFavoritos = juegos.slice(0, 3);

    const mostrarFavorito = ({ item }: { item: Juego }) => (
    <TouchableOpacity
        style={styles.tarjeta}
        onPress={() => navigation.navigate("Detalle", { juego: item })}
    >
        <Image source={{ uri: item.imagen }} style={styles.imagen} />

        <View style={styles.informacion}>
        <Text style={styles.tituloJuego}>{item.titulo}</Text>
        <Text style={styles.genero}>{item.genero}</Text>
        <Text style={styles.calificacion}>⭐ {item.calificacion}</Text>
        </View>
    </TouchableOpacity>
    );

    return (
    <SafeAreaView style={styles.contenedor}>
        <View style={styles.encabezado}>
        <Text style={styles.titulo}>Mis favoritos</Text>
        <Text style={styles.subtitulo}>
            Videojuegos guardados por el usuario
        </Text>
        </View>

        <FlatList
        data={juegosFavoritos}
        renderItem={mostrarFavorito}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        />

        <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate("Inicio")}
        >
        <Text style={styles.textoBoton}>Volver al catálogo</Text>
        </TouchableOpacity>
    </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
    flex: 1,
    backgroundColor: "#10131a",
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
    paddingBottom: 15,
    },

    tarjeta: {
    backgroundColor: "#1b202b",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    flexDirection: "row",
    },

    imagen: {
    width: 125,
    height: 125,
    },

    informacion: {
    flex: 1,
    padding: 14,
    justifyContent: "center",
    },

    tituloJuego: {
    color: "#ffffff",
    fontSize: 19,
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

    boton: {
    backgroundColor: "#3478f6",
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 18,
    borderRadius: 10,
    alignItems: "center",
    },

    textoBoton: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
    },
});