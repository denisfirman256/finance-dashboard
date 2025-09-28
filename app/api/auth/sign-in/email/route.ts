import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { user, account } from "@/db/schema/auth";
import { eq, and } from "drizzle-orm";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.BETTER_AUTH_SECRET || "your-super-secret-key-change-in-production";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Find user with account
    const users = await db
      .select({
        id: user.id,
        email: user.email,
        name: user.name,
        password: account.password,
      })
      .from(user)
      .leftJoin(account, and(
        eq(account.userId, user.id),
        eq(account.providerId, "credential")
      ))
      .where(eq(user.email, email))
      .limit(1);

    if (users.length === 0 || !users[0].password) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const foundUser = users[0];

    // Verify password
    if (!foundUser.password) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const isValidPassword = await bcrypt.compare(password, foundUser.password);
    
    if (!isValidPassword) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: foundUser.id,
        email: foundUser.email,
        name: foundUser.name 
      },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return NextResponse.json(
      { 
        message: "Sign-in successful",
        user: {
          id: foundUser.id,
          email: foundUser.email,
          name: foundUser.name,
        },
        token
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Sign-in error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
