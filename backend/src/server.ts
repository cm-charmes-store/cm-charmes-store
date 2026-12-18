import cors from "@fastify/cors";
import Fastify from "fastify";
import { pedidosRoutes } from "./routes/pedidos";
import { produtosRoutes } from "./routes/produtos";

const port = Number(process.env.PORT ?? 3333);
const host = process.env.HOST ?? "0.0.0.0";
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:5500";

async function bootstrap() {
  const app = Fastify({ logger: true });

  await app.register(cors, {
    origin: corsOrigin,
  });

  app.get("/health", async () => ({ status: "ok", service: "cm-charmes-backend" }));

  await app.register(produtosRoutes);
  await app.register(pedidosRoutes);

  try {
    await app.listen({ port, host });
    console.log(`API C&M Charmes rodando em http://localhost:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

bootstrap();
