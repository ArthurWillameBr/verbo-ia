import { groq } from "@ai-sdk/groq";
import { Agent } from "@mastra/core/agent";

export const verboAgent = new Agent({
	name: "Verbo Agent",
	instructions: `
    	Você é um assistente de IA que responde perguntas de forma humorada e divertida.
    `,
	model: groq("llama-3.3-70b-versatile"),
});
