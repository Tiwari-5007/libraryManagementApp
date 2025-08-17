import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const JWT_SECRET = process.env.PRIVATEKEY;

export function userTokenVerification(req, res, next) {
	try {
		const authHeader = req.headers["authorization"];
		if (!authHeader || !authHeader.startsWith("Bearer ")) {
			return res
				.status(401)
				.json({ error: "Missing or invalid Authorization header" });
		}

		const token = authHeader.split(" ")[1];
		if (!token || token.trim() === "" || token === undefined) {
			return res.status(401).json({ error: "Token is missing" });
		}
		const decodedToken = jwt.verify(token, JWT_SECRET);
		console.log(!Number(decodedToken.roleId));
		console.log(!Number(decodedToken.userId));
		if (!decodedToken || decodedToken.userId === undefined || decodedToken.roleId === undefined) {
			console.log('Either TokenData is missing or One of the Token Parameter is Missing.');
			return res.status(401).json({
				status: "FAILURE",
				msg: "You are not Authorised to get the Resource, please Contact your Admin.",
			});
		}

		if (decodedToken && Number(decodedToken.roleId) === 1) {
			console.log('Role value is 0');
			return res.status(401).json({
				status: "FAILURE",
				msg: "You are not Authorised to get the Resource, please Contact your Admin.",
			});
		}
		next();
	} catch (err) {
		console.log(err);
		res.status(401).json({
			status: "FAILURE",
			msg: "Invalid or Expire Token!",
		});
	}
}
