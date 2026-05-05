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
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVideos();
  }, [page, query]);

  return (
    <div className="app">
      <h1>🎥 Video Explorer</h1>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search videos..."
      />

      {loading && <p>Loading...</p>}

      <div className="grid">
        {videos.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>

      <Pagination
        page={page}
        hasNext={hasNext}
        hasPrev={hasPrev}
        onNext={() => setPage((p) => p + 1)}
        onPrev={() => setPage((p) => p - 1)}
      />
    </div>
  );
}

export default App;