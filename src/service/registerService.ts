import { RegisterDTO } from "../dto/registerDTO";
import { RegisterRepository } from "../repository/registerRepository";
import bcrypt from "bcrypt";

export class RegisterService {
  static async createRegister(dto: RegisterDTO) {
    const findEmail = await RegisterRepository.findByEmail(dto.email);

    if (findEmail) {
      throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    await RegisterRepository.createRegister({
      ...dto,
      password: hashedPassword,
    });

    return { message: "User registered successfully" };
  }
}
