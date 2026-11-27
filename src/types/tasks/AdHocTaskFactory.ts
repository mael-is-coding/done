import AdHocTask from "./AdHocTask";
import Task from "./Task";
import TaskFactory from "./TaskFactory";

export default class AdHocTaskFactory extends TaskFactory {
    public create({name, desc, ddl}:{
            name: string, 
            desc?: string, 
            ddl?: Date
        }
    ): Task {
        return new AdHocTask(name, desc, ddl);
    }
}