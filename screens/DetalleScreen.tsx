import React from "react";
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function DetalleScreen({ route, navigation }: any) {
    const { juego } = route.params;

    return (
    <SafeAreaView style={styles.contenedor}>
        <ScrollView>
        <Image source={{ uri: juego.imagen }} style={styles.imagen} />

        <View style={styles.informacion}>
            <Text style={styles.titulo}>{juego.titulo}</Text>

            <Text style={styles.genero}>{juego.genero}</Text>

            <Text style={styles.calificacion}>
            Calificación: ⭐ {juego.calificacion}
            </Text>

            <Text style={styles.subtitulo}>Descripción</Text>

            <Text style={styles.descripcion}>{juego.descripcion}</Text>

            <TouchableOpacity
            style={styles.botonJugar}
            onPress={() =>
                Alert.alert(
                juego.titulo,
                "La pantalla visual del juego se abriría desde este botón."
                )
            }
            >
            <Text style={styles.textoBoton}>Jugar</Text>
            </TouchableOpacity>

            <TouchableOpacity
            style={styles.botonFavorito}
            onPress={() =>
                Alert.alert(
                "Favoritos",
                `${juego.titulo} fue agregado a favoritos.`
                )
            }
            >
            <Text style={styles.textoBoton}>Agregar a favoritos</Text>
            </TouchableOpacity>

            <TouchableOpacity
            style={styles.botonRegresar}
            onPress={() => navigation.goBack()}
            >
            <Text style={styles.textoRegresar}>Regresar al catálogo</Text>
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
    padding: 15,
    marginTop: 28,
    alignItems: "center",
    },

    botonFavorito: {
    backgroundColor: "#db8b18",
    borderRadius: 10,
    padding: 15,
    marginTop: 12,
    alignItems: "center",
    },

    botonRegresar: {
    borderWidth: 1,
    borderColor: "#6ca8ff",
    borderRadius: 10,
    padding: 15,
    marginTop: 12,
    alignItems: "center",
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
    },
});