import { hash } from "bcrypt";
import { verify } from "jsonwebtoken";
import { User } from "@prisma/client";
import { LoginService } from "../../../src/service/loginService";
import { RegisterRepository } from "../../../src/repository/registerRepository";

jest.mock("../../../src/config/env", () => ({
  env: { JWT_SECRET: "x".repeat(32), JWT_EXPIRES_IN: "1h" },
}));
jest.mock("../../../src/repository/registerRepository");

const repo = jest.mocked(RegisterRepository);

const makeUser = (overrides: Partial<User> = {}): User => ({
  id: "11111111-1111-4111-8111-111111111111",
  name: "John",
  lastName: "Doe",
  email: "email@email.com",
  password: "hashed-password",
  createdAt: new Date(),
  updatedAt: new Date(),
  deletedAt: null,
  ...overrides,
});

describe("Login Service", () => {
  const password = "password123";

  beforeEach(() => {
    process.env.JWT_SECRET = "x".repeat(32);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("should return a valid token on correct credentials", async () => {
    const user = makeUser({ password: await hash(password, 4) });
    repo.findByEmail.mockResolvedValue(user);

    const token = await LoginService.login(user.email, password);

    const payload = verify(token, "x".repeat(32));
    expect(payload).toMatchObject({ id: user.id });
  });

  test("should throw if user does not exist", async () => {
    repo.findByEmail.mockResolvedValue(null);

    await expect(LoginService.login("no@email.com", password)).rejects.toThrow(
      "User not found",
    );
  });

  test("should throw if password is wrong", async () => {
    const user = makeUser({ password: await hash(password, 4) });
    repo.findByEmail.mockResolvedValue(user);

    await expect(LoginService.login(user.email, "wrong-password")).rejects.toThrow(
      "Invalid password",
    );
  });

  test("should throw if JWT secret is not defined", async () => {
    const user = makeUser({ password: await hash(password, 4) });
    repo.findByEmail.mockResolvedValue(user);

    delete process.env.JWT_SECRET;

    await expect(LoginService.login(user.email, password)).rejects.toThrow(
      "JWT secret is not defined",
    );
  });
});
