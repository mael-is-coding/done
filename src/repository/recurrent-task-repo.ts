import { recurrentTaskTable } from '@/database/schema';
import DBProvider from '@/services/db-provider';
import BaseTask from '@/types/BaseTask';
import RecurrentTask from '@/types/RecurrentTask';
import { eq } from 'drizzle-orm/sqlite-core/expressions';
import BaseTaskRepo from "./base-task-repo";

const DB = await DBProvider.getInstance().get();

export default class RecurrentTaskRepo implements BaseTaskRepo<RecurrentTask> {
    static #instance: RecurrentTaskRepo | null = null;

    static getInstance(): RecurrentTaskRepo {
        if (!RecurrentTaskRepo.#instance) {
            RecurrentTaskRepo.#instance = new RecurrentTaskRepo();
        }

        return RecurrentTaskRepo.#instance;
    }
    
    async create(t: RecurrentTask): Promise<void> {
        DB.insert(recurrentTaskTable).values(t);
    }

    async read(id: number): Promise<RecurrentTask | null> {
        const res = await DB.select().from(recurrentTaskTable).where(eq(recurrentTaskTable.id, id));
        
        return (res.length == 0) ? null : res[0]; 
    }

    async readAll(): Promise<RecurrentTask[] | []> {
        const res = await DB.select().from(recurrentTaskTable);
        
        return (res.length == 0) ? [] : res; 
    }

    async update(properties: Partial<BaseTask>): Promise<void> {
        if (!properties.id) {
            throw new Error('UPDATE ERR: property "id" not provided, can\'t update.');
        }
        DB.update(recurrentTaskTable).set(properties).where(eq(recurrentTaskTable.id, properties.id));
    }

    async delete(id: number): Promise<void> {
        DB.delete(recurrentTaskTable).where(eq(recurrentTaskTable.id, id));
    }
}