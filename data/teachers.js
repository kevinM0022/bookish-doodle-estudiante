const profesores = ["Laura Jiménez", "Carlos Gómez", "Ana Ruiz", "Pedro Herrera", "María López"];

const materiasDisponibles = [
    "Matemáticas",
    "Inglés",
    "Geografía",
    "Historia",
    "Biología",
    "Física",
    "Química",
    "Arte",
    "Música",
    "Tecnología"
];

export function obtenerProfesor() {
    const i = Math.floor(Math.random() * profesores.length);
    return profesores[i];
}

export function obtenerMaterias() {
    const materias = [...materiasDisponibles];
    const seleccionadas = [];
    while (seleccionadas.length < 2) {
        const i = Math.floor(Math.random() * materias.length);
        seleccionadas.push(materias.splice(i, 1)[0]);
    }
    return seleccionadas;
}