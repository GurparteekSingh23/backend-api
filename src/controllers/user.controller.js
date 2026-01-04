// const users = [];

// const getUsers = (req, res) => {
//     res.status(200).json(users);
// };

// const createUser = (req, res) => {
//     const user = {
//         id: Date.now(),
//         ...req.body
//     };

//     users.push(user);

//     res.status(201).json(user);
// };

// const getUserById = (req, res) => {
//     const id = req.params.id;
//     const user = users.find(u => u.id == id);

//     if (!user) {
//         return res.status(404).json({ message: "User not found" });
//     }

//     res.json(user);
// };

// module.exports = {
//     getUsers,
//     createUser,
//     getUserById
// };
const User = require("../models/user.model");

const createUser = async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select("-_id -password -__v"); // hide sensitive fields

        // create small numeric id for response
        const response = users.map((user, index) => ({
            id: index + 1,     // 👈 small sequential id
            ...user.toObject()
        }));

        res.json(response);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getUserById = async (req, res) => {
    try {
        const serialId = parseInt(req.params.id);

        if (isNaN(serialId) || serialId <= 0) {
            return res.status(400).json({ message: "Invalid serial id" });
        }

        // 1️⃣ Get users in fixed order
        const users = await User.find()
            .sort({ createdAt: 1 })
            .select("-_id -password -__v");

        // 2️⃣ Pick user using serial id
        const user = users[serialId - 1];

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // 3️⃣ Send response with same serial id
        res.json({
            id: serialId,
            ...user.toObject()
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// UPDATE USER
const updateUser = async (req, res) => {
    try {
        const serialId = parseInt(req.params.id);

        // 1️⃣ Get users in fixed order
        const users = await User.find().sort({ createdAt: 1 });

        // 2️⃣ Find user by serial id
        const user = users[serialId - 1];
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // 3️⃣ Update using Mongo _id
        const updatedUser = await User.findByIdAndUpdate(
            user._id,
            req.body,
            { new: true, runValidators: true }
        ).select("-password -__v");

        res.json({
            id: serialId,
            ...updatedUser.toObject()
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE USER
const deleteUser = async (req, res) => {
    try {
        const serialId = parseInt(req.params.id);

        // 1️⃣ Get users in fixed order
        const users = await User.find().sort({ createdAt: 1 });

        // 2️⃣ Find user by serial id
        const user = users[serialId - 1];
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // 3️⃣ Delete using Mongo _id
        await User.findByIdAndDelete(user._id);

        res.json({ message: `User with id ${serialId} deleted successfully` });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
};
