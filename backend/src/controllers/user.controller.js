import User from "../models/user.model.js";

const registerUser = async (req, res) => {
    try {

        const {email, password} = req.body;

        // Check empty fields
        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Check existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        // Create user
        const user = await User.create({
            
            email,
            password
        });

        // Password response mein nahi bhejna
        const createdUser = await User
            .findById(user._id)
            .select("-password");

        return res.status(201).json({
            message: "Registration successful",
            user: createdUser
        });

    } catch (error) {

        console.log("REGISTER ERROR:", error);

        return res.status(500).json({
            message: "Registration failed"
        });
    }
};

export { registerUser };