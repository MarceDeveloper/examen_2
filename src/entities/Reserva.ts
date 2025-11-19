export class Reserva {
    constructor(
        public id: number,
        public idMesa: number,
        public cliente: string,
        public fecha: string, // e.g., '2023-10-01'
        public hora: string   // e.g., '18:00'
    ) {}
}