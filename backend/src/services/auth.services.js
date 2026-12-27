import userModel from '../model/user.model.js'
import jwt from 'jsonwebtoken';
import bcrypt from "bcryptjs";

const registerUser = async (name, email, password)=>{
    if (!name || !email || !password) {
        throw new Error("All fields are required");
    }

    const normalizedName = name.trim();
    const normalizedEmail = email.trim();

    if (!normalizedName || !normalizedEmail) {
        throw new Error("All fields are required");
    }

    const alreadyExists = await userModel.findOne({ email: normalizedEmail });
    if (alreadyExists) {
        throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({
        name: normalizedName,
        email: normalizedEmail,
        password: hashedPassword
    });

    const token = jwt.sign({ id: user._id, name : user.name }, process.env.JWT_SECRET, {expiresIn: "1d"});
    return token;
}

const loginUser = async (email, password)=>{
    if (!email || !password) {
        throw new Error("All fields are required");
    }
    const normalizedEmail = email.trim();
    const user = await userModel.findOne({ email: normalizedEmail });
    if (!user) {
        throw new Error("Invalid credentials");
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error("Invalid credentials");
    }
    
    const token = jwt.sign({ id: user._id, name: user.name }, process.env.JWT_SECRET, {expiresIn: "1d"});
    return token;
}

export default { registerUser, loginUser };