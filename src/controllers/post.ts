import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import {
  PostIdParams,
  PostBodyParams,
  PostQueryParams,
  PostDTO,
} from "../types/post.js";
import {
  createPost,
  deletePost,
  getAllPost,
  getById,
  updatePost,
} from "../services/post.js";

type GetPosts = Request<{}, {}, {}, PostQueryParams>;
type CreatePost = Request<{}, {}, PostBodyParams, {}>;
type UpdatePost = Request<PostIdParams, {}, PostBodyParams, {}>;
type GetPostById = Request<PostIdParams, {}, {}, {}>;
type DeletePost = Request<PostIdParams, {}, {}, {}>;

export const handleCreatePost = async (req: CreatePost, res: Response) => {
  try {
    const data: PostDTO = req.body;
    const post = await createPost(data);

    return res.status(200).json({
      message: "Post created successfully",
      post,
    });
  } catch (error: any) {
    console.log(error.message);
    return res
      .status(500)
      .json({ error: error.message, message: "Failed to create post" });
  }
};

export const getAllpost = async (req: GetPosts, res: Response) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 3;
    const offset = (page - 1) * limit;

    const search = req.query.search || "";

    const posts = await getAllPost(offset, limit, search);

    return res.status(200).json({
      count: posts.length,
      data: posts,
    });
  } catch (error: any) {
    console.log(error.message);
    return res
      .status(500)
      .json({ error: error.message, message: "Failed to get posts" });
  }
};

export const getPostById = async (req: GetPostById, res: Response) => {
  try {
    const { id } = req.params;

    const post = await getById(id);
    return res.status(200).json({
      post,
    });
  } catch (error: any) {
    console.log(error.message);
    return res
      .status(500)
      .json({ error: error.message, message: "Failed to get post" });
  }
};

export const handleUpdatePost = async (req: UpdatePost, res: Response) => {
  try {
    const { id } = req.params;
    const data: PostDTO = req.body;
    const updatepost = await updatePost(id, data);

    return res.status(200).json({
      message: "Post updated successfully",
      post: updatepost,
    });
  } catch (error: any) {
    console.log(error.message);
    return res
      .status(500)
      .json({ error: error.message, message: "Failed to update post" });
  }
};

export const handleDeletePost = async (req: DeletePost, res: Response) => {
  try {
    const { id } = req.params;
    const post = await deletePost(id);

    return res.status(200).json({
      message: "Post deleted successfully",
      post,
    });
  } catch (error: any) {
    return res
      .status(500)
      .json({ error: error.message, message: "Failed to delete post" });
  }
};
