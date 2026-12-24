// Importo los tipos de express para saber que son req y res
import { type Request, type Response } from "express";
// Importo prisma para hablar con la base de datos
import prisma from "../database/prisma.js";
// Importo Prisma para poder identificar errores conocidos
import { Prisma } from "../generated/prisma/client.js";

// Trae todas las canciones con la info de su album
export const getCanciones = async (req: Request, res: Response) => {
    try {
        // findMany busca todas; include trae tambien el album de cada una
        const canciones = await prisma.cancion.findMany({ include: { album: true } });
        res.json(canciones);
    } catch (error) {
        // Si algo falla, lo muestro en consola y respondo error 500
        console.error(error);
        res.status(500).json({ error: "Error al consultar las canciones" });
    }
}


export const getCancionById = async(req: Request, res: Response)=>{
    const {id} = req.params;
    try {
        const cancion = await prisma.cancion.findUnique({
            where: {id: Number(id)}
        })
        if(!cancion){
            return res.status(404).json({error: "No existe la cancion con este Id "})
        }
        res.json(cancion);
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Error al consulatar la cancion por Id"})  
    }


}






// Crea una cancion nueva
export const createCanciones = async (req: Request, res: Response) => {
    // Saco los datos que llegan en el body
    const { titulo, duracion, albumId } = req.body;
    // Valido que esten todos y que duracion y albumId sean enteros
    if (!titulo || !Number.isInteger(duracion) || !Number.isInteger(albumId)) {
        return res.status(400).json({ error: "titulo, duracion y albumId son obligatorios" });
    }
    try {
        // Guardo la cancion en la base de datos
        const cancion = await prisma.cancion.create({
            data: { titulo, duracion, albumId }
        });
        // 201 = creado
        res.status(201).json(cancion);
    } catch (error) {
        // P2003 = el album no existe (llave foranea invalida)
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
            return res.status(404).json({ error: "No existe el álbum con id: " + albumId });
        }
        console.error(error);
        res.status(500).json({ error: "Error al crear la canción" });
    }
}

// Actualiza una cancion existente
export const updateCancion = async (req: Request, res: Response) => {
    // id viene de la url, lo demas del body
    const { id } = req.params;
    const { titulo, duracion, albumId } = req.body;
    // Solo valido si me mandaron el dato (puede ser opcional)
    if (duracion !== undefined && !Number.isInteger(duracion)) {
        return res.status(400).json({ error: "duracion debe ser un entero (segundos)" });
    }
    if (albumId !== undefined && !Number.isInteger(albumId)) {
        return res.status(400).json({ error: "albumId debe ser un entero" });
    }
    try {
        // Actualizo la cancion que tenga ese id
        const cancion = await prisma.cancion.update({
            where: { id: Number(id) },
            data: { titulo, duracion, albumId }
        });
        res.json(cancion);
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            // P2025 = la cancion no existe
            if (error.code === "P2025") {
                return res.status(404).json({ error: "Canción no encontrada con el id: " + id });
            }
            // P2003 = el album no existe
            if (error.code === "P2003") {
                return res.status(404).json({ error: "No existe el álbum con id: " + albumId });
            }
        }
        console.error(error);
        res.status(500).json({ error: "Error al actualizar la canción" });
    }
}

// Elimina una cancion
export const deleteCancion = async (req: Request, res: Response) => {
    // id de la cancion que viene en la url
    const { id } = req.params;
    try {
        // Borro y devuelvo la cancion eliminada
        const cancion = await prisma.cancion.delete({
            where: { id: Number(id) }
        });
        res.json(cancion);
    } catch (error) {
        // P2025 = no existe esa cancion
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            return res.status(404).json({ error: "Canción no encontrada con el id: " + id });
        }
        console.error(error);
        res.status(500).json({ error: "Error al eliminar la canción" });
    }
}
