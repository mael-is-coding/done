import BaseTask from "./BaseTask";
import { ReccurenceDict } from "./Recurrence";

export default interface RecurrentTask extends BaseTask {
    recurrence: keyof typeof ReccurenceDict,
    last_rang: Date,
    next_ring: Date
}