import { Router } from "express";
import {getCanciones, getCancionById, createCanciones, updateCancion, deleteCancion} from "../controllers/cancion.controller.js"; 

const router = Router();
router.get("/canciones", getCanciones);
router.get("/canciones/:id", getCancionById);
router.post("/canciones", createCanciones);
router.put("/canciones/:id", updateCancion);
router.delete("/canciones/:id", deleteCancion);

export default router;
