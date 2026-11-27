import Task from "./Task";

export default abstract class TaskFactory {
    abstract create({name, desc, ddl}:{
            name: string,
            desc?: string, 
            ddl?: Date
    }): Task
}