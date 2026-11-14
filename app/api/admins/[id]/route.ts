// import { NextRequest, NextResponse } from "next/server";

// import { prisma } from "@/lib/prisma";
// import { requireAdmin } from "@/lib/require-admin";

// type RouteContext = {
//   params: Promise<{ id: string }>;
// };

// // PATCH: Update admin name/status
// export async function PATCH(request: NextRequest, context: RouteContext) {
//   const auth = await requireAdmin(["SUPER_ADMIN"]);

//   if (auth.response) return auth.response;

//   try {
//     const { id } = await context.params;
//     const adminId = Number(id);

//     if (!Number.isInteger(adminId) || adminId <= 0) {
//       return NextResponse.json(
//         { message: "Invalid admin ID." },
//         { status: 400 },
//       );
//     }

//     if (adminId === auth.admin!.id) {
//       return NextResponse.json(
//         { message: "You cannot disable or modify your own account here." },
//         { status: 400 },
//       );
//     }

//     const body = await request.json();

//     const data: {
//       name?: string;
//       status?: "ACTIVE" | "DISABLED";
//     } = {};

//     if (body.name !== undefined) {
//       if (typeof body.name !== "string" || body.name.trim().length === 0) {
//         return NextResponse.json(
//           { message: "Name cannot be empty." },
//           { status: 400 },
//         );
//       }

//       data.name = body.name.trim();
//     }

//     if (body.status !== undefined) {
//       if (!["ACTIVE", "DISABLED"].includes(body.status)) {
//         return NextResponse.json(
//           { message: "Invalid admin status." },
//           { status: 400 },
//         );
//       }

//       data.status = body.status;
//     }

//     if (Object.keys(data).length === 0) {
//       return NextResponse.json(
//         { message: "No valid fields provided." },
//         { status: 400 },
//       );
//     }

//     const updatedAdmin = await prisma.admin.update({
//       where: { id: adminId },
//       data,
//       select: {
//         id: true,
//         name: true,
//         email: true,
//         role: true,
//         status: true,
//         updatedAt: true,
//       },
//     });

//     return NextResponse.json({
//       message: "Admin updated successfully.",
//       admin: updatedAdmin,
//     });
//   } catch (error) {
//     console.error("Update admin error:", error);

//     return NextResponse.json(
//       { message: "Admin not found or update failed." },
//       { status: 404 },
//     );
//   }
// }

// // DELETE: Soft-delete by disabling the admin
// export async function DELETE(request: NextRequest, context: RouteContext) {
//   const auth = await requireAdmin(["SUPER_ADMIN"]);

//   if (auth.response) return auth.response;

//   try {
//     const { id } = await context.params;
//     const adminId = Number(id);

//     if (!Number.isInteger(adminId) || adminId <= 0) {
//       return NextResponse.json(
//         { message: "Invalid admin ID." },
//         { status: 400 },
//       );
//     }

//     if (adminId === auth.admin!.id) {
//       return NextResponse.json(
//         { message: "You cannot disable your own account." },
//         { status: 400 },
//       );
//     }

//     await prisma.admin.update({
//       where: { id: adminId },
//       data: { status: "DISABLED" },
//     });

//     return NextResponse.json({
//       message: "Admin disabled successfully.",
//     });
//   } catch (error) {
//     console.error("Disable admin error:", error);

//     return NextResponse.json(
//       { message: "Admin not found or disable failed." },
//       { status: 404 },
//     );
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const adminSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  status: true,
  updatedAt: true,
} as const;

/**
 * Shared checks for PATCH and DELETE:
 * valid id, not your own account, target exists, target is not a Super Admin.
 */
async function loadTarget(context: RouteContext, currentAdminId: number) {
  const { id } = await context.params;
  const adminId = Number(id);

  if (!Number.isInteger(adminId) || adminId <= 0) {
    return {
      adminId: 0,
      error: NextResponse.json(
        { message: "Invalid admin ID." },
        { status: 400 },
      ),
    };
  }

  if (adminId === currentAdminId) {
    return {
      adminId,
      error: NextResponse.json(
        { message: "You cannot modify your own account here." },
        { status: 400 },
      ),
    };
  }

  const target = await prisma.admin.findUnique({
    where: { id: adminId },
    select: { id: true, role: true },
  });

  if (!target) {
    return {
      adminId,
      error: NextResponse.json(
        { message: "Admin not found." },
        { status: 404 },
      ),
    };
  }

  if (target.role === "SUPER_ADMIN") {
    return {
      adminId,
      error: NextResponse.json(
        { message: "Super Admin accounts cannot be modified here." },
        { status: 403 },
      ),
    };
  }

  return { adminId, error: null };
}

// PATCH: update name, status and/or password
export async function PATCH(request: NextRequest, context: RouteContext) {
  const auth = await requireAdmin(["SUPER_ADMIN"]);

  if (auth.response) return auth.response;

  try {
    const { adminId, error } = await loadTarget(context, auth.admin!.id);
    if (error) return error;

    const body = await request.json();

    const data: {
      name?: string;
      status?: "ACTIVE" | "DISABLED";
      passwordHash?: string;
    } = {};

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

    if (body.status !== undefined) {
      if (!["ACTIVE", "DISABLED"].includes(body.status)) {
        return NextResponse.json(
          { message: "Invalid admin status." },
          { status: 400 },
        );
      }

      data.status = body.status;
    }

    if (body.password !== undefined) {
      if (
        typeof body.password !== "string" ||
        body.password.length < 12 ||
        body.password.length > 128
      ) {
        return NextResponse.json(
          { message: "Password must be between 12 and 128 characters." },
          { status: 400 },
        );
      }

      data.passwordHash = await bcrypt.hash(body.password, 12);
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json(
        { message: "No valid fields provided." },
        { status: 400 },
      );
    }

    const updatedAdmin = await prisma.admin.update({
      where: { id: adminId },
      data,
      select: adminSelect,
    });

    return NextResponse.json({
      message: "Admin updated successfully.",
      admin: updatedAdmin,
    });
  } catch (error) {
    console.error("Update admin error:", error);

    return NextResponse.json(
      { message: "Failed to update admin." },
      { status: 500 },
    );
  }
}

// DELETE: soft-delete by disabling the admin (history is kept)
export async function DELETE(_request: NextRequest, context: RouteContext) {
  const auth = await requireAdmin(["SUPER_ADMIN"]);

  if (auth.response) return auth.response;

  try {
    const { adminId, error } = await loadTarget(context, auth.admin!.id);
    if (error) return error;

    await prisma.admin.update({
      where: { id: adminId },
      data: { status: "DISABLED" },
    });

    return NextResponse.json({
      message: "Admin disabled successfully.",
    });
  } catch (error) {
    console.error("Disable admin error:", error);

    return NextResponse.json(
      { message: "Failed to disable admin." },
      { status: 500 },
    );
  }
}
