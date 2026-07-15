import { prisma } from "../config/prisma.js";
import { UserDTO } from "../types/user.js";

export const createUser = async (data: UserDTO) => {
  return await prisma.user.create({
    data,
  });
};

export const getAllUsers = async (
  skip: number,
  take: number,
  search: string,
) => {
  return await prisma.user.findMany({
    skip,
    take,
    where: {
      OR: [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
      ],
    },
  });
};

export const updateUser = async (id: string, data: UserDTO) => {
  return await prisma.user.update({
    where: {
      id,
    },
    data,
  });
};

export const deleteUser = async (id: string) => {
  return await prisma.user.delete({
    where: {
      id,
    },
  });
}

export const getById = async (id: string) => {
    return await prisma.user.findUnique({
        where: {
            id
        }
    })
}