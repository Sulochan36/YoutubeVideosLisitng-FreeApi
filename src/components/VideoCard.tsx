import type { Video } from "../types/video";

const VideoCard = ({ video }: { video: Video }) => {
    return (
        <div className="video-card">
            <img src={video.thumbnail} alt={video.title} />

            <div className="info">
                <h3>{video.title}</h3>
                <p>{video.channelTitle}</p>
                <span>{video.views} views</span>
            </div>
        </div>
    );
};

export default VideoCard;