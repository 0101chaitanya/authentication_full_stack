const express = require("express");
const router = express.Router();
const UserSchema = require("../models/UserSchema")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const generateTokens = (user) => {
    const accessToken = jwt.sign({
        id: user._id, email: user.email
    }, process.env.JWT_SECRET, {expiresIn: "15m"});


    const refreshToken = (user) => {
        const accessToken = jwt.sign({
            id: user._id, email: user.email
        }, process.env.JWT_REFRESH_SECRET, {expiresIn: "4d"});
    }
    return {
        accessToken,
        refreshToken
    }
}
router.post("/register", async (req, res) => {
    const {name, email, password, mobile} = req.body;
    try {
        const existingUser = await UserSchema.findOne({email})
        if (existingUser) {
            return res.status(400).json({"message": "Email already existing"})
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new UserSchema({
            name, password: hashedPassword, email, mobile: Number(mobile),
        })
        await newUser.save();
        return res.status(201).json({"message": "User created successfully"})
    } catch (err) {
        console.log(err);

        return res.status(500).json({"message": "Server Error"})
    }
})

router.post("/login", async (req, res) => {
    const {email, password} = req.body;
    try {
        const user = await UserSchema.findOne({email})
        if (!user) {
            return res.status(404).json({
                "message": "User not found login once again"
            })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({
                "message": "Incorrect password"
            })
        }

        const {accessToken, refreshToken} = generateTokens(user)
        // console.log("from login route", t)

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            path: "/",
            secure: false,
            sameSite: "lax"
        })
        return res.status(200).json({
            message: "User logged in successfully",
            token: accessToken
        })

    } catch (err) {
        console.log("Internal server error for login route", err);
        return res.status(500).json({"message": "Internal Server Error"})
    }
})

router.post("/refresh-token", async (req, res) => {
        const {refreshToken: token} = req.cookies;
        //const token = req.cookies.refreshToken;
        console.log(token)

        if (!token) {
            return res.status(404).json({"message": "No token in the cookie"})
        }
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await UserSchema.findById(decoded.id)
            const newAccessToken = jwt.sign({
                id: user._id, email: user.email,
            }, process.env.JWT_SECRET, {expiresIn: "15m"});
            return res.json({
                accessToken: newAccessToken,
                user: {id: user._id, email: newAccessToken}
            })
        } catch (err) {
            console.log(`while creating the new token in refresh route ${err}`);
            return res.status(500).json({"message": "Internal Server Error"})
        }
    }
)
module.exports = router;
