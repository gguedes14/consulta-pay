import { compare } from "bcrypt";
import { sign } from "jsonwebtoken";
import { RegisterRepository } from "../repository/registerRepository";
import { env } from "../config/env";

export class LoginService {
  static async login(email: string, password: string): Promise<string> {
    const user = await RegisterRepository.findByEmail(email);

    if (!user) {
      throw new Error("User not found");
    }

    const validatePassword = await compare(password, user.password);

    if (!validatePassword) {
      throw new Error("Invalid password");
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JWT secret is not defined");
    }

    const token = sign({ id: user.id }, jwtSecret, {
      expiresIn: env.JWT_EXPIRES_IN,
    });

    return token;
  }
}
