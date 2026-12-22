import { Functions } from "appwrite"
import { client } from "./appwrite"


const func = new Functions(client)



export const askAi = async(message) =>{

    try{
        const execution = await func.createExecution({
            functionId : import.meta.env.VITE_AI_FUNCTION_ID,
            body: JSON.stringify({ message }),
            async: false,
            method: "POST",
        })

        let data;

        try {
            data = JSON.parse(execution.responseBody || "{}");
        } catch {
             throw new Error("Invalid response received from AI server.");
        }

        if(execution.responseStatusCode <200  || execution.responseStatusCode >=300){
            throw new Error(data.error || "AI request failed.");
        }

         if (!data.reply) {
      throw new Error("The AI returned an empty response.");
    }

    return data.reply;

    }catch(err){
        console.error("AI Service Error:", error);
    throw error;
    }

} 