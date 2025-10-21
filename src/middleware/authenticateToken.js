const jwt = require('jsonwebtoken');
import cookie from 'cookie';

const authenticateToken = (req, res, next) => {
    console.log("Middleware hit");

    const cookies = cookie.parse(req.headers.cookie || '');
    const token = cookies.auth_token;
    console.log("Token from cookies:", token);

    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }

    try {
        // Verify and decode token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Attach only the essential properties to req.user
        req.user = { userId: decoded.userId, role: decoded.role }; 
        
        console.log("Decoded JWT:", req.user);
        next();
    } catch (error) {
        console.error("Token verification failed:", error);
        res.status(403).json({ message: "Invalid token" });
    }
};

module.exports = authenticateToken;
