"use client";
import VideoFilters from "@/src/widgets/header/ui/video-filters";
import { VideoCard } from "@/src/shared/ui/video-card";

export default function Home() {
  return (
    <div className="flex flex-wrap gap-4">
      <div className="sticky top-14 z-30 h-14 mb-14 w-full flex items-center bg-surface-primary overflow-hidden">
        <VideoFilters />
      </div>
      <VideoCard />
      <VideoCard />
      <VideoCard />
      <VideoCard />
      <VideoCard />
      <VideoCard />
      <VideoCard />
      <VideoCard />
      <VideoCard />
      <VideoCard />
      <VideoCard />
      <VideoCard />
      <VideoCard />
    </div>
  );
}