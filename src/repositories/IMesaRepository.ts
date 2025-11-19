import { Mesa } from '../entities/Mesa';

export interface IMesaRepository {
    getAll(): Mesa[];
    getById(id: number): Mesa | undefined;
    add(mesa: Mesa): void;
    update(mesa: Mesa): void;
    delete(id: number): void;
}