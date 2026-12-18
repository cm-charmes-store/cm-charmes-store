import { randomUUID } from "node:crypto";
import type { FastifyInstance } from "fastify";
import { produtosIniciais } from "../data/catalogo-inicial";
import { criarPedidoSchema } from "../schemas/pedido.schema";

export async function pedidosRoutes(app: FastifyInstance) {
  app.post("/pedidos", async (request, reply) => {
    const parsed = criarPedidoSchema.safeParse(request.body);

    if (!parsed.success) {
      return reply.status(400).send({
        error: "PAYLOAD_INVALIDO",
        message: "Dados do pedido invalidos ou incompletos.",
        detalhes: parsed.error.flatten(),
      });
    }

    const { clienteNome, telefone, endereco, formaPagamento, itens } = parsed.data;

    let totalOficial = 0;
    const itensConfirmados: Array<{
      produtoId: string;
      nome: string;
      tamanho: string;
      quantidade: number;
      precoUnitarioCongelado: number;
      subtotal: number;
    }> = [];

    for (const item of itens) {
      const produto = produtosIniciais.find((p) => p.id === item.produtoId && p.ativo);

      if (!produto) {
        return reply.status(404).send({
          error: "PRODUTO_NAO_ENCONTRADO",
          message: `Produto ${item.produtoId} nao encontrado ou inativo.`,
        });
      }

      if (!produto.tamanhosDisponiveis.includes(item.tamanho)) {
        return reply.status(422).send({
          error: "TAMANHO_INDISPONIVEL",
          message: `Tamanho ${item.tamanho} indisponivel para "${produto.nome}".`,
        });
      }

      if (produto.estoque < item.quantidade) {
        return reply.status(409).send({
          error: "ESTOQUE_INSUFICIENTE",
          message: `Estoque insuficiente para "${produto.nome}". Disponivel: ${produto.estoque}.`,
        });
      }
    }

    for (const item of itens) {
      const produto = produtosIniciais.find((p) => p.id === item.produtoId)!;
      produto.estoque -= item.quantidade;

      const subtotal = Number((produto.preco * item.quantidade).toFixed(2));
      totalOficial = Number((totalOficial + subtotal).toFixed(2));

      itensConfirmados.push({
        produtoId: produto.id,
        nome: produto.nome,
        tamanho: item.tamanho,
        quantidade: item.quantidade,
        precoUnitarioCongelado: produto.preco,
        subtotal,
      });
    }

    return reply.status(201).send({
      pedidoId: randomUUID(),
      status: "CONFIRMADO",
      formaPagamento,
      cliente: {
        nome: clienteNome,
        telefone,
        endereco,
      },
      itens: itensConfirmados,
      totalOficial,
      criadoEm: new Date().toISOString(),
    });
  });
}
