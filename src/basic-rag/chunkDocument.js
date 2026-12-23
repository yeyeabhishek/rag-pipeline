export function chunkDocument(text) {
    const chunks = text.trim().split("\n\n");
    return chunks;
}

