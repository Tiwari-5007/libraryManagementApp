import { tokenGen } from '../utilities/utilityFunc.js';
import { createUser,getUserByFil } from '../repositories/userRepository.js';

export async function userSignup(req, res) {
    try {
        if (!req.body) return res.status(400).json({ status: "Failure", msg: "Mandatory Params are Missing" });
        const { email, username, pass, mobile } = req.body;
        if (!email || !username || !pass || !mobile) return res.status(400).json({ status: "Failure", msg: "Mandatory Params are Missing" });

        // Check if there is a user exists for this Email Id.
        let result = await getUserByFil({email, password: pass});
        if(result.length > 0){
            return res.status(400).json({status: "FAILURE", msg: "User already exists with this Email Address."});
        }

        const id = await createUser({ email, username, password: pass, mobile });
        if(id){
            return res.status(201).json({status: "SUCCESS", msg: "User Created Successfully", data: { userId: id}});
        }
    } catch (err) {
        console.log("Error", err);
        res.status(500).json({ status: "FAILURE", msg: "Something went wrong please try again after some time" });
    }
}

export async function userLogin(req, res) {
    try {
        if (!req.body) return res.status(400).json({ status: "Failure", msg: "Mandatory Params are Missing" });
        const { email, pass } = req.body;

        if (!email || !pass) return res.status(400).json({ status: "Failure", msg: "Mandatory Params are Missing" });

        // Check if the User exists for the provided email Id and Password
        let result = await getUserByFil({email, password: pass});
        if(result.length === 0){
            return res.status(400).json({status: "FAILURE", msg: "Either username or password is Incorrect"});
        }

        if(result.length > 1){
            console.log("More than One rwos are returned for the provided email and Password, Result Set: ", result);
            return res.status(400).json({status: "FAILURE", msg: "Either username or password is Incorrect"});
        }

        const token = tokenGen({userId: result[0].id, roleId: result[0].roleid});
        if(!token){
            throw new Error("Error Creating Token");
        }

        // Success
        res.status(200).json({
            status: "SUCCESS", msg: "", data: {
                token
            }
        });
    } catch (err) {
        console.log("Error", err);
        res.status(500).json({ status: "FAILURE", msg: "Something went wrong please try again after some time" });
    }
}