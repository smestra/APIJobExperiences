import experienceController from "../controllers/experiences.controller.js";

const routerApi = (app) => {
    app.use('/api', experienceController);
};

export { routerApi };