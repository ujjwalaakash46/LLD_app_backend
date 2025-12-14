import { Request, Response } from 'express';
import { supabase } from '../config/supabase';

export class QuizController {

    async fetchQuestions(req: Request, res: Response) {
        
        try {
            const { data, error } = await supabase.rpc('get_quiz_questions_by_topic', {
                p_topic_id: req.params.topicid
              }).select('*');

            if (error) {
                res.status(500).json({ error: error.message }) 
            };

            res.json(data);

        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }


}