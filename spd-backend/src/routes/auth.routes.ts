import { Router } from "express";

const router = Router();

router.post("/login", (req, res) => {
  // login fake só pra liberar acesso
  return res.json({
    message: "Login desativado - acesso liberado",
    token: "fake-token"
  });
});

export default router;
