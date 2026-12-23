import { QdrantClient } from "@qdrant/js-client-rest";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });
const qdrantUrl = process.env.QDRANT_URL || "http://localhost:6333";

const qdrant = new QdrantClient({
  url: qdrantUrl,
  ...(process.env.QDRANT_API_KEY && {
    apiKey: process.env.QDRANT_API_KEY,
  }),
});

export async function retrieveChunks(embedding) {
  const result = await qdrant.query("people", {
    query: embedding,
    with_payload: true,
    limit: 3,
  });

  return result.points;
}
