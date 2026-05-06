import { useEffect, useState } from "react";
import { fetchVideos } from "./services/videoService";
import type { Video } from "./types/video";
import VideoCard from "./components/VideoCard";
import Pagination from "./components/Pagination";

function App() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("javascript");
  const [loading, setLoading] = useState(false);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);

  const loadVideos = async () => {
    try {
      setLoading(true);

      const res = await fetchVideos(page, query);

      setVideos(res.videos);
      setHasNext(res.nextPage);
      setHasPrev(res.previousPage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVideos();
  }, [page, query]);

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">

      {/* HEADER (YouTube style) */}
      <header className="sticky top-0 z-10 bg-[#0f0f0f] border-b border-white/10">

        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">

          <h1 className="text-xl font-semibold">
            ▶ Video Explorer
          </h1>

          <input
            className="w-full max-w-md px-4 py-2 rounded-full bg-[#222] text-sm outline-none focus:ring-2 focus:ring-red-500"
            value={query}
            onChange={(e) => {
              setPage(1);
              setQuery(e.target.value);
            }}
            placeholder="Search videos..."
          />
        </div>
      </header>

      {/* CONTENT */}
      <main className="max-w-6xl mx-auto px-4 py-6">

        {loading ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-60 bg-white/10 animate-pulse rounded-xl"
              />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {videos.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        )}

        {/* PAGINATION */}
        <div className="mt-10">
          <Pagination
            page={page}
            hasNext={hasNext}
            hasPrev={hasPrev}
            onNext={() => setPage((p) => p + 1)}
            onPrev={() => setPage((p) => p - 1)}
          />
        </div>

      </main>
    </div>
  );
}

export default App;