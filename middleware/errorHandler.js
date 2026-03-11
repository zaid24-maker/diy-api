const errorHandler = (err, req, res, next) => {
    console.log(err.stack);

    // mongoose bad id error
    if (err.name === "CastError") {
        return res.status(400).json({ message: "Invalid ID format"});
    }

// mongoose validation error
if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ messages: messages});
}

// default server error
res.status(err.status || 500).json({
    message: err.message || "Internal Server Error"
});
};

module.exports = errorHandler;