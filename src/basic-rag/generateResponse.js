import OpenAI from "openai";
import "dotenv/config";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
})


export async function generateResponse(userQuery, context) {

  const response = await openai.responses.create({
  model: "gpt-6-luna",
  instructions: 
   `You are a helpful AI assistant that answers questions using given context.
   If the answer is not in the context then please politely say that the knowledge base does not
   DO NOT EVER ANSWER OUT OF THE CONTEXT
   Write the answer in basic plain english.
   Always give the information about the file and paragraph where the answer exist, this information is available in the context.
   If the answer lies in multiple paragraphs include both of them in Ref;
   `,
  input: `Question: ${userQuery} Context: ${context}`,
});
return response.output_text

}