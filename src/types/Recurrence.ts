
interface Daily {
    name: "daily",
    desc: "The task will be refreshed and reminded (if reminders are enabled) everyday !"
}

interface BiDaily {
    name: "Bi-daily",
    desc: "The task will be refreshed and reminded (if reminders are enabled) every two days !"
}

interface Weekly {
    name: "Weekly",
    desc: "The task will be refreshed and reminded (if reminders are enabled) once a week !"
}

export type Recurrence = Daily | BiDaily | Weekly;