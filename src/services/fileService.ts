import api from "../api/axios";
import type { ImageResponse } from "../types/menu";

export const fileService = {
    upload(file: File) {
        const formData = new FormData();
        formData.append("file", file);
        return api.post<ImageResponse>(
            "/files", 
            formData,
            {
                headers: { "Content-Type": "multipart/form-data" }
            });
    }
};