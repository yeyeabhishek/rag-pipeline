# RAG Pipeline

A small Node.js project for learning retrieval-augmented generation (RAG). It loads text documents, splits them into chunks, creates embeddings, stores them in Qdrant, retrieves relevant chunks for a question, and uses the retrieved context to draft an answer.

## Basic RAG workflow

1. Prepare a knowledge base from source documents.
2. Load each document.
3. Split the document into chunks.
4. Create an embedding for each chunk.
5. Store the embeddings and chunk text in a vector database.
6. Embed a user question.
7. Retrieve the closest matching chunks from Qdrant.
8. Build context from the retrieved chunks.
9. Send the question and context to an LLM.
10. Return an answer grounded in the retrieved context.

## Project setup

### Requirements

- Node.js
- Docker for local Qdrant, or a Qdrant Cloud cluster
- An OpenAI API key for the basic RAG embedding and answer generation steps

Install dependencies from the repository root:

```sh
npm install
```

### Configure environment variables

The basic RAG modules read `src/.env`. Create that file with:

```env
OPENAI_API_KEY=your_openai_api_key
QDRANT_URL=http://localhost:6333
```

For Qdrant Cloud, set `QDRANT_URL` to your cluster URL and add:

```env
QDRANT_API_KEY=your_qdrant_api_key
```

Local Qdrant in Docker does not need an API key. Keep `.env` files and API keys private; do not commit them.

### Start Qdrant locally with Docker

If Qdrant is not already running, start it with:

```sh
docker run -p 6333:6333 -p 6334:6334 qdrant/qdrant
```

Open the Qdrant dashboard at <http://localhost:6333/dashboard>.

### Qdrant Cloud setup

1. Create a Qdrant Cloud account and cluster.
2. Copy the cluster URL and API key into `src/.env`.
3. The project connects with `@qdrant/js-client-rest` and `dotenv`.
4. Create collections with the vector dimensions used by their embedding model.
5. Run the indexing script to upsert points into a collection.

## Run the basic RAG flow

Index the example documents in `src/docs`:

```sh
node src/basic-rag/index.js
```

This creates OpenAI embeddings and stores document chunks in the Qdrant collection named `people`.

Run a sample retrieval and answer query:

```sh
node src/basic-rag/query.js
```

The query script embeds a question, retrieves up to three relevant chunks, builds context, and asks the configured OpenAI model to answer from that context.

## Qdrant menu demo

`src/qdrant-demo/indexing.ts` is a separate example that indexes restaurant menu items into a collection named `items` using Transformers.js embeddings.

## Next step: quote search

Add 500 quotes to Qdrant, store useful quote metadata with each point, and try semantic searches such as:

- `motivational quotes`
- `time quotes`
