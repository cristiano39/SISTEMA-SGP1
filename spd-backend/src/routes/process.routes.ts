import { Router } from "express";
import { upload } from "../config/upload";
import { uploadDocumento } from "../controllers/process.controller";

import {
  createProcess,
  getProcessByNumero,
  updateProcess
} from "../controllers/process.controller";
import { authMiddleware} from "../middlewares/auth.middleware";

const router = Router();

router.post("/processos", authMiddleware, createProcess);
router.get("/processos/:numero", authMiddleware, getProcessByNumero);
router.put("/processos/:numero", authMiddleware, updateProcess);


export default router;
