import express from "express";
import { UserRole } from "@prisma/client";
import auth from "../../middlewares/auth";
import { UserController } from "./user.controller";

const router = express.Router();

router.get(
  "/",
  auth(UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT),
  UserController.getAllUsers,
);

router.get(
  "/:id",
  auth(UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT),
  UserController.getSingleUser,
);

router.patch("/:id", auth(UserRole.ADMIN), UserController.updateUser);

router.delete("/:id", auth(UserRole.ADMIN), UserController.deleteUser);

export const UserRoutes = router;
