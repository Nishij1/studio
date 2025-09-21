"use server";

import { revalidatePath } from "next/cache";
import { fileSearchSuggestions } from '@/ai/flows/file-search-suggestions';
import { incrementDownloadCount } from '@/lib/files';

export async function getSuggestions(query: string, fileNames: string[]): Promise<string[]> {
    if (!query) {
        // Return all files, but sorted alphabetically for consistency
        return fileNames.sort();
    }
    
    try {
        const suggestions = await fileSearchSuggestions({
            query: query,
            fileNames: fileNames,
        });
        return suggestions.results;
    } catch (error) {
        console.error("Error fetching AI suggestions:", error);
        // Fallback to simple string matching
        return fileNames.filter(name => name.toLowerCase().includes(query.toLowerCase()));
    }
}

export async function handleDownload(id: string) {
    await incrementDownloadCount(id);
    revalidatePath("/files");
    revalidatePath("/analytics");
}
