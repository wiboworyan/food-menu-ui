import { useMutation } from "@tanstack/react-query";
import { fileService } from "../services/fileService";

export function useUpload() {
    return useMutation({ mutationFn: fileService.upload });
}