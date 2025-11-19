import { Reserva } from '../entities/Reserva';
import { Mesa } from '../entities/Mesa';
import { IReservaRepository } from '../repositories/IReservaRepository';
import { IMesaRepository } from '../repositories/IMesaRepository';

export class ReservaService {
    constructor(
        private reservaRepo: IReservaRepository,
        private mesaRepo: IMesaRepository
    ) {}

    crearReserva(reserva: Reserva): boolean {
        // Check if table exists and is available
        const mesa = this.mesaRepo.getById(reserva.idMesa);
        if (!mesa || mesa.estado !== 'disponible') {
            return false;
        }
        // Check if table is already reserved at that time
        const existing = this.reservaRepo.getByMesaAndFechaHora(reserva.idMesa, reserva.fecha, reserva.hora);
        if (existing) {
            return false;
        }
        this.reservaRepo.add(reserva);
        return true;
    }

    listarReservas(): { reserva: Reserva; mesa: Mesa }[] {
        const reservas = this.reservaRepo.getAll();
        return reservas.map(r => {
            const mesa = this.mesaRepo.getById(r.idMesa);
            return { reserva: r, mesa: mesa! }; // Assume mesa exists
        });
    }

    mesaDisponible(idMesa: number, fecha: string, hora: string): boolean {
        const mesa = this.mesaRepo.getById(idMesa);
        if (!mesa || mesa.estado !== 'disponible') {
            return false;
        }
        const reserva = this.reservaRepo.getByMesaAndFechaHora(idMesa, fecha, hora);
        return !reserva;
    }
}