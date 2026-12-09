import BaseTask from "./BaseTask";

export default interface AdHocTask extends BaseTask {
    deadline: Date
    next_ring: Date
}