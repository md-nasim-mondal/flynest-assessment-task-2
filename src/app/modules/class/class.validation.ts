import { z } from "zod";

const createClassZodSchema = z.object({
  body: z.object({
    name: z.string({
      error: "Class name is required",
    }),
    section: z.string({
      error: "Section is required",
    }),
  }),
});

const enrollStudentZodSchema = z.object({
  body: z.object({
    studentId: z.string({
      error: "Student ID is required",
    }),
  }),
});

export const ClassValidation = {
  createClassZodSchema,
  enrollStudentZodSchema,
};
