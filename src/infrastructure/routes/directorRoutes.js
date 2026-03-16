import { Router } from "express";
import { directorController } from "../config/container.js";

const router = Router();

router.post("/directores", (req, res) => directorController.create(req, res));
router.get("/directores", (req, res) => directorController.getAll(req, res));

export default router;
