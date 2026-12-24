import { Router } from "express";
import {getAlbumes, getAlbumById, createAlbumes, updateAlbum, deleteAlbum} from "../controllers/album.controller.js"; 

const router = Router();
router.get("/albumes", getAlbumes);
router.get("/albumes/:id", getAlbumById);
router.post("/albumes", createAlbumes);
router.put("/albumes/:id", updateAlbum);
router.delete("/albumes/:id", deleteAlbum);

export default router;