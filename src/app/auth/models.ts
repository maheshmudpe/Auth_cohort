import { z } from 'zod';


export const SignUpPayloadModel = z.object({

    firstName: z.string().min(2),
    lastName: z.string().nullable().optional(),
    email:z.email(),
    password:z.string().min(6),
    
})



export const SigninPayloadModel = z.object({
    email:z.email(),
    password:z.string().min(6),

})