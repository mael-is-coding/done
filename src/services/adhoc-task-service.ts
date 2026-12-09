
export default class AdHocTaskService {
    static #instance: AdHocTaskService | null = null;

    static getInstance(): AdHocTaskService {
        if (!AdHocTaskService.#instance) {
            AdHocTaskService.#instance = new AdHocTaskService();
        }

        return AdHocTaskService.#instance;
    }
}