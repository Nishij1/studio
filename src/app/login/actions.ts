"use server";
import {
  getAuth,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { cookies } from "next/headers";
import { getFirebaseApp } from "@/lib/firebase/client";

const FIREBASE_SESSION_COOKIE = "__session";

async function createSessionCookie(idToken: string) {
  const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
  cookies().set(FIREBASE_SESSION_COOKIE, idToken, {
    maxAge: expiresIn,
    httpOnly: true,
    secure: true,
    sameSite: "lax",
  });
}

export async function emailLogin(email: string, password: string): Promise<string | null> {
    try {
        const auth = getAuth(getFirebaseApp());
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const idToken = await userCredential.user.getIdToken();
        await createSessionCookie(idToken);
        return null;
    } catch (error: any) {
        return error.message;
    }
}

export async function googleLogin(): Promise<string | null> {
    try {
        const auth = getAuth(getFirebaseApp());
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        const idToken = await result.user.getIdToken();
        await createSessionCookie(idToken);
        return null;
    } catch (error: any) {
        return error.message;
    }
}

export async function signOut() {
    cookies().delete(FIREBASE_SESSION_COOKIE);
}
