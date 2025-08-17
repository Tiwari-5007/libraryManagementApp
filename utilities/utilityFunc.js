import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const tokenGen = (payload = {}) => {
    try{
        if(Object.keys(payload).length === 0) return null;
        const privateKey = process.env.PRIVATEKEY;
        console.log(privateKey);
        if(!privateKey){
            console.log("Function tokenGen | Msg: Missing Private key in the Env file.");
            return null;
        }
        return jwt.sign(payload, privateKey, { algorithm: 'HS256' });
    
    } catch(err){
        console.log("Err",err);
        return null;
    }
}