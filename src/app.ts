import cors from "@fastify/cors";
import fastify from "fastify";
import { routes } from "./routes/routes";

export const app = fastify();

app.register(cors, {
	origin: "*",
	methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
	allowedHeaders: ["Content-Type", "Authorization"],
});

app.register(routes, { prefix: "/api" });
