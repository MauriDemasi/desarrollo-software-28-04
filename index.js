import express from "express";
import dotenv from "dotenv";
import desarrolloSoftRouter from "./routes/DesarrolloSoft.js";
import programacionIIRouter from "./routes/ProgramacionII.js";

dotenv.config();

const server = express();
server.use(express.json()); // para parsear el body en formato JSON
const port = process.env.PORT || 3000;

server.get("/", (req, res) => {
    res.send("Hola Mundo");
});

server.use("/desarrollo-soft", desarrolloSoftRouter);
server.use("/programacion-ii", programacionIIRouter);

server.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
