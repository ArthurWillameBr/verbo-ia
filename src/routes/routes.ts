import type { FastifyInstance } from "fastify";
import { verboChat } from "./verbo-chat";

export async function routes(app: FastifyInstance) {
	app.post("/verbo-chat", verboChat);
}
