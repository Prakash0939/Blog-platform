"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const postController_1 = require("../controllers/postController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const router = express_1.default.Router();
router.route('/')
    .get(postController_1.getPosts)
    .post(authMiddleware_1.protect, postController_1.createPost);
router.route('/:slug')
    .get(postController_1.getPostBySlug);
router.route('/:id')
    .put(authMiddleware_1.protect, postController_1.updatePost)
    .delete(authMiddleware_1.protect, postController_1.deletePost);
exports.default = router;
