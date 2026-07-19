import React from "react";
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { juegos, Juego } from "../data/juegos";

export default function InicioScreen({ navigation }: any) {
    const mostrarJuego = ({ item }: { item: Juego }) => {
    return (
        <TouchableOpacity
        style={styles.tarjeta}
        onPress={() => navigation.navigate("Detalle", { juego: item })}
        >
        <Image source={{ uri: item.imagen }} style={styles.imagen} />

        <View style={styles.informacion}>
            <Text style={styles.tituloJuego}>{item.titulo}</Text>

            <Text style={styles.genero}>{item.genero}</Text>

            <Text style={styles.calificacion}>
            Calificación: ⭐ {item.calificacion}
            </Text>

            <Text style={styles.descripcion} numberOfLines={2}>
            {item.descripcion}
            </Text>
        </View>
        </TouchableOpacity>
    );
    };

    return (
    <SafeAreaView style={styles.contenedor}>
        <View style={styles.encabezado}>
        <View style={styles.titulos}>
            <Text style={styles.titulo}>GameZone</Text>

            <Text style={styles.subtitulo}>
            Catálogo de videojuegos
            </Text>
        </View>

        <View style={styles.menu}>
            <TouchableOpacity
            style={styles.botonMenu}
            onPress={() => navigation.navigate("Favoritos")}
            >
            <Text style={styles.iconoMenu}>❤️</Text>
            </TouchableOpacity>

            <TouchableOpacity
            style={styles.botonMenu}
            onPress={() => navigation.navigate("Perfil")}
            >
            <Text style={styles.iconoMenu}>👤</Text>
            </TouchableOpacity>
        </View>
        </View>

        <FlatList
        data={juegos}
        renderItem={mostrarJuego}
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

    encabezado: {
    paddingTop: 10,
    paddingHorizontal: 20,
    paddingBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    },

    titulos: {
    flex: 1,
    },

    titulo: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "bold",
    },

    subtitulo: {
    color: "#aab0bd",
    fontSize: 16,
    marginTop: 4,
    },

    menu: {
    flexDirection: "row",
    marginLeft: 10,
    },

    botonMenu: {
    backgroundColor: "#1b202b",
    width: 45,
    height: 45,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
    },

    iconoMenu: {
    fontSize: 20,
    },

    lista: {
    paddingHorizontal: 15,
    paddingBottom: 25,
    },

    tarjeta: {
    backgroundColor: "#1b202b",
    borderRadius: 12,
    marginBottom: 18,
    overflow: "hidden",

    elevation: 5,

    shadowColor: "#000000",
    shadowOffset: {
        width: 0,
        height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    },

    imagen: {
    width: "100%",
    height: 180,
    },

    informacion: {
    padding: 15,
    },

    tituloJuego: {
    color: "#ffffff",
    fontSize: 21,
    fontWeight: "bold",
    },

    genero: {
    color: "#6ca8ff",
    fontSize: 15,
    marginTop: 5,
    },

    calificacion: {
    color: "#f5c451",
    fontSize: 14,
    marginTop: 7,
    },

    descripcion: {
    color: "#c6cad2",
    fontSize: 14,
    marginTop: 8,
    lineHeight: 20,
    },
});