import { lazy, Suspense, useState } from "react";
import { Play } from "lucide-react";
import { Translate } from "@/i18n";

const LazyStoryLightbox = lazy(() =>
  import("@/components/site/story-lightbox").then((m) => ({ default: m.StoryLightbox })),
);

/**
 * Lightweight lazy trigger that defers Radix Dialog + story video payload
 * until the visitor interacts with "Watch our story".
 */
export function StoryLightboxTrigger() {
  const [activated, setActivated] = useState(false);

  if (activated) {
    return (
      <Suspense
        fallback={
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg px-2 py-3 text-sm font-medium text-accent"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border bg-accent-soft text-accent">
              <Play className="h-3 w-3" aria-hidden />
            </span>
            Watch our story
          </button>
        }
      >
        <LazyStoryLightbox defaultOpen />
      </Suspense>
    );
  }

  return (
    <Translate>
      <button
        type="button"
        onClick={() => setActivated(true)}
        className="inline-flex items-center gap-2 rounded-lg px-2 py-3 text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-accent hover:underline cursor-pointer"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border bg-accent-soft text-accent">
          <Play className="h-3 w-3" aria-hidden />
        </span>
        Watch our story
      </button>
    </Translate>
  );
}
