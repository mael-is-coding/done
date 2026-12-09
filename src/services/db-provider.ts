import { EmptyRelations } from 'drizzle-orm';
import { drizzle, ExpoSQLiteDatabase } from 'drizzle-orm/expo-sqlite';
import { openDatabaseAsync, SQLiteDatabase } from 'expo-sqlite';

export default class DBProvider {
    static #instance: DBProvider | null = null;
    private db: ExpoSQLiteDatabase<EmptyRelations> & {
        $client: SQLiteDatabase;
    } | null = null;

    static getInstance() {
        if (!DBProvider.#instance) {
            DBProvider.#instance = new DBProvider();
        }

        return DBProvider.#instance;
    }

    async get() {
        if(!this.db) {
            const SQLiteDB = await openDatabaseAsync('tasks.db')
            this.db = drizzle(SQLiteDB);
        }

        return this.db;
    }
}