import { createServerFn } from "@tanstack/react-start";
import { readUploads, readNews } from "./feeds.server";
export const getUploads = createServerFn({ method: "GET" }).handler(() => readUploads());
export const getTechNews = createServerFn({ method: "GET" }).handler(() => readNews());
