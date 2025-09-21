import 'server-only';
import { getAuth } from 'firebase-admin/auth';
import { cookies } from 'next/headers';
import { getFirebaseAdminApp } from './firebase/server';

export type User = {
    uid: string;
    email: string | undefined;
    displayName: string | undefined;
    photoURL: string | undefined;
};

export async function getCurrentUser(): Promise<User | null> {
    const sessionCookie = cookies().get('__session')?.value;
    if (!sessionCookie) {
        return null;
    }

    try {
        getFirebaseAdminApp();
        const decodedToken = await getAuth().verifySessionCookie(sessionCookie, true);
        return {
            uid: decodedToken.uid,
            email: decodedToken.email,
            displayName: decodedToken.name,
            photoURL: decodedToken.picture,
        };
    } catch (error) {
        console.error('Error verifying session cookie:', error);
        return null;
    }
}
