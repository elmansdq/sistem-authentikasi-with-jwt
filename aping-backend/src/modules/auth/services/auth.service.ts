import prisma from "../../../config/prisma";
import bcrypt from "bcrypt";
import jwt, { Secret } from "jsonwebtoken";
import crypto from "crypto";
import nodemailer from "nodemailer";

interface RegisterInput {
  fullname: string;
  email: string;
  password: string;
}

export async function registerUser(input: RegisterInput) {
  const { fullname, email, password } = input;

  // Cek apakah email sudah terdaftar
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error("Email already registered");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Buat user baru dengan role otomatis USER
  const user = await prisma.user.create({
    data: {
      fullname,
      email,
      password: hashedPassword,
    },
  });

  return user;
}

export async function loginUser(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user || !user.password) {
    throw new Error("Email atau password salah");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new Error("Email atau password salah");
  }

  const secret: Secret = process.env.JWT_SECRET as string;

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
    },
    secret,
    { expiresIn: "30m" },
  );

  return {
    token,
    user: {
      id: user.id,
      fullname: user.fullname,
      email: user.email,
      role: user.role,
    },
  };
}

export async function googleLoginUser(data: {
  fullname: string;
  email: string;
}) {
  const { fullname, email } = data;

  let user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        fullname,
        email,
      },
    });
  }

  const secret: Secret = process.env.JWT_SECRET as string;

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
    },
    secret,
    {
      expiresIn: "30m",
    },
  );

  return {
    token,
    user: {
      id: user.id,
      fullname: user.fullname,
      email: user.email,
      role: user.role,
    },
  };
}

export async function forgotPassword(email: string) {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Email tidak ditemukan");
  }

  const resetToken = crypto.randomBytes(32).toString("hex");

  await prisma.user.update({
    where: { id: user.id },
    data: {
      resetToken,
      resetTokenExpiry: new Date(Date.now() + 60 * 60 * 1000),
    },
  });

  // KIRIM EMAIL
  await sendResetPasswordEmail(email, resetToken);

  return {
    message: "Link reset password berhasil dikirim ke email",
  };
}

export async function resetPassword(token: string, newPassword: string) {
  const user = await prisma.user.findFirst({
    where: {
      resetToken: token,
      resetTokenExpiry: {
        gt: new Date(),
      },
    },
  });

  if (!user) {
    throw new Error("Token tidak valid atau sudah kadaluarsa");
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      password: hashedPassword,
      resetToken: null,
      resetTokenExpiry: null,
    },
  });

  return true;
}

async function sendResetPasswordEmail(email: string, token: string) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;

  try {
    const info = await transporter.sendMail({
      from: `"Aping Official" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Reset Password Link",
      html: `<p>Klik link berikut untuk reset password:</p>
             <a href="${resetLink}">${resetLink}</a>
             <p>Link berlaku 1 jam.</p>`,
    });

    console.log("Email sent:", info.response);
  } catch (err) {
    console.error("Gagal mengirim email:", err);
    throw new Error("Gagal mengirim email reset password");
  }
}
