"use server";

import { addFile } from "@/lib/files";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function handleFileUpload(fileName: string, fileSize: number) {
  try {
    await addFile({ name: fileName, size: fileSize });
  } catch (error) {
    console.error("File upload failed", error);
    return { error: "File upload failed. Please try again." };
  }

  revalidatePath("/files");
  revalidatePath("/analytics");
  redirect("/files");
}
