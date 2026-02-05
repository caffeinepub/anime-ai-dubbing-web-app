import { useListVideos } from '../hooks/useQueries';
import { Loader2, Film } from 'lucide-react';
import VideoCard from './VideoCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProcessingStatus } from '../backend';
import type { VideoMetadata } from '../backend';

export default function VideoGallery() {
  const { data: videos, isLoading } = useListVideos();

  if (isLoading) {
    return (
      <section className="container py-12">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-anime-primary" />
        </div>
      </section>
    );
  }

  if (!videos || videos.length === 0) {
    return (
      <section className="container py-12">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Film className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="mb-2 text-xl font-semibold">No videos yet</h3>
          <p className="text-muted-foreground">
            Upload your first anime clip to get started with AI dubbing!
          </p>
        </div>
      </section>
    );
  }

  const filterByStatus = (status: ProcessingStatus) =>
    videos.filter((v) => v.status === status);

  const pendingVideos = filterByStatus(ProcessingStatus.pending);
  const processingVideos = filterByStatus(ProcessingStatus.processing);
  const completedVideos = filterByStatus(ProcessingStatus.completed);
  const failedVideos = filterByStatus(ProcessingStatus.failed);

  return (
    <section className="container py-12">
      <div className="mb-8">
        <h2 className="mb-2 text-3xl font-bold">Your Videos</h2>
        <p className="text-muted-foreground">
          Manage and download your dubbed anime clips
        </p>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="all">
            All ({videos.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedVideos.length})
          </TabsTrigger>
          <TabsTrigger value="processing">
            Processing ({processingVideos.length + pendingVideos.length})
          </TabsTrigger>
          {failedVideos.length > 0 && (
            <TabsTrigger value="failed">
              Failed ({failedVideos.length})
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <VideoGrid videos={videos} />
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <VideoGrid videos={completedVideos} />
        </TabsContent>

        <TabsContent value="processing" className="space-y-4">
          <VideoGrid videos={[...processingVideos, ...pendingVideos]} />
        </TabsContent>

        {failedVideos.length > 0 && (
          <TabsContent value="failed" className="space-y-4">
            <VideoGrid videos={failedVideos} />
          </TabsContent>
        )}
      </Tabs>
    </section>
  );
}

function VideoGrid({ videos }: { videos: VideoMetadata[] }) {
  if (videos.length === 0) {
    return (
      <div className="py-12 text-center text-muted-foreground">
        No videos in this category
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}
