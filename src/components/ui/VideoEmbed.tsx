"use client";

import { Video } from "lucide-react";

interface VideoEmbedProps {
  videoId?: string;
  title: string;
  posterText?: string;
}

export function VideoEmbed({ videoId, title }: VideoEmbedProps) {

  if (videoId) {
    return (
      <div className="w-full space-y-3">
        <div className="flex items-center justify-between text-xs text-neutral-600 pb-2 border-b border-neutral-200">
          <div className="flex items-center gap-2">
            <Video className="w-4 h-4 text-ink" />
            <span className="uppercase tracking-wider font-semibold text-ink">Video Walkthrough</span>
          </div>
          <span className="text-[11px] text-neutral-600 uppercase">YouTube 1080p Embed</span>
        </div>

        <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-neutral-50 border border-neutral-200 ">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1`}
            title={`Walkthrough: ${title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
      </div>
    );
  }

  // No video yet: render nothing instead of a placeholder player.
  return null;
}
