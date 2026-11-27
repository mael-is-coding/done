
export default abstract class Task {
    name: string
    description: string | null
    deadline: Date | null
    done: boolean = false

    constructor(n: string, desc?: string, ddl?: Date) {
        this.name = n;
        this.description = desc || "";
        this.deadline = ddl || null;
    }

    check() {
        this.done = true;
    }

    uncheck() {
        this.done = false;
    }

    
}