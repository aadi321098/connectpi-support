import React from "react";

interface VideoEmbedProps {
  /** YouTube video ID, e.g. "VCPw02xT5ik" (not the full URL). */
  youtubeId: string;
  /** Accessible title describing the video, used as the iframe title. */
  title: string;
  caption?: string;
}

/**
 * Responsive 16:9 YouTube embed (privacy-enhanced youtube-nocookie domain,
 * lazy-loaded so it costs nothing until scrolled near).
 *
 * Usage in MDX:
 *   <VideoEmbed youtubeId="VCPw02xT5ik" title="How to log in with Pi" caption="..." />
 */
export function VideoEmbed({ youtubeId, title, caption }: VideoEmbedProps) {
  return (
    <figure className="my-6 block">
      <div className="relative aspect-video overflow-hidden rounded-r-lg border border-border bg-black shadow-sm">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-center text-xs sm:text-sm text-ink-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
