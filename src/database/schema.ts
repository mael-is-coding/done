import { int, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const recurrentTaskTable = sqliteTable('reccurentTasks', {
    id: int().primaryKey({ autoIncrement: true }),
    name: text().notNull(),
    desc: text().notNull(),
    recurrence: text({ enum: [ 'daily', 'every-two-days', 'weekly', 'monthly' ] }).notNull(),
    last_rang: int({ mode: 'timestamp' }).notNull().default(new Date()),
    next_ring: int({ mode: 'timestamp' }).notNull().default(new Date()),
    done: int({ mode: 'boolean' }).notNull().default(false),
});

export const adhocTaskTable = sqliteTable('adhocTasks', {
    id: int().primaryKey({ autoIncrement: true }),
    name: text().notNull(),
    desc: text().notNull(),
    deadline: int({ mode: 'timestamp' }).notNull(),
    next_ring: int({ mode: 'timestamp' }).notNull(),
    done: int({ mode: 'boolean' }).notNull().default(false),
});