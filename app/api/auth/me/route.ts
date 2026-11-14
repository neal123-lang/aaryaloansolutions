import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const adminSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  status: true,
  createdAt: true,
} as const;

export async function GET() {
  try {
    const session = await getAdminSession();

    if (!session) {
      return NextResponse.json(
        { message: "Not authenticated." },
        { status: 401 },
      );
    }

    // Check current database status, not just JWT claims.
    const admin = await prisma.admin.findUnique({
      where: { id: session.adminId },
      select: adminSelect,
    });

    if (!admin || admin.status !== "ACTIVE") {
      return NextResponse.json(
        { message: "Account is disabled or unavailable." },
        { status: 401 },
      );
    }

    return NextResponse.json({ admin });
  } catch (error) {
    console.error("Session check error:", error);

    return NextResponse.json(
      { message: "Unable to verify session." },
      { status: 500 },
    );
  }
}

// PATCH: update your own name and/or email
export async function PATCH(request: NextRequest) {
  try {
    const session = await getAdminSession();

    if (!session) {
      return NextResponse.json(
        { message: "Not authenticated." },
        { status: 401 },
      );
    }

    const current = await prisma.admin.findUnique({
      where: { id: session.adminId },
      select: adminSelect,
    });

    if (!current || current.status !== "ACTIVE") {
      return NextResponse.json(
        { message: "Account is disabled or unavailable." },
        { status: 401 },
      );
    }

    const body = await request.json();

    const data: { name?: string; email?: string } = {};

    if (body.name !== undefined) {
      if (
        typeof body.name !== "string" ||
        body.name.trim().length === 0 ||
        body.name.trim().length > 150
      ) {
        return NextResponse.json(
          { message: "Name must be between 1 and 150 characters." },
          { status: 400 },
        );
      }

      data.name = body.name.trim();
    }

    if (body.email !== undefined) {
      const email =
        typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

      if (!EMAIL_RE.test(email) || email.length > 191) {
        return NextResponse.json(
          { message: "Enter a valid email address." },
          { status: 400 },
        );
      }

      if (email !== current.email) {
        const existing = await prisma.admin.findUnique({ where: { email } });

        if (existing && existing.id !== current.id) {
          return NextResponse.json(
            { message: "Another account already uses this email address." },
            { status: 409 },
          );
        }

        data.email = email;
      }
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json(
        { message: "No changes to save." },
        { status: 400 },
      );
    }

    const admin = await prisma.admin.update({
      where: { id: current.id },
      data,
      select: adminSelect,
    });

    return NextResponse.json({ message: "Profile updated.", admin });
  } catch (error: any) {
    if (error?.code === "P2002") {
      return NextResponse.json(
        { message: "Another account already uses this email address." },
        { status: 409 },
      );
    }

    console.error("Update profile error:", error);

    return NextResponse.json(
      { message: "Unable to update your profile." },
      { status: 500 },
    );
  }
}
