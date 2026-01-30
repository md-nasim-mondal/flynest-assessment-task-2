import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

interface EnvConfig {
  NODE_ENV: "development" | "production";
  PORT: string;
  DATABASE_URL: string;
  CLIENT_URL: string;
  bcrypt: {
    SALT_ROUND: string;
  };
  jwt: {
    JWT_SECRET: string;
    ACCESS_TOKEN_EXPIRES_IN: string;
    REFRESH_TOKEN_SECRET: string;
    REFRESH_TOKEN_EXPIRES_IN: string;
  };
}

const loadEnvVariables = (): EnvConfig => {
  const requiredEnvVariables: string[] = [
    "NODE_ENV",
    "PORT",
    "CLIENT_URL",
    "DATABASE_URL",
    "SALT_ROUND",
    "JWT_SECRET",
    "ACCESS_TOKEN_EXPIRES_IN",
    "REFRESH_TOKEN_SECRET",
    "REFRESH_TOKEN_EXPIRES_IN",
  ];

  requiredEnvVariables.forEach((key) => {
    if (!process.env[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  });

  return {
    NODE_ENV: process.env.NODE_ENV as "development" | "production",
    PORT: process.env.PORT as string,
    CLIENT_URL: process.env.CLIENT_URL as string,
    DATABASE_URL: process.env.DATABASE_URL as string,
    bcrypt: {
      SALT_ROUND: process.env.SALT_ROUND as string,
    },
    jwt: {
      JWT_SECRET: process.env.JWT_SECRET as string,
      ACCESS_TOKEN_EXPIRES_IN: process.env.ACCESS_TOKEN_EXPIRES_IN as string,
      REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET as string,
      REFRESH_TOKEN_EXPIRES_IN: process.env.REFRESH_TOKEN_EXPIRES_IN as string,
    },
  };
};

export const config = loadEnvVariables();
