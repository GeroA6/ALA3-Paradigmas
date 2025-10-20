import promptSync from 'prompt-sync';
import { Tarea } from "./Tarea";
import { interfaceTarea } from "./InterfazTarea";
import { gestorTareas, interfaceGestorTarea } from "./gestorTareas";

// Inicializa el prompt para poder recibir entradas del usuario desde la consola.
const prompt = promptSync();

// Crea una instancia del gestor de tareas que se usará en toda la aplicación.
const miGestorTareas: interfaceGestorTarea = new (gestorTareas as any)();

/**
 * Muestra un menú para editar una tarea existente.
 * Permite al usuario modificar la descripción, el estado y la dificultad.
 * Si el usuario presiona Enter sin escribir nada, el valor actual se conserva.
 * @param tarea - La tarea que se va a editar.
 */
function menuEditar(tarea: interfaceTarea) {
    
    console.log("\n -- Editando tarea: " + tarea.titulo + " --");
    console.log("\n -- Si no desea cambiar un valor, presione Enter --");

    // Se usa 'as any' para poder llamar a los métodos del prototipo de Tarea.
    const tareaAux = (tarea as any);

    // Edición de la descripción
    const descripcion = prompt(" -- Descripción: " + tarea.descripcion + " -- ");
    tareaAux.editarTarea(descripcion);
    
    // Bucle para editar el estado, valida la entrada del usuario.
    while (true){
        const estado = prompt(" -- Estado ([P]endiente /[E]n Curso /[T]erminada /[C]ancelada) → " + tarea.estado + " ← --")?.toLocaleUpperCase();
        if (estado === ""){
            break;
        }
        if (estado === "P" || estado === "E" || estado === "T" || estado === "C") {
            switch (estado) {
                case "P":
                    tareaAux.editarEstado("Pendiente");                    
                    break;
                case "E":
                    tareaAux.editarEstado("En curso");
                    break;
                case "T":
                    tareaAux.editarEstado("Terminada");
                    break;
                case "C":
                    tareaAux.editarEstado("Cancelada");
                    break;
                }
            break; // Salir del bucle de estado si la edición fue exitosa
        } else {
            console.log("Ingrese un valor valido: (P, E, T, C) o deja en blanco.")
        }
    }
    
    // Bucle para editar la dificultad, valida que sea un número entre 1 y 3.
    while (true) {
        const dificultad = prompt(" -- Dificultad ([1]/[2]/[3]) → " + tarea.dificultad + " ← -- ");
        if (dificultad === "" || dificultad === null){
            break;
        }
        const dificultadNum = parseInt(dificultad, 10);
        if (!isNaN(dificultadNum) && dificultadNum >= 1 && dificultadNum <= 3) {
            tareaAux.editarDificultad(dificultadNum);
            break;
        } else {
            console.log("Ingrese un valor válido: (1, 2, 3) o deje en blanco.");
        }
    }
    console.log("--→ ¡Tarea actualizada con éxito! ←--");
};

/**
 * Muestra un formulario para agregar una nueva tarea.
 * Solicita al usuario título, descripción, estado y dificultad.
 * Luego, crea la tarea y la agrega al gestor.
 */
function menuAgregarTarea(){
    console.log("--→ Creando Nueva Tarea ←--");
    const titulo = prompt("→ Titulo: ");
    const descripcion = prompt("→ Descripción: ");
    let estado = "Pendiente";
    let estadoDefoult = false;
    // Bucle para asegurar que el estado ingresado sea válido.
    while (!estadoDefoult) {
        const estadoElegido = prompt("→ Estado: ([P]endiente /[E]n Curso /[T]erminada /[C]ancelada): ")?.toLocaleUpperCase();
        switch (estadoElegido) {
            case "P":
                estado = "Pendiente";
                estadoDefoult = true;
                break;
            case "E":
                estado = "En curso";
                estadoDefoult = true;
                break;
            case "T":
                estado = "Terminada";
                estadoDefoult = true;
                break;
            case "C":
                estado = "Cancelada";
                estadoDefoult = true;
                break;
            case "":
                estado = "Pendiente";
                estadoDefoult = true;
                break;
            default:
                console.log("¡Valor invalido. ([P]endiente /[E]n Curso /[T]erminada /[C]ancelada) o deje en blanco!")
        }
    }
    
    let dificultad: number;
    // Bucle para asegurar que la dificultad ingresada sea válida.
    while (true) {
        const inputDificultad = prompt("→ Dificultad (1-3) [Default: 1]: ");
        if (inputDificultad === null || inputDificultad === "") {
            dificultad = 1;
            break;
        }
        const dificultadNum = parseInt(inputDificultad);
        if (dificultadNum >= 1 && dificultadNum <= 3) {
            dificultad = dificultadNum;
            break;
        }
        console.log("¡Valor inválido. Ingrese un número entre 1 y 3 o deje en blanco!.");
    }

    // Crea una nueva instancia de Tarea y la agrega al gestor.
    const nuevaTarea: interfaceTarea = new (Tarea as any)(titulo, descripcion, estado, dificultad, null);
    miGestorTareas.agregarTarea(nuevaTarea);
    console.log("--→ ¡Tarea creada con éxito! ←--");
}

/**
 * Muestra una lista de tareas según un filtro específico.
 * Las tareas se numeran para que el usuario pueda seleccionar una.
 * Al seleccionar una, muestra sus detalles y ofrece la opción de editarla.
 * @param filtro - Cadena que representa el estado a filtrar ("Pendiente", "En curso", etc.).
 *                 Si es "Todas", muestra todas las tareas.
 */
function menuMostrar(filtro: string){
    const indices = miGestorTareas.mostrarTareasFiltro(filtro);

    if (indices.length === 0 || indices == null){
        console.log("\n→ ¡No se han guardado tareas con ese filtro! ←")
        return;
    }

    console.log("--→ Tareas (" + filtro + ") ←--");
    // Itera sobre los índices de las tareas filtradas para mostrarlas.
    for (let i = 0; i < indices.length; i++){
        const indiceReal = indices[i];
        const tareaAux = miGestorTareas.obtenerTareaIndice(indiceReal);
        if (tareaAux) {
            console.log("[" + (i + 1) + "] → Titulo: " + tareaAux.titulo + " → Estado: " + tareaAux.estado)
        }
    }

    // Pide al usuario que elija una tarea para verla en detalle.
    const elegida = parseInt(prompt("\nElija una tarea para ver sus talles o '0' para volver"));

    // Si la elección es válida, muestra los detalles y pregunta si desea editar.
    if (elegida > 0 && elegida <= indices.length ){
        const indiceReal = indices[elegida - 1];
        const tareaElegida = miGestorTareas.obtenerTareaIndice(indiceReal);
        if (tareaElegida) {
            console.log("\n--→ Detalles de la Tarea ←--");
            console.log("  Título: " + tareaElegida.titulo);
            console.log("  Descripción: " + tareaElegida.descripcion);
            console.log("  Estado: " + tareaElegida.estado);
            console.log("  Dificultad: " + (tareaElegida as any).establecerDificultad());
            const editar = prompt("¿Desea editar esta tarea? (S/N): ")?.toUpperCase();
            if (editar === 'S') {
                menuEditar(tareaElegida);
            }
        }
    }
}

/**
 * Permite al usuario buscar tareas por una palabra clave en su título.
 * Muestra los resultados y, al igual que `menuMostrar`, permite ver detalles y editar.
 */
function menuBuscar(){
    const clave = prompt("\nIntroduce un término para buscar por título: ");
    // Si la clave está vacía, no hace nada y vuelve al menú.
    if (!clave) return;

    // La constante 'indices' guarda un array con los índices de las tareas que coinciden con la búsqueda.
    const indices = miGestorTareas.buscarTareaTitulo(clave);

    // Si no se encuentran tareas, informa al usuario.
    if (indices.length === 0) {
        console.log("\nNo se encontraron tareas.");
        return;
    }

    console.log("\n--- Tareas Encontradas ---");
    // Bucle para mostrar las tareas encontradas.
    for (let i = 0; i < indices.length; i++) {
        // Guarda el índice real de la tarea en el gestor.
        const indiceGlobal = indices[i];
        // Guarda la tarea obtenida por su índice.
        const tarea = miGestorTareas.obtenerTareaIndice(indiceGlobal);
        if (tarea) {
            console.log(`[${i + 1}] ${tarea.titulo} - [${tarea.estado}]`);
        }
    }

    // 'seleccion' guarda la elección del usuario para ver detalles de una tarea.
    const seleccion = parseInt(prompt("\nElige una tarea para ver sus detalles (0 para volver): "));
    if (seleccion > 0 && seleccion <= indices.length) {
        const indiceGlobal = indices[seleccion - 1];
        const tarea = miGestorTareas.obtenerTareaIndice(indiceGlobal);
        if (tarea) {
            console.log("\n--→ Detalles de la Tarea ←--");
            console.log("  Título: " + tarea.titulo);
            console.log("  Descripción: " + tarea.descripcion);
            console.log("  Estado: " + tarea.estado);
            console.log("  Dificultad: " + (tarea as any).establecerDificultad());
            const editar = prompt("¿Desea editar esta tarea? (S/N): ")?.toUpperCase();
            if (editar === 'S') {
                menuEditar(tarea);
            }
        }
    }
}

/**
 * Muestra un submenú para que el usuario elija cómo quiere filtrar las tareas
 * antes de mostrarlas. Llama a `menuMostrar` con el filtro seleccionado.
 */
function menuVerTareas() {
    let filtro = "Todas";
    let filtroDefinido = false;
    while (!filtroDefinido) {
        console.log("\n--→ Filtros de Tareas ←--");
        console.log("[1] Todas");
        console.log("[2] Pendientes");
        console.log("[3] En curso");
        console.log("[4] Terminadas");
        console.log("[5] Canceladas");
        console.log("[0] Volver");
        const opcionFiltro = prompt(">> ");

        switch (opcionFiltro) {
            case "1":
                filtro = "Todas";
                filtroDefinido = true;
                break;
            case "2":
                filtro = "Pendiente";
                filtroDefinido = true;
                break;
            case "3":
                filtro = "En curso";
                filtroDefinido = true;
                break;
            case "4":
                filtro = "Terminada";
                filtroDefinido = true;
                break;
            case "5":
                filtro = "Cancelada";
                filtroDefinido = true;
                break;
            case "0":
                return; // Volver al menú principal
            default:
                console.log("⚠️ Opción inválida");
        }
    }
    menuMostrar(filtro);
}

/**
 * Función principal que ejecuta el bucle del menú principal de la aplicación.
 * Se encarga de mostrar las opciones, recibir la entrada del usuario y
 * dirigir el flujo del programa a la función correspondiente.
 */
function main(){
    let opcion = -1;
    // El bucle se ejecuta mientras la opción no sea 0 (Salir).
    while (opcion !== 0) {
        console.log("\n --- Menú de tareas ---");
        console.log("[1] Ver mis tareas (con filtro).");
        console.log("[2] Buscar una tarea.");
        console.log("[3] Agregar una tarea.");
        console.log("[0] Salir.");

        // Lee la opción del usuario y la convierte a número.
        const input = prompt(">> ");
        opcion = input ? parseInt(input, 10) : -1;

        switch(opcion) {
            case 1:
                menuVerTareas();
                break;
            case 2:
                menuBuscar();
                break;
            case 3:
                menuAgregarTarea();
                break;
            case 0:
                console.log("...Saliendo del programa...");
                break;
            default:
                console.log("¡Opción inválida!");
        }

    }
}

// Inicia la aplicación.
main();
