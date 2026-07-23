import api from "../api/axios";
import type { Category, CategoryRequest } from "../types/category";
import type { PageResponse } from "../types/page";

export const categoryService = {

    getAll(page: number, size: number) {
        return api.get<PageResponse<Category>>(
            `/categories?page=${page}&size=${size}`
        );
    },

    get(id: number) {
        return api.get<Category>(`/categories/${id}`);
    },

    create(request: CategoryRequest) {
        return api.post("/categories", request);
    },

    update(id: number, request: CategoryRequest) {
        return api.put(`/categories/${id}`, request);
    },

    delete(id: number) {
        return api.delete(`/categories/${id}`);
    }
};