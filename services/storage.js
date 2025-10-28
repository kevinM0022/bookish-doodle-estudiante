export function guardarEstudiante(estudiante) {
    let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];
    estudiantes.push(estudiante);
    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));
}

export function obtenerEstudiantes() {
    return JSON.parse(localStorage.getItem("estudiantes")) || [];
}