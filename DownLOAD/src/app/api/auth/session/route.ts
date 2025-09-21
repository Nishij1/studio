import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { idToken } = await request.json();
    if (!idToken) {
        return NextResponse.json({ success: false, error: 'idToken is required' }, { status: 400 });
    }

    const FIREBASE_SESSION_COOKIE = "__session";
    const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days

    cookies().set(FIREBASE_SESSION_COOKIE, idToken, {
      maxAge: expiresIn,
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error creating session cookie:", error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
