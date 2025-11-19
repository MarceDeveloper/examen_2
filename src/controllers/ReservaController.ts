import { Reserva } from '../entities/Reserva';
import { ReservaService } from '../services/ReservaService';

export class ReservaController {
    constructor(private reservaService: ReservaService) {}

    crearReserva(id: number, idMesa: number, cliente: string, fecha: string, hora: string): string {
        const reserva = new Reserva(id, idMesa, cliente, fecha, hora);
        const success = this.reservaService.crearReserva(reserva);
        return success ? 'Reserva creada exitosamente' : 'No se pudo crear la reserva';
    }

    listarReservas(): void {
        const reservas = this.reservaService.listarReservas();
        console.log('Reservas:');
        reservas.forEach(r => {
            console.log(`ID: ${r.reserva.id}, Cliente: ${r.reserva.cliente}, Fecha: ${r.reserva.fecha}, Hora: ${r.reserva.hora}, Mesa ID: ${r.mesa.id}, Capacidad: ${r.mesa.capacidad}`);
        });
    }

    verificarDisponibilidad(idMesa: number, fecha: string, hora: string): string {
        const disponible = this.reservaService.mesaDisponible(idMesa, fecha, hora);
        return disponible ? 'Mesa disponible' : 'Mesa no disponible';
    }
}