import { Request, Response } from "express";
import { RegisterService } from "../service/registerService";
import { RegisterSchema } from "../dto/registerDTO";

export class RegisterController {
  static async createRegister(req: Request, res: Response) {
    const dto = RegisterSchema.parse(req.body);
    const result = await RegisterService.createRegister(dto);

    return res.status(201).json(result);
  }
}
