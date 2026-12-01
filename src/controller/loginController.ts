import { Request, Response } from "express";
import { LoginService } from "../service/loginService";
import { loginSchema } from "../dto/loginDTO";

export class LoginController {
  static async login(request: Request, response: Response): Promise<void> {
    const { email, password } = loginSchema.parse(request.body);

    const result = await LoginService.login(email, password);

    response.status(200).json({ token: result });
  }
}
