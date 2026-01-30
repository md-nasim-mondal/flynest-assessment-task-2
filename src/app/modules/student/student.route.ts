import express from "express";
import { UserRole } from "@prisma/client";
import auth from "../../middlewares/auth";
import { StudentController } from "./student.controller";
import validateRequest from "../../middlewares/validateRequest";
import { StudentValidation } from "./student.validation";

const router = express.Router();

router.post(
  "/",
  auth(UserRole.ADMIN),
  validateRequest(StudentValidation.createStudentZodSchema),
  StudentController.createStudent,
);

router.get(
  "/",
  auth(UserRole.ADMIN, UserRole.TEACHER),
  StudentController.getAllStudents,
);

router.get(
  "/:id",
  auth(UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT),
  StudentController.getStudentById,
);

export const StudentRoutes = router;
