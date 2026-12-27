import userService from '../services/auth.services.js';

const checkAuth = async (req, res) => {
    return res.status(200).json({
        user: req.user
    });
};

const register = async (req, res)=>{
    try {
        const { name, email, password } = req.body;
        const token = await userService.registerUser(name, email, password);
        res.cookie("token", token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
        })
        return res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
}

const login = async (req, res)=>{
    try {
        const { email, password } = req.body;
        const token = await userService.loginUser(email, password);
        res.cookie("token", token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
        })
        return res.status(200).json({ 
            message: "User logged in successfully",
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
}

const logout = async (req, res) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(400).json({ message: "No token found" });
    }
    res.clearCookie("token", {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        path: "/"
    });
    res.status(200).json({ message: "User logged out successfully" });
    
}

export default { checkAuth, register, login, logout };