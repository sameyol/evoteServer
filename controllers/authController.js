// server/controllers/authController.js
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const checkVoterCard = async (req, res) => {
    const { voterCardNumber } = req.body; // Extract voterCardNumber from request body

    // Basic validation
    if (!voterCardNumber) {
        return res.status(400).json({ message: 'Voter Card Number is required.' });
    }

    try {
        // Find a user with the given voterCardNumber
        const user = await User.findOne({ voterCardNumber });
        // Respond with whether the voter card number exists
        res.json({ exists: !!user }); // !!user converts user object to boolean
    } catch (error) {
        console.error(error.message); // Log the error
        res.status(500).json({ msg: 'Server error' }); // Consistent error response
    }
};

export const register = async (req, res) => {
    // Added voterCardNumber to destructuring if it's part of registration
    const { fullName, email, password, confirmPassword, voterCardNumber } = req.body;

    try {
        // Basic validation for required fields
        if (!fullName || !email || !password || !confirmPassword || !voterCardNumber) {
            return res.status(400).json({ msg: 'Please enter all required fields.' });
        }

        // Check if passwords match
        if (password !== confirmPassword) {
            return res.status(400).json({ msg: 'Passwords do not match.' });
        }

        // Optional: Add password complexity/length check
        if (password.length < 6) {
            return res.status(400).json({ msg: 'Password must be at least 6 characters long.' });
        }

        // Check if user already exists with email
        let userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ msg: 'User with this email already exists.' });
        }

        // Check if voter card number is already registered
        userExists = await User.findOne({ voterCardNumber });
        if (userExists) {
            return res.status(400).json({ msg: 'This voter card number is already registered.' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            fullName,
            email,
            password: hashedPassword,
            voterCardNumber, // Include voterCardNumber when creating user
        });

        // Sign JWT
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: '1d',
        });

        res.status(201).json({
            token,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                voterCardNumber: user.voterCardNumber, // Include voterCardNumber in response
            },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error. Please try again later.' }); // More user-friendly message
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        // Basic validation
        if (!email || !password) {
            return res.status(400).json({ msg: 'Please enter both email and password.' });
        }

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: 'Invalid credentials.' }); // More general message for security

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials.' }); // More general message for security

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
            expiresIn: '1d',
        });

        res.json({
            token,
            user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role },
        });
    } catch (err) {
        console.error(err); // Log the error for debugging
        res.status(500).json({ msg: 'Server error. Please try again later.' });
    }
};