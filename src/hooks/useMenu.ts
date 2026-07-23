import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { menuService } from "../services/menuService";
import type { MenuRequest } from "../types/menu";

export function useMenus(page: number, size: number) {
    return useQuery({
        queryKey: ["menus", page, size],
        queryFn: async () => {
            const response = await menuService.getAll(page, size);
            return response.data;
        },
        placeholderData: previousData => previousData
    });
}

export function useCreateMenu() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (request: MenuRequest) => menuService.create(request),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["menus"] });
        }
    });

}

export function useUpdateMenu() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, request }: {
            id: number;
            request: MenuRequest;
        }) => menuService.update(id, request),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["menus"] });
        }
    });
}