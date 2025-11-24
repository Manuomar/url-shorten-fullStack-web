import { User } from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
export const loginUser = async (req, res) => {
  const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: 'Invalid username or password' });
        }   
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid username or password' });
        }
        return res.status(200).json({ message: 'Login successful', user });
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error: error.message });
    }

};

export const registerUser = async(req, res) => {
    const { username, password, email } = req.body;
    try {
       const existingUser =  await User.findOne({ username })
       // Check if user already exists
       if (existingUser) {
        return res.status(400).json({ message: 'Username already taken' });
      }
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        //token 
        const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: '7d' });
        // Create new user
       const newuser = await User.create({
            username,
            password: hashedPassword,
            email,
            token
        });
        res.cookie('token',token);
        return res.status(201)
        .json({ message: 'User registered successfully', user: newuser });
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error: error.message });
}
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}, '-password'); // Exclude passwords    
        res.status(200).json({ users });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }   
};
