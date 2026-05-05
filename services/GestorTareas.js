import fs from "fs";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, "../assets/db.json");
const dbData = JSON.parse(fs.readFileSync(dbPath, "utf-8"));

const GestorTareas = () => {
    // Inicializamos el Map con los datos del archivo db.json directamente
    const mapaTareas = new Map(dbData.tareas.map(t => [t.id, { ...t }]));
    
    return {
        agregarTarea: async ({id, descripcion, etiquetas = []}) => {
            if(mapaTareas.has(id)) {
                return false;
            }
            
            // 1. Guardar en json-server
            await fetch("http://localhost:3000/tareas", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({id, descripcion, etiquetas, completada: false})
            });
            
            //Agregamos al Map la tarea que nos llegó por POST
            mapaTareas.set(id, {id, descripcion, etiquetas, completada: false});
            
            return true;
        },
        
        marcarComoCompletada: async (id) => {
            if(!mapaTareas.has(id)) {
                return false;
            }
            const t = await fetch(`http://localhost:3000/tareas/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({completada: true})
            });
            mapaTareas.set(id, {completada: true});
            return t;
        },

        obtenerTareasPorEtiqueta: (tareas,etiqueta) => {
            return Array.from(tareas.values()).filter(t => t.etiquetas.includes(etiqueta));
        },

        obtenerResumenTareas: (tareas) => {
            const tareasArray = Array.from(tareas);
            return {
                total: tareasArray.length,
                completadas: tareasArray.filter(t => t.completada === true).length,
                pendientes: tareasArray.filter(t => t.completada === false).length
            };
        },

        mostrarTareas: () => {
            return Array.from(mapaTareas.values());
        }
    }    
}

export default GestorTareas;
    
