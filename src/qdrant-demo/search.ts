
import { pipeline } from "@huggingface/transformers";
import "dotenv/config";

const QDRANT_URL =
  process.env.QDRANT_URL || "http://localhost:6333";

const COLLECTION_NAME = "items";

// 1. Load embedding model
console.log("Loading embedding model...");

const extractor = await pipeline(
  "feature-extraction",
  "Xenova/all-MiniLM-L6-v2"
);

console.log("Embedding model loaded.");

// 2. Get search query
const query =
  process.argv.slice(2).join(" ") ||
  "Find Indian dishes food under $15";

console.log(`\nSearching for: ${query}`);

// 3. Generate embedding locally
const output = await extractor(query, {
  pooling: "mean",
  normalize: true,
});

const queryVector = Array.from(output.data) as number[];

if (queryVector.length !== 384) {
  throw new Error(`Expected 384 dimensions, got ${queryVector.length}`);
}

// 4. Call Qdrant REST API directly
const response = await fetch(
  `${QDRANT_URL}/collections/${COLLECTION_NAME}/points/query`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: queryVector,
      limit: 5,
      with_payload: true,
    }),
  }
);

const data = await response.json();

if (!response.ok) {
  console.error("Qdrant API error:", data);
  throw new Error(`Qdrant returned HTTP ${response.status}`);
}

// 5. Display results
console.log("\nSearch results:\n");

for (const [index, point] of data.result.points.entries()) {
  console.log(`${index + 1}. ${point.payload.item_name}`);
  console.log(`Category: ${point.payload.category}`);
  console.log(`Price: ${point.payload.price}`);
  console.log(`Description: ${point.payload.description}`);
  console.log(`Score: ${point.score.toFixed(4)}`);
  console.log("-----------------------------");
}
