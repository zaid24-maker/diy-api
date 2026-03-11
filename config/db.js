const mongoose = require("mongoose");
const dns = require("dns");


dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
    } catch (error) {
        console.error("Error connecting to mongoDB:", error);
        process.exit(1);
    }
};

module.exports = connectDB;