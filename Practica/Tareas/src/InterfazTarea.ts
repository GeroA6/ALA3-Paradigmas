interface interfaceTarea {
    titulo: string;
    descripcion: string;
    estado: string;
    dificultad: number;
    vencimiento: Date | null;
    fechaCreacion: Date;
    fechaModificacion: Date;
}

export { interfaceTarea };
