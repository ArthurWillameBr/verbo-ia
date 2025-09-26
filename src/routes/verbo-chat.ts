import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { mastra } from "../mastra";

export async function verboChat(req: FastifyRequest, reply: FastifyReply) {
	const chatBodySchema = z.object({
		message: z.string(),
	});

	const { message } = chatBodySchema.parse(req.body);

	const agent = mastra.getAgent("verboAgent");
	try {
		const result = await agent.generateVNext([
			{
				role: "user",
				content: message,
			},
		]);
		reply.send(result);
	} catch (error) {
		console.error("Agent error:", error);
		reply.status(500).send("An error occurred while processing your request");
	}
}
