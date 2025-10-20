import { interfaceTarea } from "./InterfazTarea";

/**
 * Función constructora para crear objetos de tipo Tarea.
 * @param this - El contexto de la tarea, conforme a la interfaceTarea.
 * @param titulo - El título de la tarea.
 * @param descripcion - La descripción detallada de la tarea.
 * @param estado - El estado actual de la tarea (ej. "Pendiente", "En curso").
 * @param dificultad - Un número que representa la dificultad (1-3).
 * @param vencimiento - La fecha de vencimiento de la tarea (opcional).
 */
function Tarea(this: interfaceTarea, titulo: string, descripcion: string, estado: string, dificultad: number, vencimiento: Date | null) {
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.estado = estado;
    this.dificultad = dificultad;
    this.vencimiento = vencimiento;
    this.fechaCreacion = new Date();
    this.fechaModificacion = new Date();
}
/**
 * Edita el título de la tarea. Si el nuevo título está vacío, mantiene el original.
 * @param this - El contexto de la tarea.
 * @param nuevoTitulo - El nuevo título para la tarea.
 */
(Tarea as any).prototype.editarTitulo = function(this: interfaceTarea, nuevoTitulo: string){
    this.titulo = nuevoTitulo || this.titulo;
    this.fechaModificacion = new Date();
};

/**
 * Edita la descripción de la tarea. Si la nueva descripción está vacía, mantiene la original.
 * @param this - El contexto de la tarea.
 * @param nuevaDescripcion - La nueva descripción para la tarea.
 */
(Tarea as any).prototype.editarTarea = function(this: interfaceTarea, nuevaDescripcion: string){
    this.descripcion = nuevaDescripcion || this.descripcion;
    this.fechaModificacion = new Date();
};

/**
 * Edita el estado de la tarea. Si el nuevo estado está vacío, mantiene el original.
 * @param this - El contexto de la tarea.
 * @param nuevoEstado - El nuevo estado para la tarea.
 */
(Tarea as any).prototype.editarEstado = function(this: interfaceTarea, nuevoEstado: string){
    this.estado = nuevoEstado || this.estado;
    this.fechaModificacion = new Date();
};

/**
 * Edita la dificultad de la tarea. Si la nueva dificultad es inválida, mantiene la original.
 * @param this - El contexto de la tarea.
 * @param nuevaDificultad - La nueva dificultad para la tarea.
 */
(Tarea as any).prototype.editarDificultad = function(this: interfaceTarea, nuevaDificultad: number){
    this.dificultad = nuevaDificultad || this.dificultad;
    this.fechaModificacion = new Date();
};

/**
 * Edita la fecha de vencimiento de la tarea.
 * @param this - El contexto de la tarea.
 * @param nuevoVencimiento - La nueva fecha de vencimiento.
 */
(Tarea as any).prototype.editarVendimiento = function(this: interfaceTarea, nuevoVencimiento: Date | null){
    this.vencimiento = nuevoVencimiento || this.vencimiento;
    this.fechaModificacion = new Date();
};

/**
 * Devuelve una representación en texto de la dificultad de la tarea.
 * @param this - El contexto de la tarea.
 * @returns Una cadena de texto que describe la dificultad.
 */
(Tarea as any).prototype.establecerDificultad = function(this: interfaceTarea): string{
    switch (this.dificultad){
        case 1:
            return "🌕🌑🌑 (Fácil)";
            break;
        case 2:
            return "🌕🌕🌑 (Medio)";
            break;
        case 3: 
            return "🌕🌕🌕 (Difícil)";
            break;
        default:
            return "Valor no definido";
            break;
    }
};

//muestra los valores de la tarea
(Tarea as any).prototype.mostarDetalles = function(): string{
    console.log("---- Detalles de la Tarea ----");
    console.log("→ Titulo: " + this.titulo);
    console.log("→ Descripción: " + this.descripcion);
    console.log("→ Estado: " + this.estado);
    console.log("→ Dificultad: " + this.establecerDificultad());
    console.log("→ Vencimiento: " + this.vencimiento || "Sin asignar");
    console.log("→ Creacion: " + this.fechaCreacion);
    console.log("→ Ultima modificación: " + this.fechaModificacion);
    return "-----------☼-----------";
}

export {Tarea};