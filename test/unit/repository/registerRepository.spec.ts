import { RegisterRepository } from "../../../src/repository/registerRepository";
import { prisma } from "../../../src/database/prisma";

jest.mock("../../../src/database/prisma", () => ({
  prisma: {
    user: {
      create: jest.fn(),
      findUnique: jest.fn(),
    },
  },
}));

describe("Register repository", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("should create a new user", async () => {
    const userData = {
      name: "John",
      lastName: "Doe",
      email: "email@email.com",
      password: "password",
    };

    const createdUser = {
      id: '4326543654e743e4e',
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    };

    jest.spyOn(prisma.user, "create").mockResolvedValue(createdUser);

    const result = await RegisterRepository.createRegister(userData);

    expect(prisma.user.create).toHaveBeenCalledWith({ data: userData });
    expect(result).toEqual(createdUser);
  });

  test("should find a user by email", async () => {
    const email = "email@email.com";
    const foundUser = {
      id: '4326543654e743e4e',
      name: "John",
      lastName: "Doe",
      email,
      password: "password",
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    };

    jest.spyOn(prisma.user, "findUnique").mockResolvedValue(foundUser);

    const result = await RegisterRepository.findByEmail(email);

    expect(prisma.user.findUnique).toHaveBeenCalledWith({ where: { email } });
    expect(result).toEqual(foundUser);
  });

  test("should return null if user is not found by email", async () => {
    const email = "email@email.com";
    jest.spyOn(prisma.user, "findUnique").mockResolvedValue(null);

    const result = await RegisterRepository.findByEmail(email);

    expect(prisma.user.findUnique).toHaveBeenCalledWith({ where: { email } });
    expect(result).toBeNull();
  });
});
