
const User = require("../models/User");

const authMiddleware = (req, res, next) => {
    if (!req.session || !req.session.userId) {
        return res.status(401).json({
            success: false,
            message: "Please login to access this page"
        });
    }

    const user = User.findById(req.session.userId);

    if (!user) {
        return req.session.destroy(() => {
            res.status(401).json({
                success: false,
                message: "User not found. Please login again."
            });
        });
    }

    req.user = {
        id: user.id,
        name: user.name,
        email: user.email
    };

    next();
};

module.exports = authMiddleware;
