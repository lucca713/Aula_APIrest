import { Router } from "express";
import { myMiddleware } from "../middlewares/my-middleware";

const ProdutoRoutes = Router();

//aqui ele faz um myddleware local
ProdutoRoutes.get("/products/:id", myMiddleware, (request, response) => {
  //recupera parametro da rota
  const { id } = request.params;

  response.send(`Produto ${id}`);
});

ProdutoRoutes.post("/products", (req, res) => {
  const { name, price } = req.body;

  res.status(200).json({ name, price, user_id: req.user_id });
});

export { ProdutoRoutes };
