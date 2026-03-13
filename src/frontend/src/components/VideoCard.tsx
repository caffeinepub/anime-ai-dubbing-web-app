import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  CheckCircle2,
  Clock,
  Download,
  FileVideo,
  Loader2,
  Mic2,
  Trash2,
  User,
  Volume2,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ProcessingStatus } from "../backend";
import type { VideoMetadata } from "../backend";
import { useDeleteVideo } from "../hooks/useQueries";

interface VideoCardProps {
  video: VideoMetadata;
}

export default function VideoCard({ video }: VideoCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const deleteMutation = useDeleteVideo();

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteMutation.mutateAsync(video.id);
      toast.success("Video deleted successfully");
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete video");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDownload = () => {
    if (video.resultVideo) {
      const url = video.resultVideo.getDirectURL();
      const link = document.createElement("a");
      link.href = url;
      link.download = `dubbed_${video.fileName}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("Download started");
    }
  };

  const formatFileSize = (bytes: bigint) => {
    const mb = Number(bytes) / (1024 * 1024);
    return `${mb.toFixed(2)} MB`;
  };

  const formatDate = (time: bigint) => {
    const date = new Date(Number(time) / 1000000);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getStatusIcon = () => {
    switch (video.status) {
      case ProcessingStatus.completed:
        return <CheckCircle2 className="h-4 w-4" />;
      case ProcessingStatus.processing:
      case ProcessingStatus.pending:
        return <Loader2 className="h-4 w-4 animate-spin" />;
      case ProcessingStatus.failed:
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusBadge = () => {
    const variants: Record<
      string,
      "default" | "secondary" | "destructive" | "outline"
    > = {
      [ProcessingStatus.completed]: "default",
      [ProcessingStatus.processing]: "secondary",
      [ProcessingStatus.pending]: "secondary",
      [ProcessingStatus.failed]: "destructive",
    };

    const statusLabels: Record<string, string> = {
      [ProcessingStatus.completed]: "Completed",
      [ProcessingStatus.processing]: "Processing",
      [ProcessingStatus.pending]: "Pending",
      [ProcessingStatus.failed]: "Failed",
    };

    return (
      <Badge variant={variants[video.status] || "outline"} className="gap-1">
        {getStatusIcon()}
        {statusLabels[video.status] || video.status}
      </Badge>
    );
  };

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="space-y-3 pb-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-anime-primary/10">
              <FileVideo className="h-5 w-5 text-anime-primary" />
            </div>
            <div className="flex-1 overflow-hidden">
              <h3 className="truncate font-semibold" title={video.fileName}>
                {video.fileName}
              </h3>
              <p className="text-xs text-muted-foreground">
                {formatDate(video.uploadTime)}
              </p>
            </div>
          </div>
        </div>
        {getStatusBadge()}
      </CardHeader>

      <CardContent className="space-y-3 pb-4">
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">File Size</span>
            <span className="font-medium">
              {formatFileSize(video.fileSize)}
            </span>
          </div>
          {video.originalLanguage && (
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Language</span>
              <span className="font-medium">{video.originalLanguage}</span>
            </div>
          )}
        </div>

        <div className="space-y-2 rounded-lg border border-border/50 bg-muted/30 p-3">
          <p className="text-xs font-medium text-muted-foreground">
            Voice Style
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="gap-1">
              <User className="h-3 w-3" />
              {video.voiceStyle.gender}
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Volume2 className="h-3 w-3" />
              {video.voiceStyle.characteristics}
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Mic2 className="h-3 w-3" />
              {video.voiceStyle.accent}
            </Badge>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 border-t border-border/50 bg-muted/20 pt-4">
        {video.status === ProcessingStatus.completed && video.resultVideo && (
          <Button
            onClick={handleDownload}
            className="flex-1 bg-gradient-to-r from-anime-primary to-anime-secondary text-white hover:opacity-90"
            size="sm"
          >
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        )}

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className={
                video.status === ProcessingStatus.completed ? "" : "flex-1"
              }
              disabled={isDeleting}
            >
              {isDeleting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </>
              )}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Video</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete "{video.fileName}"? This action
                cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}
