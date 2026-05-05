import { Router } from "express";
const desarrolloSoftRouter = Router();

const ej1_31_03 = "https://drive.google.com/file/d/1oQV5Nz0HsV3aROnzpGZF3usNKIkxF044/view?usp=sharing";
const ej2_31_03 = "https://drive.google.com/file/d/1LgN0o7r_v-8fHTOUCo2Sww64ulPG_x4C/view?usp=sharing"

const ej1_17_03 = "https://drive.google.com/file/d/1QZWEXvESMkBMLoDOetNxbpaZzaiY4YUm/view";


desarrolloSoftRouter.get("/", (req, res) => {
    res.send("Hola Mundo, desde Desarrollo Soft Router");
});


desarrolloSoftRouter.get("/diagramas", (req, res) => {
    res.json({
        "Ejercicios 17-03": {
            "ej1": ej1_17_03,
        },
        "Ejercicios 31-03": {
            "ej1": ej1_31_03,
            "ej2": ej2_31_03,
        }
    });
});



export default desarrolloSoftRouter;
