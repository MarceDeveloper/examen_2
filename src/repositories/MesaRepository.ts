import { Mesa } from '../entities/Mesa';
import { IMesaRepository } from './IMesaRepository';

export class MesaRepository implements IMesaRepository {
    private mesas: Mesa[] = [];

    getAll(): Mesa[] {
        return this.mesas;
    }

    getById(id: number): Mesa | undefined {
        return this.mesas.find(m => m.id === id);
    }

    add(mesa: Mesa): void {
        this.mesas.push(mesa);
    }

    update(mesa: Mesa): void {
        const index = this.mesas.findIndex(m => m.id === mesa.id);
        if (index !== -1) {
            this.mesas[index] = mesa;
        }
    }

    delete(id: number): void {
        this.mesas = this.mesas.filter(m => m.id !== id);
    }
}