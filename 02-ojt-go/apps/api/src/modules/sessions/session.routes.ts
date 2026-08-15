import type { FastifyInstance } from "fastify"; import { sessionService } from "./session.service";
export async function sessionRoutes(app: FastifyInstance){ app.get("/api/v1/sessions", async () => sessionService.summary()); }
