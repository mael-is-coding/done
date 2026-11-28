
class AdHocTaskService {

    static #instance: AdHocTaskService;

    static getInstance(): AdHocTaskService {
        if (AdHocTaskService.#instance == null) {
            AdHocTaskService.#instance = new AdHocTaskService();
        }

        return AdHocTaskService.#instance;
    }

    create() {
        
    }
}


const Service = AdHocTaskService.getInstance();

export default Service;