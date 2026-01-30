import express from "express";
import { UserRole } from "@prisma/client";
import auth from "../../middlewares/auth";
import { ClassController } from "./class.controller";
import validateRequest from "../../middlewares/validateRequest";
import { ClassValidation } from "./class.validation";

const router = express.Router();

router.post(
  "/",
  auth(UserRole.ADMIN),
  validateRequest(ClassValidation.createClassZodSchema),
  ClassController.createClass,
);

router.post(
  "/:id/enroll",
  auth(UserRole.ADMIN, UserRole.TEACHER),
  validateRequest(ClassValidation.enrollStudentZodSchema),
  ClassController.enrollStudent,
);

router.get(
  "/:id/students",
  auth(UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT),
  ClassController.getClassStudents,
);

export const ClassRoutes = router;
