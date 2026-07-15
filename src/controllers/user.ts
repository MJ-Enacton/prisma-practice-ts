import { Request, Response } from "express";
import { UserIdParams, UserBodyParams, UserQueryParams, UserDTO } from "../types/user.js";
import { createUser, deleteUser, getAllUsers, getById, updateUser } from "../services/user.js";

type GetUsers = Request<{}, {}, {}, UserQueryParams>
type CreateUser = Request<{}, {}, UserBodyParams, {}> 
type UpdateUser = Request<UserIdParams, {}, UserBodyParams, {}> 
type GetUserById = Request<UserIdParams, {}, {}, {}> 
type DeleteUser = Request<UserIdParams, {}, {}, {}> 

export const handleGetUsers = async (req: GetUsers, res: Response) => {
  try {
    const page = Number(req.query.page) || 1
    const limit= Number(req.query.limit) || 3
    const offset = (page - 1) * limit;

    const search = req.query.search || "";
    
    const users = await getAllUsers( offset, limit, search)

    return res.status(200).json({
      count: users.length,
      data: users,
    });
  } catch (error: any) {
    return res
      .status(500)
      .json({ error: error.message, message: "Failed to fetch users" });
  }
};

export const handleCreateUser = async (req: CreateUser, res: Response) => {
  try {
    const data: UserDTO = req.body;
    const user = await createUser(data);
    
    return res.status(201).json(user);
  } catch (error: any) {
    console.log(error.message);
    return res
      .status(500)
      .json({ error: error.message, message: "Failed to create user" });
  }
};

export const handleUpdateUser = async (
  req: UpdateUser,
  res: Response,
) => {
  try {
    const data: UserDTO = req.body;
    const { id } = req.params;

    const user = await updateUser(id, data);
    return res.status(200).json(user);
  } catch (error: any) {
    console.log(error.message);
    return res
      .status(500)
      .json({ error: error.message, message: "Failed to update user" });
  }
};
export const handleGetUserById = async (
  req: GetUserById,
  res: Response,
) => {
  try {
    const { id } = req.params;

    const user = await getById(id)

    return res.status(200).json(user);
  } catch (error: any) {
    console.log(error.message);
    return res
      .status(500)
      .json({ error: error.message, message: "Failed to fetch user" });
  }
};

export const handleDeleteUser = async (
  req: DeleteUser,
  res: Response,
) => {
  try {
    const { id } = req.params;
    const user = await deleteUser(id)
    return res.status(200).json(user);
  } catch (error: any) {
    console.log(error.message);
    return res
      .status(500)
      .json({ error: error.message, message: "Failed to delete user" });
  }
};
