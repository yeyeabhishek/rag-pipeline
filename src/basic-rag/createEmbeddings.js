import OpenAI from "openai";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error("OPENAI_API_KEY is missing. Add it to your .env file.");
}

const openai = new OpenAI({ apiKey });

export async function createEmbeddings(chunks) {
  const embeddings = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: chunks,
    dimensions: 1536,
    encoding_format: "float",
  });
  console.log(`Created embeddings for ${embeddings.data.length} chunks.`);
  return embeddings.data.map((item) => item.embedding);
}
