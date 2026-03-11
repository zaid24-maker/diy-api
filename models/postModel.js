const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
            maxlength: [100, "Title cannot exceed 100 characters"]
        },
        content: {
            type: String,
            required: [true, "Content is required"],
            maxlength: [5000, "Content cannot exceed 5000 characters"]
        },
        author: {
            type: String,
            required: [true, "Author is required"],
            trim: true,
            maxlength: [50, "Author name cannot exceed 50 characters"]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Post", postSchema);