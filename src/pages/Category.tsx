import { Button, Container, Paper, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import type { CategoryRequest } from "../types/category";

import DashboardLayout from "../layouts/DashboardLayout";

interface Props {
    onSubmit: (data: CategoryRequest) => void;
    defaultValues?: CategoryRequest;
}

export default function Category({ onSubmit, defaultValues }: Props) {
    const { register, handleSubmit } = useForm<CategoryRequest>({ defaultValues });
    return (
        <DashboardLayout>
            <Container maxWidth="sm">
                <Paper sx={{ p: 4 }}>
                    <Typography variant="h5"> Category </Typography>
                    <form onSubmit={handleSubmit(onSubmit)} >
                        <TextField
                            fullWidth
                            margin="normal"
                            label="Name"
                            {...register("name")}/>

                        <TextField
                            fullWidth
                            margin="normal"
                            multiline
                            rows={4}
                            label="Description"
                            {...register("description")}/>

                        <Button type="submit" variant="contained" sx={{ mt: 2 }}> Save </Button>
                    </form>
                </Paper>
            </Container>
        </DashboardLayout>
    );
}