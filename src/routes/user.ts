import { Router } from "express"
import { handleCreateUser, handleGetUsers, handleUpdateUser, handleGetUserById, handleDeleteUser } from "../controllers/user.js";

const router = Router()

router
    .route("/")
    .get(handleGetUsers)
    .post(handleCreateUser)

router
    .route("/:id")
    .put(handleUpdateUser)
    .get(handleGetUserById)
    .delete(handleDeleteUser)

export default router;