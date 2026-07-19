import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function PerfilScreen({ navigation }: any) {
    return (
    <SafeAreaView style={styles.contenedor}>
        <View style={styles.perfil}>
        <Image
            source={{
            uri: "https://picsum.photos/seed/usuario/300/300",
            }}
            style={styles.foto}
        />

        <Text style={styles.nombre}>Luis Burneo</Text>
        <Text style={styles.correo}>luis.burneo@email.com</Text>
        </View>

        <View style={styles.estadisticas}>
        <View style={styles.dato}>
            <Text style={styles.numero}>6</Text>
            <Text style={styles.etiqueta}>Juegos</Text>
        </View>

        <View style={styles.dato}>
            <Text style={styles.numero}>3</Text>
            <Text style={styles.etiqueta}>Favoritos</Text>
        </View>

        <View style={styles.dato}>
            <Text style={styles.numero}>12</Text>
            <Text style={styles.etiqueta}>Partidas</Text>
        </View>
        </View>

        <View style={styles.opciones}>
        <Text style={styles.tituloSeccion}>Configuración</Text>

        <View style={styles.opcion}>
            <Text style={styles.textoOpcion}>Notificaciones</Text>
            <Text style={styles.valor}>Activadas</Text>
        </View>

        <View style={styles.opcion}>
            <Text style={styles.textoOpcion}>Idioma</Text>
            <Text style={styles.valor}>Español</Text>
        </View>

        <View style={styles.opcion}>
            <Text style={styles.textoOpcion}>Tema</Text>
            <Text style={styles.valor}>Oscuro</Text>
        </View>
        </View>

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
    paddingHorizontal: 20,
    },

    perfil: {
    alignItems: "center",
    marginTop: 20,
    },

    foto: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: "#3478f6",
    },

    nombre: {
    color: "#ffffff",
    fontSize: 27,
    fontWeight: "bold",
    marginTop: 15,
    },

    correo: {
    color: "#aab0bd",
    fontSize: 16,
    marginTop: 5,
    },

    estadisticas: {
    flexDirection: "row",
    backgroundColor: "#1b202b",
    borderRadius: 12,
    marginTop: 25,
    paddingVertical: 18,
    justifyContent: "space-around",
    },

    dato: {
    alignItems: "center",
    },

    numero: {
    color: "#6ca8ff",
    fontSize: 24,
    fontWeight: "bold",
    },

    etiqueta: {
    color: "#c6cad2",
    fontSize: 14,
    marginTop: 4,
    },

    opciones: {
    marginTop: 25,
    },

    tituloSeccion: {
    color: "#ffffff",
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 10,
    },

    opcion: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1b202b",
    padding: 17,
    borderRadius: 9,
    marginBottom: 10,
    },

    textoOpcion: {
    color: "#ffffff",
    fontSize: 16,
    },

    valor: {
    color: "#6ca8ff",
    fontSize: 15,
    },

    boton: {
    backgroundColor: "#3478f6",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
    },

    textoBoton: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
    },
});