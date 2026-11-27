import { Recurrence } from "../Recurrence";
import Task from "./Task";

export default class RecurringTask extends Task {
    recurrence: Recurrence;

    constructor(n: string, recc: Recurrence, desc?: string, ddl?: Date) {
        super(n, desc, ddl);
        this.recurrence = recc;
    }
}