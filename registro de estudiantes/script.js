import { registrarEstudiante, mostrarEstudiantes, cargarDatosIniciales } from "./controllers/studentController.js";

const formulario = document.getElementById("formulario");

window.addEventListener("DOMContentLoaded", () => {
    cargarDatosIniciales();
    mostrarEstudiantes();
});

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const datos = {
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        documento: document.getElementById("documento").value,
        telefono: document.getElementById("telefono").value,
        password: document.getElementById("password").value
    };

    registrarEstudiante(datos);
    formulario.reset();
    mostrarEstudiantes();
});

import { guardarEstudiante, obtenerEstudiantes } from "../services/storage.js";
import { Student } from "../models/Student.js";
import { obtenerProfesor, obtenerMaterias } from "../data/teachers.js";

export function registrarEstudiante(datos) {
    const profesor = obtenerProfesor();
    const materias = obtenerMaterias();

    const estudiante = new Student(
        datos.nombre,
        datos.apellido,
        datos.documento,
        datos.telefono,
        datos.password,
        profesor,
        materias
    );

    guardarEstudiante(estudiante);
    alert(`✅ ${datos.nombre} fue registrado.\nProfesor: ${profesor}\nMaterias: ${materias.join(", ")}`);
}

export function mostrarEstudiantes() {
    const estudiantes = obtenerEstudiantes();
    const tbody = document.querySelector("#tabla tbody");
    tbody.innerHTML = "";

    estudiantes.forEach(e => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
    <td>${e.nombre} ${e.apellido}</td>
    <td>${e.documento}</td>
    <td>${e.profesor}</td>
    <td>${e.materias.join(", ")}</td>
    `;
        tbody.appendChild(fila);
    });
}

export function cargarDatosIniciales() {
    const yaHay = obtenerEstudiantes();
    if (yaHay.length > 0) return;

    const base = [
        { nombre: "Luis", apellido: "Martínez", documento: "1001", telefono: "3001111111", password: "luis123" },
        { nombre: "Ana", apellido: "Pérez", documento: "1002", telefono: "3002222222", password: "ana123" },
        { nombre: "Carlos", apellido: "López", documento: "1003", telefono: "3003333333", password: "carlos123" },
        { nombre: "María", apellido: "García", documento: "1004", telefono: "3004444444", password: "maria123" },
        { nombre: "José", apellido: "Ramírez", documento: "1005", telefono: "3005555555", password: "jose123" }
    ];

    base.forEach(est => {
        const profesor = obtenerProfesor();
        const materias = obtenerMaterias();
        const nuevo = new Student(
            est.nombre,
            est.apellido,
            est.documento,
            est.telefono,
            est.password,
            profesor,
            materias
        );
        guardarEstudiante(nuevo);
    });
}