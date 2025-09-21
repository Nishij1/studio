import 'server-only';
import { credential } from 'firebase-admin';
import { getApps as getAdminApps, initializeApp as initializeAdminApp } from 'firebase-admin/app';

// Admin app
const adminConfig = {
    credential: credential.applicationDefault(),
    projectId: "studio-2322139025-faea8",
};

export function getFirebaseAdminApp() {
    if (!getAdminApps().length) {
        return initializeAdminApp(adminConfig);
    }
    return getAdminApps()[0];
}
