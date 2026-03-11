const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
const { postValidationRules, validate } = require("../middleware/validatePost");
const protect = require("../middleware/authMiddleware");

router.get("/", postController.getAllPosts);
router.get("/:id", postController.getPostById);
router.post("/", protect, postValidationRules, validate, postController.createPost);
router.patch("/:id", protect, postValidationRules, validate, postController.updatePost);
router.delete("/:id", protect, postController.deletePost);

module.exports = router;
