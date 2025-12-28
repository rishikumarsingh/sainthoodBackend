require('dotenv').config();
const userModal = require('../models/authModel');
const jwt = require('jsonwebtoken');

module.exports = {

    async login(req, res) {
        try {
            const { email, password } = req.body;
            const data = await userModal.findOne({ email, password });

            if (!data) {
                return res.status(400).json({
                    status: false,
                    message: 'User not found'
                });
            }

            const token = jwt.sign({ id: data._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

            return res.status(200).json({
                status: true,
                message: 'Login successful',
                name: data.name,
                email: data.email,
                token
            });

        } catch (error) {
            return res.status(400).json({
                status: false,
                message: error.message
            });
        }
    },

    async register(req, res) {
        try {
            const { email } = req.body;
            if (!email) {
                return res.status(500).json({
                    status: false,
                    message: 'Please provide email.',
                });
            }

            const existingUser = await userModal.findOne({ email });
            if (existingUser) {
                return res.status(400).json({
                    status: false,
                    message: 'This email is already registered',
                });
            }

            if (!req.body.role) req.body.role = 2;

            const newUser = new userModal(req.body);
            await newUser.save();

            return res.status(200).json({
                status: true,
                message: 'User registration successful',
            });

        } catch (error) {
            console.error(error);
            return res.status(500).json({
                status: false,
                message: 'Internal server error',
            });
        }
    }
};

