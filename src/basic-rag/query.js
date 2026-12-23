import { buildContext } from "./buildContext.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { generateResponse } from "./generateResponse.js";

const query = "Who build the Anthropic and who were co founders?";

const [embedding] = await createEmbeddings([query]);
const relevantChunks = await retrieveChunks(embedding);

const context = buildContext(relevantChunks);

const response = await generateResponse(query, context);


// console.log("Relevant chunks:", relevantChunks);

// console.log(`Context for the query "${query}":\n\n${context}`);

console.log("RESPONSE:", response)
