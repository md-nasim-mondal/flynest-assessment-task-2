import { UserRole } from "@prisma/client";
import { prisma } from "../../../shared/prisma";
import * as bcrypt from "bcryptjs";
import { config } from "../../../config";
import { paginationHelper } from "../../../helpers/paginationHelper";
import { IPaginationOptions } from "../../interfaces/pagination";

const createStudent = async (payload: any) => {
  const { password, ...studentData } = payload;
  const hashedPassword = await bcrypt.hash(
    password,
    Number(config.bcrypt.SALT_ROUND),
  );

  const result = await prisma.$transaction(async (transactionClient) => {
    const newUser = await transactionClient.user.create({
      data: {
        email: studentData.email,
        password: hashedPassword,
        name: studentData.name,
        role: UserRole.STUDENT,
      },
    });

    const newStudent = await transactionClient.student.create({
      data: {
        name: studentData.name,
        age: studentData.age,
        userId: newUser.id,
        classId: studentData.classId || null,
      },
      include: {
        user: true,
        class: true,
      },
    });

    return newStudent;
  });

  return result;
};

const getAllStudents = async (options: IPaginationOptions) => {
  const { page, limit, skip, sortBy, sortOrder } =
    paginationHelper.calculatePagination(options);

  const result = await prisma.student.findMany({
    include: {
      user: {
        select: {
          id: true,
          email: true,
          role: true,
        },
      },
      class: true,
    },
    skip,
    take: limit,
    orderBy: {
      [sortBy as string]: sortOrder,
    },
  });

  const total = await prisma.student.count();

  return {
    meta: {
      page,
      limit,
      total,
    },
    data: result,
  };
};

const getStudentById = async (id: string) => {
  const result = await prisma.student.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          role: true,
        },
      },
      class: true,
    },
  });
  return result;
};

export const StudentService = {
  createStudent,
  getAllStudents,
  getStudentById,
};
