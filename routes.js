const express = require("express");
const router = express.Router();

const authController = require("./Controller/authController");
const postController = require("./Controller/postController");

router.post("/register", authController.registerUser);

router.post("/login", authController.loginUser);

router.post("/createPost", postController.addPost);
