import { Paper, Button, Typography, TextField, Stack, 
    FormControlLabel, Checkbox, MenuItem, CircularProgress } from "@mui/material";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { fileService } from "../services/fileService";
import type { MenuRequest } from "../types/menu";

import DashboardLayout from "../layouts/DashboardLayout";

interface Category {
    id: number;
    name: string;
}

interface Props {
    onSubmit: (data: MenuRequest) => void;
    defaultValues?: MenuRequest;
    categories: Category[];
    imageUrl?: string;
}

export default function Menu({onSubmit, defaultValues, categories, imageUrl}: Props) {
    const { register, handleSubmit, setValue, reset } = useForm<MenuRequest>({ defaultValues });
    const [uploading, setUploading] = useState(false);
    const apiUrl = import.meta.env.VITE_BACKEND_URL ?? "http://localhost:8080";
    const [preview, setPreview] = useState("");

    useEffect(() => {
        if (defaultValues) {
            reset(defaultValues);
        }
    }, [defaultValues, reset]);

    useEffect(() => {
        if (!imageUrl) {
            return;
        }
        if (imageUrl.startsWith("http")) {
            setPreview(imageUrl);
        } else {
            setPreview(`${apiUrl}${imageUrl}`);
        }
    }, [imageUrl, apiUrl]);

    async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];
        if (!file) {
            return;
        }
        try {
            setUploading(true);
            const response = await fileService.upload(file);
            setValue("imageId", response.data.id);
            setPreview(`${apiUrl}${response.data.url}`);
        } finally {
            setUploading(false);
        }
    }

    return (
        <DashboardLayout>
            <Paper sx={{ p: 3 }}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Stack spacing={3}>
                        <Typography variant="h5">Menu</Typography>
                        <TextField label="Name" fullWidth {...register("name")}/>
                        <TextField label="Description" multiline rows={4} fullWidth {...register("description")}/>
                        <TextField type="number" label="Price" fullWidth {...register("price", { valueAsNumber: true })}/>
                        <TextField select label="Category" fullWidth defaultValue=""
                            {...register("categoryId", { valueAsNumber: true })}>
                            {categories.map(c => (
                                <MenuItem key={c.id} value={c.id}> {c.name} </MenuItem>
                            ))}
                        </TextField>
                        <FormControlLabel control= { 
                            <Checkbox defaultChecked={defaultValues?.available} {...register("available")} /> } 
                            label="Available" />
                        <input type="hidden" {...register("imageId", { valueAsNumber: true })}/>
                        <Button variant="outlined" component="label" disabled={uploading}>
                            {uploading ? (
                                <>
                                    <CircularProgress size={18} sx={{ mr: 1 }}/>
                                        Uploading...
                                </>
                            ) : ("Upload Image")}
                            <input hidden type="file" accept="image/*" onChange={handleUpload}/>
                        </Button>
                            {preview && (<img src={preview} alt="Preview"
                                style={{
                                    width: 220,
                                    borderRadius: 8,
                                    border: "1px solid #ddd"
                                }}/>
                            )}
                        <Button type="submit" variant="contained" size="large"> Save </Button>
                    </Stack>
                </form>
            </Paper>
        </DashboardLayout>
    );
}