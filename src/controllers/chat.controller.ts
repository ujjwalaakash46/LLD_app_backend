import { Request, Response } from 'express';
import getModel from '../config/ai-config';
import { ChatSession } from '@google/generative-ai';

const chatSessions: { [key: string]: ChatSession } = {};

const generateChatPrompt = ({ topic, code, uml, message }: { topic: string, code: string, uml: string, message: string }) => {
    let prompt = ``

    if (topic) prompt += `The topic is ${topic}.`
    if (code) prompt += `Here is the user code snippet: ${code}.`
    if (uml) prompt += `Here is the user UML nodes and edges: ${uml}. (this is extracted deatils of UML. if you have to show uml diagram, please show in markdown format)`

    prompt += `User : ${message}`

    return prompt;
}

export const handleChat = async (req: Request, res: Response) => {
    const { chatSessionId, message, uml, code, topic } = req.body;

    if (!chatSessionId || !message) {
        res.status(400).json({ error: 'chatSessionId and message are required' });
        return
    }

    if (!chatSessions[chatSessionId]) {
        chatSessions[chatSessionId] = getModel(topic).startChat();
    }

    const chatSession = chatSessions[chatSessionId];
    const response = await chatSession.sendMessage(generateChatPrompt({ topic, code, uml, message }));
    const reply = response.response.text();
    res.json({ reply });
    return
};

export const chatHistory = async (req: Request, res: Response) => {
    const { chatSessionId } = req.body;

    if (!chatSessionId) {
        res.status(400).json({ error: 'chatSessionId is required' });
        return
    }

    // if (!chatSessions[chatSessionId]) {
    //     chatSessions[chatSessionId] = model.startChat();
    // }

    const chatSession = chatSessions[chatSessionId];
    const response = await chatSession.getHistory();

    res.json({ response });
    return
};
