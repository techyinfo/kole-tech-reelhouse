import { queryOptions } from "@tanstack/react-query";
import { getUploads, getTechNews } from "./feeds.functions";
export const uploadsQuery = () => queryOptions({ queryKey: ["youtube", "techelodeon"], queryFn: () => getUploads(), staleTime: 5 * 60 * 1000, retry: false });
export const newsQuery = () => queryOptions({ queryKey: ["tech-news", "engadget"], queryFn: () => getTechNews(), staleTime: 5 * 60 * 1000, retry: false });
