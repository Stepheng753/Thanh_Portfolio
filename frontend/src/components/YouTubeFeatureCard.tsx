import React from 'react';
import { ExternalLink, Play, Sparkles } from 'lucide-react';
import { YouTubeVideoPreview } from '../types';

export interface YouTubeFeatureCardProps {
  channelHandle?: string;
  channelUrl?: string;
  videos: YouTubeVideoPreview[];
}

export const YouTubeFeatureCard: React.FC<YouTubeFeatureCardProps> = ({
  channelHandle = '@thennnn6352',
  channelUrl = 'https://www.youtube.com/@thennnn6352',
  videos,
}) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#111111]/10 bg-[#fcf4f6] shadow-xs transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)]">
      {/* Banner & Channel Intro */}
      <div className="relative bg-[#111111] px-6 py-10 sm:px-10 text-[#F7F7F4] border-b border-[#111111]/10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#ef6f8e] text-[#111111] shadow-sm">
              <svg className="h-8 w-8 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#ef6f8e]">
                <Sparkles className="h-3.5 w-3.5 text-[#ef6f8e]" />
                <span>Creative Corner</span>
              </div>
              <h3 className="editorial-heading text-2xl sm:text-3xl text-white mt-1">
                Thanh's Little YouTube Channel
              </h3>
              <p className="text-xs sm:text-sm font-normal tracking-normal text-white/80 mt-1">
                {channelHandle} &bull; Vlogs, English Lessons &amp; Stories
              </p>
            </div>
          </div>

          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#ef6f8e] hover:bg-white text-[#111111] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.25em] transition-all duration-500 shrink-0 cursor-pointer shadow-sm hover:shadow-md"
          >
            <span>Visit YouTube Channel</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Featured Video Previews */}
      <div className="p-6 sm:p-10 bg-[#fcf4f6]">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h4 className="editorial-heading text-xl sm:text-2xl text-[#111111]">
              Featured Vlogs &amp; Highlights
            </h4>
            <p className="text-xs text-[#111111]/70 mt-1 font-normal font-sans">
              Catch a glimpse of daily moments, teaching sessions, and our upcoming US journey.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#fcf4f6] shadow-xs transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#ef6f8e]/50 hover:shadow-xl"
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#111111] rounded-t-2xl">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-108 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                <div className="absolute inset-0 bg-[#111111]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ef6f8e] text-[#111111] shadow-md">
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  </div>
                </div>

                {/* Duration Badge */}
                <span className="absolute bottom-2 right-2 rounded-full bg-[#111111]/80 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-normal text-white">
                  {video.duration}
                </span>
              </div>

              {/* Title & Views */}
              <div className="flex flex-1 flex-col justify-between p-5 bg-[#fcf4f6] rounded-b-2xl">
                <h5 className="font-serif font-bold text-sm text-[#111111] line-clamp-2 group-hover:text-[#ef6f8e] transition-colors duration-500">
                  {video.title}
                </h5>
                <div className="mt-4 flex items-center justify-between font-mono text-xs font-medium text-[#111111]/60">
                  <span>{video.views}</span>
                  <span className="inline-flex items-center gap-1 text-[#ef6f8e]">
                    Watch <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default YouTubeFeatureCard;
