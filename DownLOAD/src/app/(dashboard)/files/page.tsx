import { getFiles } from "@/lib/files";
import { FileList } from "./file-list";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const dynamic = 'force-dynamic';

export default async function FilesPage() {
  const files = await getFiles();

  if (files.length === 0) {
    return (
        <div className="flex items-center justify-center h-[calc(100vh-10rem)]">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <CardTitle>No Files Yet</CardTitle>
                    <CardDescription>
                        You haven't uploaded any files. Get started by uploading your first file.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild>
                        <Link href="/upload">Upload File</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
  }

  return (
    <div className="w-full">
      <FileList initialFiles={files} />
    </div>
  );
}
