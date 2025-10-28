export class Student {
    constructor(nombre, apellido, documento, telefono, password, profesor, materias) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.documento = documento;
        this.telefono = telefono;
        this.password = password;
        this.profesor = profesor;
        this.materias = materias;
        this.fechaRegistro = new Date().toLocaleDateString();
    }
}