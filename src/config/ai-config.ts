import { GoogleGenerativeAI }  from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY!;


const genAI = new GoogleGenerativeAI(apiKey);

const getModel = (topic:string)=>{
    return genAI.getGenerativeModel({ model: "gemini-2.0-flash-thinking-exp-01-21" ,systemInstruction: `You are an expert in Low Level Design and Design Patterns, Explain in easy way, focusing on practical implementation too if user asks. Be brief. The topic is ${topic}. Only reply to message 'User :'`});
} 

// const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-thinking-exp-01-21" ,systemInstruction: "You are an expert in Low Level Design and Design Patterns, Explain in easy way, focusing on practical implementation too."
// });

// const cs = model.startChat();




export default getModel;