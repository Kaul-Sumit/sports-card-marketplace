import { NextRequest, NextResponse } from "next/server";
import { mockUsers } from "@/lib/mock-data";

// ---------------------------------------------------------------------------
// POST /api/auth/login — Authenticate a user
// ---------------------------------------------------------------------------

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate required fields
    const errors: string[] = [];

    if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email)) {
      errors.push("email is required and must be a valid email address");
    }

    if (!password || typeof password !== "string") {
      errors.push("password is required");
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

    // -----------------------------------------------------------------------
    // PRODUCTION: Verify password with bcrypt and issue real JWT
    // import bcrypt from "bcryptjs";
    // import jwt from "jsonwebtoken";
    //
    // const user = await prisma.user.findUnique({
    //   where: { email: email.toLowerCase().trim() },
    // });
    //
    // if (!user) {
    //   return NextResponse.json(
    //     { data: null, error: { code: "UNAUTHORIZED", message: "Invalid credentials." } },
    //     { status: 401 }
    //   );
    // }
    //
    // const isValid = await bcrypt.compare(password, user.passwordHash);
    // if (!isValid) {
    //   return NextResponse.json(
    //     { data: null, error: { code: "UNAUTHORIZED", message: "Invalid credentials." } },
    //     { status: 401 }
    //   );
    // }
    //
    // const token = jwt.sign(
    //   { userId: user.id, email: user.email },
    //   process.env.JWT_SECRET!,
    //   { expiresIn: "7d" }
    // );
    // -----------------------------------------------------------------------

    // Demo: Accept any of the mock user emails with any password
    const user = mockUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase().trim()
    );

    if (!user) {
      return NextResponse.json(
        {
          data: null,
          error: {
            code: "UNAUTHORIZED",
            message:
              "Invalid credentials. For demo, use one of: " +
              mockUsers.map((u) => u.email).join(", "),
          },
        },
        { status: 401 }
      );
    }

    // Generate a mock JWT-like token
    const mockToken = `mock_jwt_${Buffer.from(
      JSON.stringify({ userId: user.id, email: user.email })
    ).toString("base64")}`;

    // Return user without sensitive fields
    const { passwordHash: _, ...safeUser } = user;

    return NextResponse.json(
      {
        data: {
          user: safeUser,
          token: mockToken,
        },
        error: null,
      },
      { status: 200 }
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

    console.error("[POST /api/auth/login] Error:", error);
    return NextResponse.json(
      {
        data: null,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected error occurred during login.",
        },
      },
      { status: 500 }
    );
  }
}
