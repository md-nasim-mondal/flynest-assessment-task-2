import { Request, Response } from "express";
import httpStatus from "http-status";
import catchAsync from "../../../shared/catchAsync";
import sendResponse from "../../../shared/sendResponse";
import { ClassService } from "./class.service";

const createClass = catchAsync(async (req: Request, res: Response) => {
  const result = await ClassService.createClass(req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Class created successfully",
    data: result,
  });
});

const enrollStudent = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { studentId } = req.body;
  const result = await ClassService.enrollStudent(id as string, studentId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Student enrolled successfully",
    data: result,
  });
});

const getClassStudents = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await ClassService.getClassStudents(id as string);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Class students retrieved successfully",
    data: result,
  });
});

export const ClassController = {
  createClass,
  enrollStudent,
  getClassStudents,
};
