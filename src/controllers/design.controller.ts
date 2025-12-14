import { Request, Response } from 'express';
import { supabase } from '../config/supabase';

export class DesignController {
    async patternsList(req: Request, res: Response) {

        try {
            const { data, error } = await supabase
                  .from("design_patterns")
                  .select("*");
              
                if (error) res.status(500).json({ error: error.message });
              
            res.json(data);
            
            // res.json({ user });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    // async principlesList(req: Request, res: Response) {
    //     try {
    //         const { data, error } = await supabase
    //               .from("foundational_principles")
    //               .select("*");
              
    //             if (error) res.status(500).json({ error: error.message });
              
    //         res.json(data);
            
    //         // res.json({ user });
    //     } catch (error: any) {
    //         res.status(400).json({ error: error.message });
    //     }
    // }


    async topics(req: Request, res: Response) {
        try {
            const { topicId } = req.params;
            const { data, error } = await supabase
                  .from("topic")
                  .select("*");
              
                if (error) res.status(500).json({ error: error.message });
              
            res.json(data);
            
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async topicById(req: Request, res: Response) {
        try {

            const { topicId } = req.params;

            const { data, error } = await supabase
                .from('topic')
                .select('*')
                .eq('id', topicId)
                .single();
              
                if (error) res.status(500).json({ error: error.message });
              
            res.json(data);
            
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async topicByUri(req: Request, res: Response) {
        try {

            const { uri } = req.params;

            const { data, error } = await supabase
                .from('topic')
                .select('*')
                .eq('uri', uri)
                .single();
              
                if (error) res.status(500).json({ error: error.message });
              
            res.json(data);
            
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async sections(req: Request, res: Response) {
        try {
            const { topicId } = req.params;

            const { data: topic, error: topicError } = await supabase
                .from('topic')
                .select('*')
                .eq('id', topicId)
                .single();

            if (topicError) {
                res.status(500).json({ error: topicError.message });
                return;
            }

            const { data: sections, error: sectionsError } = await supabase
                .from('section')
                .select('*')
                .eq('topicid', topicId);

            if (sectionsError) {
                res.status(500).json({ error: sectionsError.message });
                return;
            }

            res.json({ topic, sections });
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

}