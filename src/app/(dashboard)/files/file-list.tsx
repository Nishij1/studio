"use client";

import React, { useState, useTransition, useEffect } from "react";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DownloadCloud, Search, Loader2 } from "lucide-react";
import type { ManagedFile } from "@/lib/types";
import { formatBytes } from "@/lib/utils";
import { FileIcon } from "@/components/file-icon";
import { useDebounce } from "@/hooks/use-debounce";
import { Badge } from "@/components/ui/badge";
import { handleDownload } from "./file-actions";
import { fileSearchSuggestions } from "@/ai/flows/file-search-suggestions";

export function FileList({ initialFiles }: { initialFiles: ManagedFile[] }) {
  const [isPending, startTransition] = useTransition();
  const [isSearching, startSearchTransition] = useTransition();
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const [displayedFiles, setDisplayedFiles] = useState(initialFiles);

  const handleDownloadClick = async (id: string) => {
    startTransition(async () => {
      await handleDownload(id);
    });
  };

  useEffect(() => {
    const allFileNames = initialFiles.map(f => f.name);

    if (debouncedSearchQuery === "") {
        // When search is cleared, show all initial files sorted alphabetically
        setDisplayedFiles([...initialFiles].sort((a, b) => a.name.localeCompare(b.name)));
        return;
    }
    
    async function getSuggestions(query: string, fileNames: string[]): Promise<string[]> {
        'use server';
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


    startSearchTransition(async () => {
        try {
            const suggestedNames = await getSuggestions(debouncedSearchQuery, allFileNames);
            const filteredFiles = initialFiles
                .filter(file => suggestedNames.includes(file.name))
                .sort((a, b) => suggestedNames.indexOf(a.name) - suggestedNames.indexOf(b.name));
            setDisplayedFiles(filteredFiles);
        } catch (error) {
            console.error("Error fetching suggestions, falling back to local search:", error);
            // Fallback to simple string matching if AI search fails
            const filtered = initialFiles.filter(file => file.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()));
            setDisplayedFiles(filtered);
        }
    });
  }, [debouncedSearchQuery, initialFiles]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search files using AI..."
            className="w-full rounded-lg bg-card pl-8"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
        {isSearching && <Loader2 className="h-5 w-5 animate-spin" />}
      </div>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[300px]">Name</TableHead>
              <TableHead>Original Size</TableHead>
              <TableHead>Compressed Size</TableHead>
              <TableHead>Ratio</TableHead>
              <TableHead>Downloads</TableHead>
              <TableHead>Date Added</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayedFiles.length > 0 ? (
              displayedFiles.map((file) => (
                <TableRow key={file.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <FileIcon type={file.type} />
                      <span className="truncate">{file.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{formatBytes(file.originalSize)}</TableCell>
                  <TableCell>{formatBytes(file.compressedSize)}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                        {((file.compressedSize / file.originalSize) * 100).toFixed(1)}%
                    </Badge>
                  </TableCell>
                  <TableCell>{file.downloadCount}</TableCell>
                  <TableCell>
                    {file.createdAt.toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDownloadClick(file.id)}
                      disabled={isPending}
                      aria-label={`Download ${file.name}`}
                    >
                      <DownloadCloud className="h-5 w-5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
                <TableRow>
                    <TableCell colSpan={7} className="text-center h-24">
                        {isSearching ? 'Searching...' : 'No files found for your query.'}
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
