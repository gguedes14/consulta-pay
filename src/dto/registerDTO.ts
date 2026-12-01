import { z } from "zod";

export const RegisterSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required" }),
  lastName: z.string().trim().min(1, { message: "Last name is required" }),
  email: z.string().trim().toLowerCase().email({ message: "Invalid email address" }),
  password: z.string().trim().min(6, { message: "Password must be at least 6 characters long" }),
});

export type RegisterDTO = z.infer<typeof RegisterSchema>;
