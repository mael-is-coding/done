import BaseTask from "@/types/BaseTask";

export default interface BaseTaskRepo<TASK_TYPE extends BaseTask> {
    create(t: TASK_TYPE): Promise<void>
    read(id: number): Promise<TASK_TYPE | null>
    readAll(): Promise<TASK_TYPE[] | []>
    update(properties: Partial<TASK_TYPE>): Promise<void>
    delete(id: number): Promise<void>
}