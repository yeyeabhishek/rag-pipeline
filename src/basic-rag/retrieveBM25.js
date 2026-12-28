import { chunkDocument } from "./chunkDocument.js";
import { DOCUMENT_PATHS } from "./config.js";
import { loadDocument } from "./loadDocument.js";
import { tokenizeForBM25 } from "./tokenizeText.js";

export async function retrieveBM25(query) {


    //load Documents
    //Chunks
    //Tokenization

    const chunks = []

    for(const filePath of DOCUMENT_PATHS) {
        const paragraph = chunkDocument(await loadDocument(filePath))

        // console.log(paragraph);
        for (const [index, text] of paragraph.entries()) {
            chunks.push({
                payload: {
                    text,
                    filePath,
                    paragraphIndex: index + 1,
                },
                tokens : tokenizeForBM25(text)
            })
        }
    }
    //for each query term - "Refund recorded courses"
    const queryTerms = new Set(tokenizeForBM25(query));

    const N = chunks.length

    const termWeights = [...queryTerms].map((term) => {
        const df = chunks.filter(({ tokens }) => tokens.includes(term)).length;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        return { term, idf };
    });

    //for each chunk - Length normalization  + BM25 score

    const totalTokens = chunks.reduce(
        (sum, chunk) => chunk.tokens.length  + sum,0
    );

    const avgdl = totalTokens / chunks.length;
    const k1 = 1.2
    const b = 0.75;

    const scoreChunks = chunks.map(({payload, tokens}) =>{
        let score = 0;
        for (const {term, idf} of termWeights) {
            const tf = tokens.filter((token) => token === term).length;
            const d = tokens.length;
            const lengthNorm = 1 - b + b * (d/avgdl);
            score += (idf * (tf * (k1 + 1)))/ (tf + k1 * lengthNorm)
        }
        return {payload, score}

    })

    return scoreChunks
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);
}

const query = "Bryanston High School";
const results = await retrieveBM25(query);

console.log(`Top BM25 matches for: "${query}"`);
for (const { payload, score } of results) {
    console.log({ score, ...payload });
}
