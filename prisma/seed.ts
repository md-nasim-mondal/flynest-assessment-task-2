import { PrismaClient, UserRole } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding started...");

  // 1. Create Admin
  const adminPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@school.com" },
    update: {},
    create: {
      name: "Super Admin",
      email: "admin@school.com",
      password: adminPassword,
      role: UserRole.ADMIN,
    },
  });
  console.log("Admin created:", admin.email);

  // 2. Create Teacher
  const teacherPassword = await bcrypt.hash("teacher123", 12);
  const teacher = await prisma.user.upsert({
    where: { email: "teacher@school.com" },
    update: {},
    create: {
      name: "John Teacher",
      email: "teacher@school.com",
      password: teacherPassword,
      role: UserRole.TEACHER,
    },
  });
  console.log("Teacher created:", teacher.email);

  // 3. Create Class
  const class10A = await prisma.class.create({
    data: {
      name: "Class 10",
      section: "A",
    },
  });
  console.log("Class created:", class10A.name);

  // 4. Create Student
  const studentPassword = await bcrypt.hash("student123", 12);
  const studentUser = await prisma.user.create({
    data: {
      name: "Alice Student",
      email: "alice@student.com",
      password: studentPassword,
      role: UserRole.STUDENT,
    },
  });

  const studentProfile = await prisma.student.create({
    data: {
      name: "Alice Student",
      age: 15,
      userId: studentUser.id,
      classId: class10A.id,
    },
  });
  console.log("Student created:", studentProfile.name);

  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
