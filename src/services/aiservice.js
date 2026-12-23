import { Functions } from "appwrite"
import { client } from "./appwrite"


const func = new Functions(client)



export const askAi = async(messages) =>{

    try{
        if (!import.meta.env.VITE_AI_FUNCTION_ID) {
            throw new Error("VITE_AI_FUNCTION_ID is not configured.");
        }

        const conversationMessages = Array.isArray(messages)
            ? messages
            : [{ role: "user", content: messages }];

        const execution = await func.createExecution({
            functionId : import.meta.env.VITE_AI_FUNCTION_ID,
            body: JSON.stringify({ messages: conversationMessages }),
            async: false,
            method: "POST",
        })

        const responseBody = execution.responseBody || "";
        let data;

        try {
            data = JSON.parse(responseBody || "{}");
        } catch {
            data = { reply: responseBody };
        }

        if(execution.responseStatusCode <200  || execution.responseStatusCode >=300){
            const details = data.error || data.message || responseBody || "No error details returned.";
            throw new Error(`AI function failed (${execution.responseStatusCode}): ${details}`);
        }

         const reply = typeof data.reply === "string" ? data.reply.trim() : "";
         if (!reply) {
      throw new Error(`The AI returned an empty response (status ${execution.responseStatusCode}).`);
    }

    return reply;

    }catch(err){
        console.error("AI Service Error:", err.message);
        throw err;
    }

} 
