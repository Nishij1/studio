"use client";

import React, { useState, useTransition } from "react";
import { UploadCloud, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { handleFileUpload } from "./actions";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function UploadForm() {
  const [isPending, startTransition] = useTransition();
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
        setFile(droppedFile);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      toast({
        variant: "destructive",
        title: "No file selected",
        description: "Please select a file to upload.",
      });
      return;
    }

    setIsUploading(true);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          return prev;
        }
        return prev + 5;
      });
    }, 200);

    startTransition(async () => {
      const result = await handleFileUpload(file.name, file.size);
      clearInterval(interval);
      setProgress(100);

      if (result?.error) {
        toast({
          variant: "destructive",
          title: "Upload Failed",
          description: result.error,
        });
        setIsUploading(false);
        setProgress(0);
        setFile(null);
      } else {
        toast({
          title: "Upload Successful",
          description: `${file.name} has been compressed and stored.`,
        });
        // Redirect is handled in the server action
      }
    });
  };
  
  const cloudAnimation = {
    animation: 'cloud-float 3s ease-in-out infinite',
  };

  return (
    <>
      <style jsx global>{`
        @keyframes cloud-float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0); }
        }
      `}</style>
      <Card className="max-w-xl mx-auto">
        <CardHeader>
          <CardTitle>Upload and Compress</CardTitle>
          <CardDescription>
            Select or drag and drop a file to compress it with our advanced algorithms.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div
              className={cn(
                "flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary/50 transition-colors",
                isDragOver ? 'border-primary bg-accent/20' : 'border-border'
              )}
              onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); setIsDragOver(true); }}
              onDragLeave={(e) => { e.preventDefault(); e.stopPropagation(); setIsDragOver(false); }}
              onDrop={handleDrop}
              onClick={() => document.getElementById('file-input')?.click()}
            >
              <UploadCloud className="w-12 h-12 text-muted-foreground" style={!isUploading && !file ? cloudAnimation : {}} />
              <p className="mt-4 text-sm text-muted-foreground">
                <span className="font-semibold text-primary">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-muted-foreground">Any file type up to 500MB</p>
              <input id="file-input" type="file" className="hidden" onChange={handleFileChange} disabled={isUploading} />
            </div>

            {file && !isUploading && (
              <p className="text-center text-sm">Selected file: <span className="font-medium">{file.name}</span></p>
            )}

            {isUploading && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-center">
                  Compressing {file?.name}...
                </p>
                <Progress value={progress} />
              </div>
            )}

            <Button type="submit" className="w-full" disabled={!file || isUploading}>
              {isUploading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Compress & Upload"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
