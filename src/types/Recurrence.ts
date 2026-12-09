const Daily = {
    offset: 1,
    desc: "The task will be refreshed and reminded (if reminders are enabled) everyday !"
} as const

const EveryTwoDays = {
    offset: 2,
    desc: "The task will be refreshed and reminded (if reminders are enabled) every two days !"
} as const

const Weekly = {
    offset: 7,
    desc: "The task will be refreshed and reminded (if reminders are enabled) once a week !"
} as const

const Monthly = {
    name: "Monthly",
    offset: 30 | 31,
    desc: "The task will be refreshed and reminded (if reminders are enabled) once a month !"   
} as const

export const ReccurenceDict = {
    "daily": Daily,
    "every-two-days": EveryTwoDays,
    "weekly": Weekly,
    "monthly": Monthly
}

const IS_LEAP_YEAR = () => {
    const current_year = new Date().getFullYear();
    const first_condition = (current_year % 4 == 0) && (current_year % 100 != 0);
    const second_condition = (current_year % 400 == 0)

    return first_condition || second_condition;
}

export const DaysPerMonths = {
    january: 31,
    february: IS_LEAP_YEAR() ? 29 : 28,
    march: 31,
    april: 30,
    may: 31,
    june: 30,
    july: 31,
    august: 30,
    september: 31,
    october: 30,
    november: 31,
    december: 30
} as const