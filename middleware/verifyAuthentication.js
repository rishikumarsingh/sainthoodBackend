require('dotenv').config();
const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
        return res.status(403).json({
            status: false,
            message: 'No token provided',
        });
    }

    // console.log("Token received:", token); 
    // console.log('JWT Secret:', process.env.JWT_SECRET);

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            console.error("Token verification error:", err); // Log the error
            return res.status(401).json({
                status: false,
                message: 'Unauthorized! Invalid token.',
            });
        }
        req.userId = decoded.id;
        next();
    });
};

module.exports = verifyToken;
