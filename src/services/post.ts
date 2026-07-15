import { prisma } from "../config/prisma.js";
import { PostDTO } from "../types/post.js";

export const createPost = async (data: PostDTO) => {
  return await prisma.post.create({
    data,
  });
};

export const getAllPost = async (
  skip: number,
  take: number,
  search: string,
) => {
  return await prisma.post.findMany({
    skip,
    take,
    where: {
      OR: [
        { title: { contains: search, mode: "insensitive" } },
        { content: { contains: search, mode: "insensitive" } },
      ],
    },
    include: {
      author: true,
    },
  });
};

export const updatePost = async (id: string, data: PostDTO) => {
  return await prisma.post.upsert({
    where: {
      id,
    },
    update: { ...data },
    create: { ...data },
  });
};

export const deletePost = async (id: string) => {
  return await prisma.post.delete({
    where: {
      id,
    },
  });
};

export const getById = async (id: string) => {
  return await prisma.user.findUnique({
    where: {
      id,
    },
  });
};
