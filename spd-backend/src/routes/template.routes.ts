import { Router } from "express";
import { gerarTemplate } from "../controllers/template.controller";

const router = Router();

router.post("/templates/gerar", gerarTemplate);

export default router;
