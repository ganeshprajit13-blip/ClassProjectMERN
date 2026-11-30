import { z } from "zod";

export const registerschema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  age: z.coerce.number().int().positive("Age must be a positive number"),
});