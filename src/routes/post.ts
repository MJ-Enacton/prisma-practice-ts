import { Router } from "express";
import { getAllpost, getPostById, handleCreatePost, handleDeletePost, handleUpdatePost } from "../controllers/post.js";

const router = Router()

router.route("/").post(handleCreatePost).get(getAllpost)

router.route("/:id").put(handleUpdatePost).get(getPostById).delete(handleDeletePost)


export default router;