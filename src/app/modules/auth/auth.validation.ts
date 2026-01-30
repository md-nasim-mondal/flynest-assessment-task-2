import { z } from "zod";

const createAuthZodSchema = z.object({
  body: z.object({
    name: z.string({
      error: "Name is required",
    }),
    email: z
      .string({
        error: "Email is required",
      })
      .email(),
    password: z
      .string({
        error: "Password is required",
      })
      .min(6, "Password must be at least 6 characters"),
    role: z
      .enum(["ADMIN", "TEACHER", "STUDENT"], {
        error: "Role is required",
      })
      .optional(),
  }),
});

const loginZodSchema = z.object({
  body: z.object({
    email: z
      .string({
        error: "Email is required",
      })
      .email(),
    password: z
      .string({
        error: "Password is required",
      })
      .min(6),
  }),
});

const refreshTokenZodSchema = z.object({
  cookies: z.object({
    refreshToken: z.string({
      error: "Refresh token is required",
    }),
  }),
});

export const AuthValidation = {
  createAuthZodSchema,
  loginZodSchema,
  refreshTokenZodSchema,
};
