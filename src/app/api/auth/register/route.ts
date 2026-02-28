import { NextRequest, NextResponse } from "next/server";
import { mockUsers } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";
import type { User } from "@/types";

// ---------------------------------------------------------------------------
// POST /api/auth/register — Register a new user
// ---------------------------------------------------------------------------

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    // Validate required fields
    const errors: string[] = [];

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      errors.push("name is required and must be a non-empty string");
    }

    if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email)) {
      errors.push("email is required and must be a valid email address");
    }

    if (
      !password ||
      typeof password !== "string" ||
      password.length < 8
    ) {
      errors.push("password is required and must be at least 8 characters");
    }

    if (errors.length > 0) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "VALIDATION_ERROR",
            message: errors.join("; "),
          },
        },
        { status: 400 }
      );
    }

    // Check for existing email
    const existingUser = mockUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "CONFLICT",
            message: "A user with this email already exists.",
          },
        },
        { status: 409 }
      );
    }

    // -----------------------------------------------------------------------
    // PRODUCTION: Hash password and create user with Prisma
    // import bcrypt from "bcryptjs";
    // import jwt from "jsonwebtoken";
    //
    // const passwordHash = await bcrypt.hash(password, 10);
    // const user = await prisma.user.create({
    //   data: {
    //     name: name.trim(),
    //     email: email.toLowerCase().trim(),
    //     passwordHash,
    //   },
    // });
    // const token = jwt.sign(
    //   { userId: user.id, email: user.email },
    //   process.env.JWT_SECRET!,
    //   { expiresIn: "7d" }
    // );
    // -----------------------------------------------------------------------

    const now = new Date();
    const newUser: User = {
      id: generateId(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      passwordHash: "$2b$10$mock_hash_for_demo_only",
      avatarUrl: null,
      bio: null,
      createdAt: now,
      updatedAt: now,
    };

    // Generate a mock JWT-like token for demo
    const mockToken = `mock_jwt_${Buffer.from(
      JSON.stringify({ userId: newUser.id, email: newUser.email })
    ).toString("base64")}`;

    // Return user without sensitive fields
    const { passwordHash: _, ...safeUser } = newUser;

    return NextResponse.json(
      {
        data: {
          user: safeUser,
          token: mockToken,
        },
        error: null,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "BAD_REQUEST",
            message: "Invalid JSON in request body.",
          },
        },
        { status: 400 }
      );
    }

    console.error("[POST /api/auth/register] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred during registration.",
        },
      },
      { status: 500 }
    );
  }
}
