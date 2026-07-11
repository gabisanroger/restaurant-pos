import prisma from "../../database/prisma";
import { hashPassword, comparePassword } from "../../utils/password";
import { generateToken } from "../../utils/jwt";

export async function register(
  username: string,
  password: string,
  fullName: string,
  roleId: number
) {
  const existing = await prisma.user.findUnique({
    where: { username },
  });

  if (existing) {
    throw new Error("Username already exists");
  }

  const hashedPassword = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      username,
      password: hashedPassword,
      fullName,
      roleId,
    },
  });

  return user;
}

export async function login(
  username: string,
  password: string
) {
  const user = await prisma.user.findUnique({
    where: { username },
    include: { role: true },
  });

  if (!user) {
    throw new Error("Invalid username or password");
  }

  const valid = await comparePassword(password, user.password);

  if (!valid) {
    throw new Error("Invalid username or password");
  }

  const token = generateToken({
    id: user.id,
    username: user.username,
    role: user.role.name,
  });

  return {
    token,
    user,
  };
}