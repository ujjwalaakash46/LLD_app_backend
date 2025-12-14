import { Request, Response } from 'express';
import { supabase } from '../config/supabase';

export class QuestionController {

    async fetchQuestions(req: Request, res: Response) {
        
        try {
            const { data, error } = await supabase
            .rpc('get_questions_with_design_patterns', {})
            .select('*');

            if (error) {
                res.status(500).json({ error: error.message }) 
            };

            res.json(data);

        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async fetchQuestion(req: Request, res: Response) {

        const { questionid } = req.params;
        
        try {
            const { data, error } = await supabase
            .from("question")
            .select("*")
            .eq('id', questionid)
            .single();

            console.log(data, 'darta');
            

            if (error) {
                res.status(500).json({ error: error.message }) 
            };

            res.json(data);

        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async fetchQuestionSection(req: Request, res: Response) {

        const { questionid } = req.params;
        
        try {
            const { data, error } = await supabase
            .from("section")
            .select("*")
            .eq('questionid', questionid);

            if (error) {
                res.status(500).json({ error: error.message }) 
            };
            res.json(data);

        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async fetchAnswer(req: Request, res: Response) {
        const { questionid } = req.params;
        try {
            const { data, error } = await supabase
                .from("section")
                .select("*")
                .eq('solutionid', questionid);

            if (error) res.status(500).json({ error: error.message });

            res.json(data);

        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

}