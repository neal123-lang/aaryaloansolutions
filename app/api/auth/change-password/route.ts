import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export const runtime = "nodejs";

// POST /api/auth/change-password   body: { currentPassword, newPassword }
export async function POST(request: NextRequest) {
  try {
    const session = await getAdminSession();

    if (!session) {
      return NextResponse.json(
        { message: "Not authenticated." },
        { status: 401 },
      );
    }

    const body = await request.json();

    const currentPassword =
      typeof body.currentPassword === "string" ? body.currentPassword : "";
    const newPassword =
      typeof body.newPassword === "string" ? body.newPassword : "";

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { message: "Enter your current password and a new password." },
        { status: 400 },
      );
    }

    if (newPassword.length < 12 || newPassword.length > 128) {
      return NextResponse.json(
        { message: "The new password must be between 12 and 128 characters." },
        { status: 400 },
      );
    }

    if (newPassword === currentPassword) {
      return NextResponse.json(
        { message: "The new password must be different from the current one." },
        { status: 400 },
      );
    }

    const admin = await prisma.admin.findUnique({
      where: { id: session.adminId },
    });

    if (!admin || admin.status !== "ACTIVE") {
      return NextResponse.json(
        { message: "Account is disabled or unavailable." },
        { status: 401 },
      );
    }

    const matches = await bcrypt.compare(currentPassword, admin.passwordHash);

    // 400 (not 401) so the frontend does not treat a typo as an expired session.
    if (!matches) {
      return NextResponse.json(
        { message: "Your current password is incorrect." },
        { status: 400 },
      );
    }

    await prisma.admin.update({
      where: { id: admin.id },
      data: { passwordHash: await bcrypt.hash(newPassword, 12) },
    });

    return NextResponse.json({ message: "Password updated successfully." });
  } catch (error) {
    console.error("Change password error:", error);

    return NextResponse.json(
      { message: "Unable to change your password." },
      { status: 500 },
    );
  }
}
