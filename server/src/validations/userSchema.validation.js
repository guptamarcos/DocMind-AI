import { z } from "zod";

const userSchema = z.object({
  username: z
    .string({ required_error: "Username is required" })
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name cannot exceed 50 characters"),

  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .toLowerCase()
    .email("Invalid Email address"),

  password: z
    .string({
      required_error: "Password is required",
    })
    .min(5, "Password must be at least 5 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{5,}$/,
      "Password must contain uppercase, lowercase, number, special character and be at least 5 characters long",
    ),

  bio: z
    .string()
    .trim()
    .max(250, "Bio cannot exceed 250 characters")
    .optional(),

  profileImage: z
    .object({
      url: z.string().optional(),
      filename: z.string().optional(),
    })
    .optional(),
});


export const registerSchema = userSchema.pick({
  username: true,
  email: true,
  password: true,
});

export const loginSchema = userSchema.pick({
  email: true,
  password: true,
});


export const updateProfileSchema = userSchema.pick({
  username: true,
  bio: true,
  profileImage: true,
});

