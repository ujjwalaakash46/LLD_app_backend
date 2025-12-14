import { Request, Response } from 'express';
import { supabase } from '../config/supabase';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const judge0BaseUrl = process.env.JUDGE0_URL!;

export class CodeController {
    async executeCode(req: Request, res: Response) {
        console.log("trying");
        
        try {
                const { code, main } = req.body;

                const source_code = (main).replace(/\n/g, "") +"\n"+ (code).replace(/\n/g, "");
                console.log(source_code,"------source_code");
                

                // const response :any = await axios.post(`${judge0BaseUrl}/submissions/?base64_encoded=false&wait=true`, 
                //     {
                //         language_id: 62,
                //         source_code,
                //     });

            // res.json(response.data);
        
            // console.log(response.data,"------judge0");
            
            // res.json({ user });

            res.status(300).json({ error: "judge0 is not active" });
        } catch (error: any) {
            res.status(300).json({ error: error.message });
        }
    }
}