import type { Video } from "../types/video";

const BASE_URL = "https://api.freeapi.app/api/v1/public/youtube/videos";

export const fetchVideos = async (page = 1, query = "") => {
    const res = await fetch(
        `${BASE_URL}?page=${page}&limit=10&query=${query}`
    );

    if (!res.ok) {
        throw new Error("Failed to fetch videos");
    }

    const json = await res.json();

    const videos: Video[] = json.data.data.map((item: any) => ({
        id: item.items.id,
        title: item.items.snippet.title,
        channelTitle: item.items.snippet.channelTitle,
        thumbnail: item.items.snippet.thumbnails.medium.url,
        publishedAt: item.items.snippet.publishedAt,
        duration: item.items.contentDetails.duration,
        views: item.items.statistics.viewCount,
    }));

    return {
        videos,
        nextPage: json.data.nextPage,
        previousPage: json.data.previousPage,
    };
};