import type { Video } from "../types/video";

const VideoCard = ({ video }: { video: Video }) => {
    return (
        <div className="cursor-pointer group">

            {/* THUMBNAIL */}
            <div className="relative overflow-hidden rounded-xl">

                <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
                />

                {/* duration badge (optional if you have it) */}
                {video.duration && (
                    <span className="absolute bottom-2 right-2 text-xs bg-black/80 px-2 py-1 rounded">
                        {video.duration}
                    </span>
                )}

            </div>

            {/* INFO */}
            <div className="mt-3 flex gap-3">

                {/* channel avatar placeholder */}
                <div className="w-9 h-9 rounded-full bg-white/20 flex-shrink-0" />

                <div className="space-y-1">

                    <h3 className="text-sm font-medium line-clamp-2 leading-snug">
                        {video.title}
                    </h3>

                    <p className="text-xs text-gray-400">
                        {video.channelTitle}
                    </p>

                    <p className="text-xs text-gray-500">
                        {video.views} views
                    </p>

                </div>

            </div>
        </div>
    );
};

export default VideoCard;