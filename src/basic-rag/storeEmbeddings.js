import { QdrantClient } from "@qdrant/js-client-rest";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });

const qdrantUrl = process.env.QDRANT_URL || "http://localhost:6333";

const qdrant = new QdrantClient({
  url: qdrantUrl,
  ...(process.env.QDRANT_API_KEY && {
    apiKey: process.env.QDRANT_API_KEY,
  }),
});

const COLLECTION_NAME = "people";
const VECTOR_SIZE = 1536;

export async function storeEmbeddings(filePath, chunks, embeddings) {
  if (chunks.length !== embeddings.length) {
    throw new Error(
      `Received ${chunks.length} chunks but ${embeddings.length} embeddings.`,
    );
  }

  const collectionExists = await qdrant.collectionExists(COLLECTION_NAME);

  if (!collectionExists.exists) {
    await qdrant.createCollection(COLLECTION_NAME, {
      vectors: { size: VECTOR_SIZE, distance: "Cosine" },
    });
    console.log(`Created collection "${COLLECTION_NAME}".`);
  }

  const points = chunks.map((chunk, index) => ({
    id: randomUUID(),
    vector: embeddings[index],
    payload: {
      text: chunk,
      filePath,
      paragraphIndex: index + 1,
    },
  }));

  const result = await qdrant.upsert(COLLECTION_NAME, {
    points,
    wait: true,
  });

  console.log(`Stored ${points.length} points in "${COLLECTION_NAME}".`);
  return result;
}
