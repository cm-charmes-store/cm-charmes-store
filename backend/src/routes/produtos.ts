import type { FastifyInstance } from "fastify";
import { produtosIniciais } from "../data/catalogo-inicial";

export async function produtosRoutes(app: FastifyInstance) {
  app.get("/produtos", async () => {
    const produtosAtivos = produtosIniciais
      .filter((item) => item.ativo)
      .map((item) => ({
        ...item,
        esgotado: item.estoque <= 0,
      }));

    return {
      total: produtosAtivos.length,
      data: produtosAtivos,
    };
  });
}
