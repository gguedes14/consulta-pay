import { prisma } from "../database/prisma";
import { Prisma, User } from "@prisma/client";

export class RegisterRepository {
  static async createRegister(data: Prisma.UserCreateInput): Promise<User> {
    return prisma.user.create({
      data,
    });
  }

  static async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: {
        email,
      },
    });
  }
}
