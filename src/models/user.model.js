const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "User with given username already exists"],
        required: true
    },

    email: {
        type: String,
        unique: [true, "Account with this email already exists"],
        required: true
    },

    password: {
        type: String,
        required: true,
    }
})