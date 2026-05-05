import { Router } from "express";
import usuarios from "../assets/usuarios.js";
import GestorTareas from "../services/GestorTareas.js";

const programacionIIRouter = Router();

// Creamos globalmente UNA SOLA instancia para todas las rutas
const gestorGlobal = GestorTareas();

programacionIIRouter.get("/", (req, res) => {
    res.send("Hola Mundo, desde Programacion II Router");
});

programacionIIRouter.get("/diagnostico/19-03", (req, res) => {
    res.json({
        Titulo: "Diagnostico 19-03",
        Fecha: "19-03-2026",
        Entregado: true,
        Calificado: false,
        Enlace_Classroom: "https://classroom.google.com/c/Nzk2NzYwNDE4OTk5/a/ODU5MTE2MDI5NTQ5/details",
        Repositorio: "https://github.com/MauriDemasi/ProgII-Ej19-03",
        Tags: [
            "Javascript",
            "POO",
            "Diagnostico"
        ]
    })
});

programacionIIRouter.get("/usuarios/activos", async (req, res) => {
    const usuariosActivos = await fetch("http://localhost:3000/usuarios")
        .then(response => response.json())
        .then(data => data.filter(usuario => usuario.activo));
    res.json(usuariosActivos);
});

programacionIIRouter.get("/usuarios/listarPorNombreYCiudad", async (req, res) => {
    const usuariosListarPorNombreYCiudad = await fetch("http://localhost:3000/usuarios")
        .then(response => response.json())
        .then(data => data.map(usuario => {
            return `${usuario.nombre} - ${usuario.domicilio.ciudad}`;
        }));
    res.send(usuariosListarPorNombreYCiudad);
});

programacionIIRouter.get("/usuarios/agruparPorCiudad", async (req, res) => {
    //Endpoint que reciba por parametro una ciudad y devuelva un array con los usuarios
    //  que viven en esa ciudad Ej: /programacion-ii/agruparPorCiudad?q=Madrid
    const { ciudad } = req.query;
    const usuariosListarPorNombreYCiudad = await fetch("http://localhost:3000/usuarios")
        .then(response => response.json())
        .then(data => data.filter(usuario => usuario.domicilio.ciudad === ciudad));
    res.send(usuariosListarPorNombreYCiudad);
});

programacionIIRouter.get("/usuarios/promedioEdadActivos", async (req, res) => {
    const usuariosActivos = await fetch("http://localhost:3000/usuarios")
        .then(response => response.json())
        .then(data => data.filter(usuario => usuario.activo));
    const promedioEdadActivos = usuariosActivos.reduce((acumulador, usuario) => {
        return acumulador + usuario.edad;
    }, 0) / usuariosActivos.length;
    res.json({
        promedio_edad_activos: promedioEdadActivos
    });
});


programacionIIRouter.get("/tareas", (req, res) => {
    res.json(gestorGlobal.mostrarTareas());
});

programacionIIRouter.get("/tareas/resumen", async (req, res) => {
    const tareas = await fetch("http://localhost:3000/tareas")
    .then(response => response.json());
    res.json(gestorGlobal.obtenerResumenTareas(tareas));
});

programacionIIRouter.get("/tareas/porEtiqueta", async (req, res) => {
    const { etiquetas } = req.query;
    const tareas = await fetch("http://localhost:3000/tareas")
    .then(response => response.json());
    res.json(gestorGlobal.obtenerTareasPorEtiqueta(tareas, etiquetas));
});

programacionIIRouter.post("/tareas/agregar", async (req, res) => {
    const { id, descripcion, etiquetas } = req.body;
    try {
        const fueAgregada = await gestorGlobal.agregarTarea(
            { id, descripcion, etiquetas }
        );
        if (fueAgregada) {
            res.status(201).json(gestorGlobal.mostrarTareas());
        } else {
            res.status(400).json({ error: "La tarea ya existe" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

programacionIIRouter.put("/tareas/completar/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const fueActualizada = await gestorGlobal.marcarComoCompletada(id);
        if (fueActualizada) {
            res.status(200).json({message: "Tarea completada"});
        } else {
            res.status(400).json({ error: "La tarea no existe" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});



export default programacionIIRouter;
