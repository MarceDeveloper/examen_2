import { Reserva } from '../entities/Reserva';
import { IReservaRepository } from './IReservaRepository';

export class ReservaRepository implements IReservaRepository {
    private reservas: Reserva[] = [];

    getAll(): Reserva[] {
        return this.reservas;
    }

    getById(id: number): Reserva | undefined {
        return this.reservas.find(r => r.id === id);
    }

    add(reserva: Reserva): void {
        this.reservas.push(reserva);
    }

    update(reserva: Reserva): void {
        const index = this.reservas.findIndex(r => r.id === reserva.id);
        if (index !== -1) {
            this.reservas[index] = reserva;
        }
    }

    delete(id: number): void {
        this.reservas = this.reservas.filter(r => r.id !== id);
    }

    getByMesaAndFechaHora(idMesa: number, fecha: string, hora: string): Reserva | undefined {
        return this.reservas.find(r => r.idMesa === idMesa && r.fecha === fecha && r.hora === hora);
    }
}