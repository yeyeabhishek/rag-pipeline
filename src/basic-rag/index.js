import { loadDocument } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { storeEmbeddings } from "./storeEmbeddings.js";
import { DOCUMENT_PATHS } from "./config.js";

// const filePath = "./src/docs/sam.txt";
await indexDocuments("./src/docs/sam.txt")
await indexDocuments("./src/docs/dario.txt")
await indexDocuments("./src/docs/musk.txt")


for(const filePath of DOCUMENT_PATHS){
    await indexDocuments(filePath)
}


async function indexDocuments(filePath){
    
const data = await loadDocument(filePath);
const chunks = await chunkDocument(data);
const embeddings = await createEmbeddings(chunks);

await storeEmbeddings(filePath, chunks, embeddings);
}



