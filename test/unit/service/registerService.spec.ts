import bcrypt from "bcrypt";
import { RegisterService } from "../../../src/service/registerService";
import { RegisterRepository } from "../../../src/repository/registerRepository";
import { RegisterDTO } from "../../../src/dto/registerDTO";

jest.mock("../../../src/repository/registerRepository");

const repo = jest.mocked(RegisterRepository);

const dto: RegisterDTO = {
  name: "John",
  lastName: "Doe",
  email: "email@email.com",
  password: "password",
};

describe("Register Service", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("should create a new register successfully", async () => {
    repo.findByEmail.mockResolvedValue(null);
    repo.createRegister.mockResolvedValue({
      id: '4326543654e743e4e',
      ...dto,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    });

    const result = await RegisterService.createRegister(dto);

    expect(result).toEqual({ message: "User registered successfully" });

    const saved = repo.createRegister.mock.calls[0][0];
    expect(saved.password).not.toBe(dto.password);
    expect(await bcrypt.compare(dto.password, saved.password)).toBe(true);
  });

  test("should throw an error if email already exists", async () => {
    repo.findByEmail.mockResolvedValue({
      id: '4326543654e743e4e',
      ...dto,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    });

    await expect(RegisterService.createRegister(dto)).rejects.toThrow(
      "Email already exists",
    );
    expect(repo.createRegister).not.toHaveBeenCalled();
  });
});
