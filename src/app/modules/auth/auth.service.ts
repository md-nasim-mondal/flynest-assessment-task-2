import { UserRole } from "@prisma/client";
import * as bcrypt from "bcryptjs";
import httpStatus from "http-status";
import { Secret } from "jsonwebtoken";
import { config } from "../../../config";
import { jwtHelpers } from "../../../helpers/jwtHelpers";
import { prisma } from "../../../shared/prisma";
import ApiError from "../../errors/ApiError";

const registerUser = async (payload: any) => {
  const isExist = await prisma.user.findUnique({
    where: { email: payload.email },
  });

  if (isExist) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Email already exists!");
  }

  const hashedPassword = await bcrypt.hash(
    payload.password,
    Number(config.bcrypt.SALT_ROUND),
  );

  const newUser = await prisma.user.create({
    data: {
      email: payload.email,
      password: hashedPassword,
      name: payload.name,
      role: payload.role || UserRole.STUDENT,
    },
  });

  const { password, ...result } = newUser;
  return result;
};

const loginUser = async (payload: { email: string; password: string }) => {
  const userData = await prisma.user.findUnique({
    where: {
      email: payload.email,
    },
  });

  if (!userData) {
    throw new ApiError(httpStatus.NOT_FOUND, "User does not exist!");
  }

  const isCorrectPassword = await bcrypt.compare(
    payload.password,
    userData.password,
  );

  if (!isCorrectPassword) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Password incorrect!");
  }

  const accessToken = jwtHelpers.generateToken(
    { email: userData.email, role: userData.role, id: userData.id },
    config.jwt.JWT_SECRET as Secret,
    config.jwt.ACCESS_TOKEN_EXPIRES_IN as string,
  );

  const refreshToken = jwtHelpers.generateToken(
    { email: userData.email, role: userData.role, id: userData.id },
    config.jwt.REFRESH_TOKEN_SECRET as Secret,
    config.jwt.REFRESH_TOKEN_EXPIRES_IN as string,
  );

  return {
    accessToken,
    refreshToken,
  };
};

const refreshToken = async (token: string) => {
  let decodedData;
  try {
    decodedData = jwtHelpers.verifyToken(
      token,
      config.jwt.REFRESH_TOKEN_SECRET as Secret,
    );
  } catch (_err) {
    throw new ApiError(httpStatus.FORBIDDEN, "Invalid Refresh Token");
  }

  const userData = await prisma.user.findUnique({
    where: { email: decodedData.email },
  });

  if (!userData) {
    throw new ApiError(httpStatus.NOT_FOUND, "User not found");
  }

  const accessToken = jwtHelpers.generateToken(
    { email: userData.email, role: userData.role, id: userData.id },
    config.jwt.JWT_SECRET as Secret,
    config.jwt.ACCESS_TOKEN_EXPIRES_IN as string,
  );

  return { accessToken };
};

export const AuthService = {
  registerUser,
  loginUser,
  refreshToken,
};
