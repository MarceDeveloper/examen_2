import { Reserva } from '../entities/Reserva';

export interface IReservaRepository {
    getAll(): Reserva[];
    getById(id: number): Reserva | undefined;
    add(reserva: Reserva): void;
    update(reserva: Reserva): void;
    delete(id: number): void;
    getByMesaAndFechaHora(idMesa: number, fecha: string, hora: string): Reserva | undefined;
}