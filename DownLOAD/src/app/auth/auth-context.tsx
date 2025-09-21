"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { User } from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase/client";
import { onAuthStateChanged, getRedirectResult, UserCredential } from "firebase/auth";
import { useRouter } from "next/navigation";
import { signOut as firebaseSignOut} from "@/app/login/actions";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// A new server action to create the session cookie
async function createSessionCookie(idToken: string): Promise<void> {
  const response = await fetch('/api/auth/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
  });
  if (!response.ok) {
    throw new Error('Failed to create session cookie');
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const auth = getFirebaseAuth();

    const handleRedirect = async () => {
      try {
        const result: UserCredential | null = await getRedirectResult(auth);
        if (result) {
          // This is the signed-in user
          const idToken = await result.user.getIdToken();
          // We need a way to set the server-side cookie from the client.
          // This usually involves an API route.
          await createSessionCookie(idToken);
          setUser(result.user);
        }
      } catch (error) {
        console.error("Error getting redirect result", error);
      }
    };
    
    handleRedirect().finally(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
          setUser(firebaseUser);
          setLoading(false);
        });
        return () => unsubscribe();
    });

  }, [router]);
  
  const signOut = async () => {
    const auth = getFirebaseAuth();
    await auth.signOut();
    await firebaseSignOut();
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
