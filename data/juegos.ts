export interface Juego {
    id: string;
    titulo: string;
    genero: string;
    calificacion: number;
    descripcion: string;
    imagen: string;
}

export const juegos: Juego[] = [
    {
    id: "1",
    titulo: "Caza Insectos",
    genero: "Arcade",
    calificacion: 4.8,
    descripcion:
        "Atrapa la mayor cantidad de insectos antes de que termine el tiempo.",
    imagen: "https://picsum.photos/seed/insectos/800/500",
    },
    {
    id: "2",
    titulo: "Batalla Espacial",
    genero: "Acción",
    calificacion: 4.5,
    descripcion:
        "Defiende la galaxia y destruye las naves enemigas en una batalla espacial.",
    imagen: "https://picsum.photos/seed/espacio/800/500",
    },
    {
    id: "3",
    titulo: "Carrera Extrema",
    genero: "Carreras",
    calificacion: 4.3,
    descripcion:
        "Compite en diferentes pistas y consigue llegar primero a la meta.",
    imagen: "https://picsum.photos/seed/carrera/800/500",
    },
    {
    id: "4",
    titulo: "Defensa Zombie",
    genero: "Supervivencia",
    calificacion: 4.6,
    descripcion:
        "Protege tu refugio y sobrevive a diferentes oleadas de zombis.",
    imagen: "https://picsum.photos/seed/zombie/800/500",
    },
    {
    id: "5",
    titulo: "Fútbol Estelar",
    genero: "Deportes",
    calificacion: 4.2,
    descripcion:
        "Forma tu equipo, juega partidos y conviértete en campeón del torneo.",
    imagen: "https://picsum.photos/seed/futbol/800/500",
    },
    {
    id: "6",
    titulo: "Reino Mágico",
    genero: "Aventura",
    calificacion: 4.7,
    descripcion:
        "Explora un reino fantástico, completa misiones y derrota a tus enemigos.",
    imagen: "https://picsum.photos/seed/magia/800/500",
    },
];