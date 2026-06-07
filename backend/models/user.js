const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    avatar: {
        type: String,
        default: "https://cdn-icons-png.flaticon.com/128/3177/3177440.png"
    },
    role: {
        type: String,
        default: "user",
        enum: ["user", "admin"]
    },
    favourites: [
        {
            type: mongoose.Types.ObjectId,
            ref: "Book" // match your Book model
        }
    ],
    cart: [
        {
            book: { type: mongoose.Types.ObjectId, ref: "Book" },
            quantity: { type: Number, default: 1 }
        }
    ],
    orders: [
        {
            book: { type: mongoose.Types.ObjectId, ref: "Book" },
            quantity: { type: Number, default: 1 },
            orderedAt: { type: Date, default: Date.now }
        }
    ]
}, { timestamps: true }); // adds createdAt and updatedAt automatically

const User = mongoose.model("User", userSchema);
module.exports = User;
