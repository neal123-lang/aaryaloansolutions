import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function requireAdmin(
  allowedRoles: ("SUPER_ADMIN" | "ADMIN")[] = ["SUPER_ADMIN", "ADMIN"],
) {
  const session = await getAdminSession();

  if (!session) {
    return {
      admin: null,
      response: NextResponse.json(
        { message: "Unauthorized. Please log in." },
        { status: 401 },
      ),
    };
  }

  // Verify the current admin still exists and is active.
  const admin = await prisma.admin.findUnique({
    where: { id: session.adminId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
    },
  });

  if (!admin || admin.status !== "ACTIVE") {
    return {
      admin: null,
      response: NextResponse.json(
        { message: "Account is disabled." },
        { status: 401 },
      ),
    };
  }

  if (!allowedRoles.includes(admin.role)) {
    return {
      admin: null,
      response: NextResponse.json(
        { message: "Forbidden. You do not have permission." },
        { status: 403 },
      ),
    };
  }

  return { admin, response: null };
}
