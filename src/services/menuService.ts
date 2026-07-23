import api from "../api/axios";
import type { Menu, MenuRequest, MenuResponse, MenuSearchRequest } from "../types/menu";
import type { PageResponse } from "../types/page";

export const menuService = {
    getAll(page = 0, size = 10, keyword = "") {
        return api.get<PageResponse<Menu>>(
            "/menus",
            { params: { page, size, keyword }});
    },

    getById(id: number) {
        return api.get<Menu>(`/menus/${id}`);
    },

    search(request: MenuSearchRequest) {
        return api.get<PageResponse<MenuResponse>>("/menus", {
            params: request
        });
    },

    get(id: number) {
        return api.get<MenuResponse>(`/menus/${id}`);
    },

    create(request: MenuRequest) {
        return api.post<MenuResponse>("/menus", request);
    },

    update(id: number, request: MenuRequest) {
        return api.put<MenuResponse>(`/menus/${id}`, request);
    },

    delete(id: number) {
        return api.delete(`/menus/${id}`);
    }
};