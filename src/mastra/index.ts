import { Mastra } from "@mastra/core/mastra";
import { verboAgent } from "./agents/verbo-agent";

export const mastra = new Mastra({
	agents: {
		verboAgent,
	},
});
