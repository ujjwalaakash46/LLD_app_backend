import { Request, Response } from 'express';
import { supabase } from '../config/supabase';

export class AuthController {
    async getProfile(req: Request, res: Response) {
        try {
            const { data, error } = await supabase
                  .from("profiles")
                  .select("id, username")
                  .order("updated_at", { ascending: false });
              
                if (error) res.status(500).json({ error: error.message });
              
            res.json(data);
            console.log(data,"------");
            
            // res.json({ user });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
