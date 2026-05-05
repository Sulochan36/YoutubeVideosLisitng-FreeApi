export interface Video {
    id: string;
    title: string;
    channelTitle: string;
    thumbnail: string;
    publishedAt: string;
    duration: string;
    views: string;
}

export interface ApiResponse {
    data: {
        page: number;
        nextPage: boolean;
        previousPage: boolean;
        data: {
            items: {
                id: string;
                snippet: {
                    title: string;
                    channelTitle: string;
                    publishedAt: string;
                    thumbnails: {
                        medium: { url: string };
                    };
                };
                contentDetails: {
                    duration: string;
                };
                statistics: {
                    viewCount: string;
                };
            };
        }[];
    };
}