const mongoose = require("mongoose");

// const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URI);
//         console.log("MongoDB connected");
//     } catch (error) {
//         console.error("DB connection failed", error);
//         process.exit(1);
//     }
// };

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI_Atlas);
        console.log("MongoDB Atlas connected");
    } catch (error) {
        console.error("MongoDB connection failed", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
