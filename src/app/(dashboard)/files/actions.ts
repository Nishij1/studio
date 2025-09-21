"use server";

import { revalidatePath } from "next/cache";
import { incrementDownloadCount } from '@/lib/files';

export async function handleDownload(id: string) {
    await incrementDownloadCount(id);
    revalidatePath("/files");
    revalidatePath("/analytics");
}
