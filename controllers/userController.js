const asyncHandler = require("express-async-handler");
const User = require("../models/userModels");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken"); 

//;description Resgister a User
// routes GET /api/users/register
// @access public
const resgisterUser = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        res.status(400);
        throw new Error("All Fields are mandatory !");
    } 
    const userAvailable  = await User.findOne({ email });
    if (userAvailable) {
        res.status(400);
        throw new Error("User already available!")
    }
// Hash password
    const hashPassword = await bcrypt.hash(password, 10);
    console.log("Hash Password :", hashPassword);
    const user = await User.create({
        username,
        email,
        password: hashPassword,
    })
    console.log("User created : ", user);
    if (user) {
        res.status(201).json({ _id: user.id, email: user.email });
    } else {
        res.status(400);
        throw new Error("user data is not valid")
    }
    
});

//description Login a User
// routes GET /api/users/login
// @access public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if ( !email || !password) {
        res.status(400);
        throw new Error("All Fields are mandatory !");
    } 
    const user  = await User.findOne({ email });
    if (user && await bcrypt.compare(password, user.password)) {
        const accessToken = jwt.sign(
            {
                user: {
                    username: user.username,
                    email: user.email,
                    id: user.id,
                }
            }, 
            "mehroseSecretoken123",
            { expiresIn: "1m" }
        );
        res.status(200).json({ accessToken });
    } else {
        res.status(401);
        throw new Error("Email or Password is not valid");
    }
});

//description current a Current
// routes GET /api/users/Current
// @access public
const currentUser = asyncHandler(async (req, res) => {
    res.json({ message: "Current User Info" });
});

module.exports = { resgisterUser, loginUser, currentUser };