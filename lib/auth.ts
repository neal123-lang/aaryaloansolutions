// import { SignJWT, jwtVerify } from "jose";
// import { cookies } from "next/headers";

// export const SESSION_COOKIE = "admin_session";

// const secret = process.env.JWT_SECRET;

// if (!secret || secret.length < 32) {
//   throw new Error("JWT_SECRET must be at least 32 characters long.");
// }

// const secretKey = new TextEncoder().encode(secret);

// export interface AdminSession {
//   adminId: number;
//   email: string;
//   role: "SUPER_ADMIN" | "ADMIN";
// }

// export async function createSessionToken(session: AdminSession) {
//   return new SignJWT({
//     adminId: session.adminId,
//     email: session.email,
//     role: session.role,
//   })
//     .setProtectedHeader({ alg: "HS256" })
//     .setIssuedAt()
//     .setExpirationTime(process.env.JWT_EXPIRES_IN || "1d")
//     .setIssuer("whatsapp-campaign-dashboard")
//     .sign(secretKey);
// }

// export async function verifySessionToken(token: string) {
//   try {
//     const { payload } = await jwtVerify(token, secretKey, {
//       issuer: "whatsapp-campaign-dashboard",
//     });

//     if (
//       typeof payload.adminId !== "number" ||
//       typeof payload.email !== "string" ||
//       (payload.role !== "SUPER_ADMIN" && payload.role !== "ADMIN")
//     ) {
//       return null;
//     }

//     return {
//       adminId: payload.adminId,
//       email: payload.email,
//       role: payload.role,
//     } as AdminSession;
//   } catch {
//     return null;
//   }
// }

// export async function getAdminSession() {
//   const cookieStore = await cookies();
//   const token = cookieStore.get(SESSION_COOKIE)?.value;

//   if (!token) return null;

//   return verifySessionToken(token);
// }

// export function sessionCookieOptions() {
//   return {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     sameSite: "strict" as const,
//     path: "/",
//     maxAge: 60 * 60 * 24,
//   };
// }

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "admin_session";

const secret = process.env.JWT_SECRET;

if (!secret || secret.length < 32) {
  throw new Error("JWT_SECRET must be at least 32 characters long.");
}

const secretKey = new TextEncoder().encode(secret);

export interface AdminSession {
  adminId: number;
  email: string;
  role: "SUPER_ADMIN" | "ADMIN";
}

export async function createSessionToken(
  session: AdminSession,
  rememberMe = false,
) {
  return new SignJWT({
    adminId: session.adminId,
    email: session.email,
    role: session.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(rememberMe ? "7d" : process.env.JWT_EXPIRES_IN || "1d")
    .setIssuer("whatsapp-campaign-dashboard")
    .sign(secretKey);
}

export async function verifySessionToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secretKey, {
      issuer: "whatsapp-campaign-dashboard",
    });

    if (
      typeof payload.adminId !== "number" ||
      typeof payload.email !== "string" ||
      (payload.role !== "SUPER_ADMIN" && payload.role !== "ADMIN")
    ) {
      return null;
    }

    return {
      adminId: payload.adminId,
      email: payload.email,
      role: payload.role,
    } as AdminSession;
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) return null;

  return verifySessionToken(token);
}

export function sessionCookieOptions(rememberMe = false) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: rememberMe ? 60 * 60 * 24 * 7 : 60 * 60 * 24,
  };
}
