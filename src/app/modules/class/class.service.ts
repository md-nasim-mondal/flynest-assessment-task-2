import { Class } from "@prisma/client";
import { prisma } from "../../../shared/prisma";
import ApiError from "../../errors/ApiError";
import httpStatus from "http-status";

const createClass = async (payload: Class) => {
  const result = await prisma.class.create({
    data: payload,
  });
  return result;
};

const enrollStudent = async (classId: string, studentId: string) => {
  const student = await prisma.student.findUnique({
    where: { id: studentId },
  });

  if (!student) {
    throw new ApiError(httpStatus.NOT_FOUND, "Student not found");
  }

  const result = await prisma.student.update({
    where: { id: studentId },
    data: {
      classId,
    },
  });
  return result;
};

const getClassStudents = async (classId: string) => {
  const result = await prisma.class.findUnique({
    where: { id: classId },
    include: {
      students: true,
    },
  });
  return result?.students;
};

export const ClassService = {
  createClass,
  enrollStudent,
  getClassStudents,
};
