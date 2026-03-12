import { Router } from "express";
import { peliculaController } from "../config/container.js";

const router = Router();

router.post("/peliculas", (req, res) => peliculaController.create(req, res));
router.get("/peliculas", (req, res) => peliculaController.getAll(req, res));

export default router;
