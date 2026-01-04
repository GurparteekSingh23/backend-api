const express = require("express");
const {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser
} = require("../controllers/user.controller");

const auth = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", auth, getUsers);   // 🔐 PROTECTED
router.post("/", createUser); // optional
router.get("/:id", auth, getUserById);
router.put("/:id", auth, updateUser);
router.delete("/:id", auth, deleteUser); 

module.exports = router;
