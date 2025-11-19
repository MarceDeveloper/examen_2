import { Mesa } from './entities/Mesa';
import { Reserva } from './entities/Reserva';
import { MesaRepository } from './repositories/MesaRepository';
import { ReservaRepository } from './repositories/ReservaRepository';
import { ReservaService } from './services/ReservaService';
import { ReservaController } from './controllers/ReservaController';

// Initialize repositories
const mesaRepo = new MesaRepository();
const reservaRepo = new ReservaRepository();

// Initialize service
const reservaService = new ReservaService(reservaRepo, mesaRepo);

// Initialize controller
const reservaController = new ReservaController(reservaService);

// Add some sample tables
mesaRepo.add(new Mesa(1, 4, 'disponible'));
mesaRepo.add(new Mesa(2, 6, 'disponible'));
mesaRepo.add(new Mesa(3, 2, 'disponible'));

// Demonstrate functionality
console.log('=== Sistema de Reservas de Mesas ===\n');

// Create a reservation
console.log('Creando reserva...');
const result1 = reservaController.crearReserva(1, 1, 'Juan Perez', '2023-10-01', '18:00');
console.log(result1);

// Try to create another at same time
console.log('\nIntentando crear otra reserva en la misma mesa y hora...');
const result2 = reservaController.crearReserva(2, 1, 'Maria Lopez', '2023-10-01', '18:00');
console.log(result2);

// Check availability
console.log('\nVerificando disponibilidad de mesa 1 para 2023-10-01 19:00...');
const avail = reservaController.verificarDisponibilidad(1, '2023-10-01', '19:00');
console.log(avail);

// List reservations
console.log('\nListando reservas...');
reservaController.listarReservas();