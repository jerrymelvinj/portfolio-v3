"use client";

import * as React from "react";
import { Play, Video, ExternalLink, MonitorPlay } from "lucide-react";

interface VideoEmbedProps {
  videoId?: string;
  title: string;
  posterText?: string;
}

export function VideoEmbed({ videoId, title, posterText }: VideoEmbedProps) {
  const [isPlaying, setIsPlaying] = React.useState(false);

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

  return (
    <div className="w-full space-y-3">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between text-xs text-neutral-600 pb-2 border-b border-neutral-200">
        <div className="flex items-center gap-2">
          <MonitorPlay className="w-4 h-4 text-neutral-600" />
          <span className="uppercase tracking-wider font-semibold text-neutral-700">
            Interactive Walkthrough Video
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-neutral-300 animate-pulse" />
          <span className="text-[11px] text-neutral-600 uppercase">Embed Ready</span>
        </div>
      </div>

      {/* 16:9 Video Player Screen */}
      <div
        className="group relative w-full aspect-video rounded-lg overflow-hidden bg-gradient-to-b from-neutral-100 to-canvas border border-neutral-200 flex flex-col items-center justify-center p-6 text-center  transition-all duration-300 hover:border-neutral-300"
        role="region"
        aria-label={`Video presentation for ${title}`}
      >
        {/* Subtle grid pattern background */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Ambient Glow */}
        <div className="absolute w-72 h-72 rounded-full bg-ink/[0.03] blur-3xl pointer-events-none group-hover:bg-ink/[0.06] transition-all duration-500" />

        {/* Center Play Button & Content */}
        <div className="relative z-10 flex flex-col items-center space-y-4 max-w-md">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-neutral-50 border border-neutral-300 flex items-center justify-center text-ink  group-hover:scale-105 group-hover:border-ink transition-all duration-300">
            <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-ink ml-1 text-ink" />
          </div>

          <div className="space-y-1.5">
            <h4 className="text-sm sm:text-base font-bold text-ink uppercase tracking-tight">
              Design &amp; Architecture Walkthrough
            </h4>
            <p className="text-xs text-neutral-600 leading-relaxed">
              {posterText || `Interactive video recording and UX flow breakdown for ${title}.`}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100/80 border border-neutral-200 text-[11px] text-neutral-600">
            <span>Seamless YouTube Embed Component Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
