import DBProvider from '@/services/db-provider';
import AdHocTask from '@/types/AdHocTask';
import { eq } from 'drizzle-orm';
import { adhocTaskTable } from './../database/schema';
import BaseTaskRepo from "./base-task-repo";

const DB = await DBProvider.getInstance().get();

export default class AdHocTaskRepo implements BaseTaskRepo<AdHocTask> {
    static #instance: AdHocTaskRepo | null = null;

    static getInstance(): AdHocTaskRepo {
        if (!AdHocTaskRepo.#instance) {
            AdHocTaskRepo.#instance = new AdHocTaskRepo();
        }

        return AdHocTaskRepo.#instance;
    }

    async create(t: AdHocTask): Promise<void> {
        DB.insert(adhocTaskTable).values(t);
    }

    async read(id: number): Promise<AdHocTask | null> {
        const res = await DB.select().from(adhocTaskTable).where(eq(adhocTaskTable.id, id));
        
        return (res.length == 0) ? null : res[0]; 
    }

    async readAll(): Promise<AdHocTask[] | []> {
        const res = await DB.select().from(adhocTaskTable);
        
        return (res.length == 0) ? [] : res; 
    }

    async update(properties: Partial<AdHocTask>): Promise<void> {
        if (!properties.id) {
            throw new Error('UPDATE ERR: property "id" not provided, can\'t update.');
        }
        DB.update(adhocTaskTable).set(properties).where(eq(adhocTaskTable.id, properties.id));
    }

    async delete(id: number): Promise<void> {
        DB.delete(adhocTaskTable).where(eq(adhocTaskTable.id, id));
    }
}