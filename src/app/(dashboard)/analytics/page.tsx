import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getFiles } from "@/lib/files";
import { formatBytes } from "@/lib/utils";
import { AnalyticsChart } from "./analytics-chart";
import { File, HardDrive, ArrowDownUp, Download } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function AnalyticsPage() {
  const files = await getFiles();

  const totalFiles = files.length;
  const totalOriginalSize = files.reduce((acc, file) => acc + file.originalSize, 0);
  const totalCompressedSize = files.reduce((acc, file) => acc + file.compressedSize, 0);
  const totalSaved = totalOriginalSize - totalCompressedSize;
  const averageRatio = totalFiles > 0 ? (totalCompressedSize / totalOriginalSize) * 100 : 0;
  const totalDownloads = files.reduce((acc, file) => acc + file.downloadCount, 0);

  return (
    <div className="grid gap-4 md:gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Files</CardTitle>
            <File className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalFiles}</div>
            <p className="text-xs text-muted-foreground">files currently stored</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Storage Saved</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatBytes(totalSaved)}</div>
            <p className="text-xs text-muted-foreground">
              compared to original file sizes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Compression</CardTitle>
            <ArrowDownUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageRatio.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">average file size ratio</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Downloads</CardTitle>
            <Download className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDownloads}</div>
            <p className="text-xs text-muted-foreground">across all files</p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>File Size Comparison</CardTitle>
          <CardDescription>Original size vs. compressed size for each file.</CardDescription>
        </CardHeader>
        <CardContent>
            { totalFiles > 0 ? <AnalyticsChart files={files} /> : <p className="text-muted-foreground text-center py-8">No file data to display. Upload some files first!</p>}
        </CardContent>
      </Card>
    </div>
  );
}
