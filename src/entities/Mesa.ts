export class Mesa {
    constructor(
        public id: number,
        public capacidad: number,
        public estado: string // e.g., 'disponible', 'ocupada'
    ) {}
}