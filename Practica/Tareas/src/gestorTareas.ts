import { interfaceTarea } from "./InterfazTarea";

interface interfaceGestorTarea{

    tareas: interfaceTarea[];
    contador: number;
    agregarTarea(tarea: interfaceTarea):void;
    buscarTareaTitulo(titulo: string): number[];
    obtenerTareaIndice(indice: number): interfaceTarea;
    mostrarTareasFiltro(filtro: string): number[];
}

function gestorTareas(this: interfaceGestorTarea){
    this.tareas = [];
    this.contador = 0;
}

(gestorTareas as any).prototype.agregarTarea = function (this: interfaceGestorTarea, tarea: interfaceTarea): void {
    this.tareas[this.contador] = tarea;
    this.contador ++;
};

(gestorTareas as any).prototype.obtenerTareaIndice = function (this: interfaceGestorTarea, indice: number): interfaceTarea | null {
    if (indice >= 0 && indice < this.contador){
        return this.tareas[indice];
    }
    return null;
};

(gestorTareas as any).prototype.buscarTareaTitulo = function (this: interfaceGestorTarea, titulo: string): number[] { 
    let indicesEncontrados: number[] = [];
    let contardorIndice = 0;

    for (let i = 0; i < this.contador; i++){
        if(this.tareas[i].titulo.toLocaleLowerCase().includes(titulo.toLocaleLowerCase())){
            indicesEncontrados[contardorIndice] = i;
            contardorIndice++;
        }
    }
    return indicesEncontrados;
};

(gestorTareas as any).prototype.mostrarTareasFiltro = function (this: interfaceGestorTarea, filtro: string): number[] {
    let indicesFiltrados: number[] = [];
    let contardorIndice = 0;

    for (let i = 0; i < this.contador; i++){
        if (filtro === "Todas" || this.tareas[i].estado === filtro) {
            indicesFiltrados[contardorIndice] = i;
            contardorIndice++;
        }
    }
    return indicesFiltrados;
};

export {gestorTareas, interfaceGestorTarea};