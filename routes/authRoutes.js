
const express = require("express");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const { body, validationResult } = require("express-validator");
const User = require("../models/User");

const router = express.Router();

// USER REGISTRATION
router.post(
    "/register",
    [
        body("name").trim().isLength({ min: 3, max: 50 }),
        body("email").trim().isEmail().normalizeEmail(),
        body("password")
            .isLength({ min: 8, max: 128 })
            .matches(/[A-Z]/)
            .matches(/[a-z]/)
            .matches(/[0-9]/)
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);

            if (!errors.isEmpty()) {
                return res.status(400).json({
                    success: false,
                    message: "Please enter valid details",
                    errors: errors.array()
                });
            }

            const { name, email, password } = req.body;

            if (User.findByEmail(email)) {
                return res.status(409).json({
                    success: false,
                    message: "Email already registered"
                });
            }

            const hashedPassword = await bcrypt.hash(password, 12);

            User.create({
                id: crypto.randomUUID(),
                name,
                email,
                password: hashedPassword,
                createdAt: new Date().toISOString()
            });

            res.status(201).json({
                success: true,
                message: "Registration successful!"
            });

        } catch (error) {
            console.error("Registration Error:", error);

            res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    }
);

// USER LOGIN
router.post(
    "/login",
    [
        body("email").trim().isEmail().normalizeEmail(),
        body("password").isLength({ min: 1, max: 128 })
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);

            if (!errors.isEmpty()) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid login details"
                });
            }

            const { email, password } = req.body;

            const user = User.findByEmail(email);

            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password"
                });
            }

            const isMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password"
                });
            }

            req.session.regenerate((error) => {
                if (error) {
                    return res.status(500).json({
                        success: false,
                        message: "Session creation failed"
                    });
                }

                req.session.userId = user.id;

                req.session.save((saveError) => {
                    if (saveError) {
                        return res.status(500).json({
                            success: false,
                            message: "Session save failed"
                        });
                    }

                    res.json({
                        success: true,
                        message: "Login successful!",
                        user: {
                            name: user.name,
                            email: user.email
                        }
                    });
                });
            });

        } catch (error) {
            console.error("Login Error:", error);

            res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    }
);

// USER LOGOUT
router.post("/logout", (req, res) => {
    if (!req.session) {
        return res.json({
            success: true,
            message: "Logged out successfully"
        });
    }

    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: "Logout failed"
            });
        }

        res.clearCookie("secure.sid");

        res.json({
            success: true,
            message: "Logged out successfully"
        });
    });
});

module.exports = router;
