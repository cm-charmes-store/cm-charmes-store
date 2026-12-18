import { z } from "zod";

export const itemPedidoInputSchema = z.object({
  produtoId: z.string().uuid("produtoId deve ser um UUID valido"),
  tamanho: z.enum(["P", "M", "G", "GG"]),
  quantidade: z.number().int().min(1).max(20),
});

export const criarPedidoSchema = z.object({
  clienteNome: z.string().trim().min(2).max(120),
  telefone: z.string().trim().min(8).max(25),
  endereco: z.string().trim().min(5).max(240),
  formaPagamento: z.enum(["PIX", "BOLETO", "CARTAO", "WHATSAPP"]),
  itens: z.array(itemPedidoInputSchema).min(1).max(30),
});

export type CriarPedidoInput = z.infer<typeof criarPedidoSchema>;
