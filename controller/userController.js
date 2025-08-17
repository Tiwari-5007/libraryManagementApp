import { createUser, getAllUsers, getUserByFil, updateUser, deleteUser } from "../repositories/userRepository.js";

export const handleGetAllUsers = async (req, res) => {
    try {
        const users = await getAllUsers();
        console.log(users);
        res.status(200).json({
            status: "SUCCESS",
            msg: "",
            data: {
                users
            }
        });
    } catch (err) {
        console.log("Error", err);
        res.status(500).json({ status: "FAILURE", msg: "Something went wrong please try again after some time" });
    }

}

export const handleGetUserByFilter = async (req, res) => {
    try {
        let { id } = req.params;
        if (!id || !Number.isInteger(Number(id))) {
            return res.status(400).json({ status: "FAILURE", msg: "Invalid or Missing Id" });
        }

        let user = await getUserByFil({ id });
        console.log("One User: ", user);
        if (user.length === 0) {
            return res.status(404).json({
                status: "FAILURE",
                msg: "User with Id 2 not found",
                data: null
            });
        }

        res.status(200).json({
            status: "SUCCESS",
            msg: "",
            data: {
                user: user[0]
            }

        });
    } catch (error) {
        console.log("Error", error);
        res.status(500).json({ status: "FAILURE", msg: "Something went wrong please try again after some time" });
    }
}

export const handleCreateNewUser = async (req, res) => {
    try {
        if (!req.body) return res.status(400).json({ status: "Failure", msg: "Mandatory Params are Missing" });
        const { email, username, pass, mobile } = req.body;
        if (!email || !username || !pass || !mobile) return res.status(400).json({ status: "Failure", msg: "Mandatory Params are Missing" });

        // Check if there is a user exists for this Email Id.
        let result = await getUserByFil({ email, password: pass });
        if (result.length > 0) {
            return res.status(400).json({ status: "FAILURE", msg: "User already exists with this Email Address." });
        }

        const id = await createUser({ email, username, password: pass, mobile });
        if (id) {
            return res.status(201).json({ status: "SUCCESS", msg: "User Created Successfully", data: { userId: id } });
        }
    } catch (err) {
        console.log("Error", err);
        res.status(500).json({ status: "FAILURE", msg: "Something went wrong please try again after some time" });
    }
}

export const handleUpdateUser = async (req, res) => {
    const userId = parseInt(req.params.id, 10);

    // 1. Ensure we got an ID
    if (!userId || isNaN(userId)) {
        return res.status(400).json({
            status: "FAILURE",
            msg: "Invalid user ID",
        });
    }

    const { username, email, mobile, password, roleid, ...rest } = req.body;

    // 2. Check for disallowed fields
    if (Object.keys(rest).length > 0) {
        return res.status(400).json({
            status: "FAILURE",
            msg: "Invalid fields in request body",
        });
    }

    // 3. Validate fields (only if provided)
    if (username !== undefined) {
        if (typeof username !== "string" || username.length < 3) {
            return res.status(400).json({
                status: "FAILURE",
                msg: "Username must be a string with at least 3 characters",
            });
        }
    }

    if (email !== undefined) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (typeof email !== "string" || !emailRegex.test(email)) {
            return res.status(400).json({
                status: "FAILURE",
                msg: "Email must be a valid email address",
            });
        }

        // uniqueness check
        const existingUserWithProvidedEmail = await getUserByFil({ email });
        if (existingUserWithProvidedEmail.length > 0 && existingUserWithProvidedEmail[0].id != userId) {
            return res.status(400).json({
                status: "FAILURE",
                msg: "Email already in use by another user",
            });
        }
    }

    if (mobile !== undefined) {
        const mobileRegex = /^[0-9]{10}$/; // simple 10-digit check
        if (typeof mobile !== "string" || !mobileRegex.test(mobile)) {
            return res.status(400).json({
                status: "FAILURE",
                msg: "Mobile must be a valid 10-digit number",
            });
        }
    }

    if (password !== undefined) {
        if (typeof password !== "string" || password.length < 6) {
            return res.status(400).json({
                status: "FAILURE",
                msg: "Password must be at least 6 characters long",
            });
        }
    }

    if (roleid !== undefined) {
        const numRoleId = Number(roleid);

        if (!Number.isInteger(numRoleId) || (numRoleId !== 0 && numRoleId !== 1)) {
            return res.status(400).json({
                status: "FAILURE",
                msg: "Invalid roleId, must be 0 or 1",
            });
        }
    }

    try {

        const isUserExists = await getUserByFil({ id: userId });
        if (isUserExists.length === 0) {
            return res.status(404).json({
                status: "FAILURE",
                msg: "User with Id 2 not found",
                data: null
            });
        }

        const updatedUser = await updateUser(userId, { username, email, mobile, password, roleid });

        return res.json({
            status: "SUCCESS",
            msg: "User updated successfully",
            data: {
                id: userId,
                ...(username && { username }),
                ...(email && { email }),
                ...(mobile && { mobile }),
                ...(password && { password }),
                ...(roleid && { roleid }),
            },
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            status: "FAILURE",
            msg: "Something went wrong",
        });
    }

}

export const handleDeleteUser = async (req, res) => {
    try {
        let { id } = req.params;
        if (!id || !Number.isInteger(Number(id))) {
            return res.status(400).json({ status: "FAILURE", msg: "Invalid or Missing Id" });
        }

        let user = await getUserByFil({ id });
        if (user.length === 0) {
            return res.status(404).json({
                status: "FAILURE",
                msg: `User not found`,
            });
        }

        await deleteUser(id);
        res.status(200).json({
            status: "SUCCESS",
            msg: "User deleted successfully"
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            status: "FAILURE",
            msg: "Something went wrong",
        });
    }

}