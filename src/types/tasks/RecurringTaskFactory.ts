import { Recurrence } from "../Recurrence";
import RecurringTask from "./RecurringTask";
import Task from "./Task";
import TaskFactory from "./TaskFactory";

class ReccurringTaskFactory extends TaskFactory {
    create({name, reccurrence, desc, ddl}:{
            name: string, 
            reccurrence: Recurrence,
            desc?: string, 
            ddl?: Date
        }
    ): Task {
        return new RecurringTask(name, reccurrence, desc, ddl);
    }
}