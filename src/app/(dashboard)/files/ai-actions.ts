"use server";

import { fileSearchSuggestions } from "@/ai/flows/file-search-suggestions";

export async function getFileSuggestions(query: string, fileNames: string[]): Promise<string[]> {
    if (!query) {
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
