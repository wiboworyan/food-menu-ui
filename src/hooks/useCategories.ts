import { useQuery } from "@tanstack/react-query";
import { categoryService } from "../services/categoryService";

export function useCategories(page: number, size: number) {

    return useQuery({
        queryKey: ["categories", page, size],
        queryFn: async () => {
            const response = await categoryService.getAll(page, size);
            return response.data;
        },
        placeholderData: previousData => previousData
    });

}