import { z } from "zod";

const createStudentZodSchema = z.object({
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
    age: z
      .number({
        error: "Age is required",
      })
      .int(),
    classId: z.string().optional(),
  }),
});

export const StudentValidation = {
  createStudentZodSchema,
  // update?
};
