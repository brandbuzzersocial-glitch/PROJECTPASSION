"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/**
 * Click-to-load YouTube embed (privacy-enhanced domain). Nothing is fetched from
 * YouTube until the reader presses play, which keeps pages fast and avoids
 * third-party cookies on page load.
 */
export function VideoEmbed({ id, title, credit }: { id: string; title: string; credit: string | null }) {
  const [active, setActive] = useState(false);
  return (
    <figure className="my-10 font-sans">
      <div className="relative aspect-video w-full overflow-hidden bg-ink">
        {active ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setActive(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_30%_30%,#2a2a2a,#121212)] text-paper"
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-paper text-ink transition-transform group-hover:scale-105">
              <Play className="ml-1 size-6 fill-current" aria-hidden="true" />
            </span>
            <span className="max-w-[80%] text-center text-base font-medium">Play video: {title}</span>
            <span className="text-xs text-paper/60">Loads from YouTube when you press play</span>
          </button>
        )}
      </div>
      {credit && <figcaption className="mt-3 text-sm text-muted">{title}. {credit}</figcaption>}
    </figure>
  );
}
