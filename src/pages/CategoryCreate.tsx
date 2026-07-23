import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { categoryService } from "../services/categoryService";
import type { CategoryRequest } from "../types/category";

import Category from "./Category";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export default function CategoryCreate() {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const handleSubmit = async (data: CategoryRequest) => {
        try {
            await categoryService.create(data);
            setSuccess("Category created successfully");
            setTimeout(() => {
                navigate("/categories");
            }, 1000);
        } catch (err) {
            if (axios.isAxiosError(err)) {
                setError(err.response?.data?.message ?? "Unable to create category.");
            } else {
                setError("Unexpected error.");
            }
        }
    };

    return (
        <>
            <Category onSubmit={handleSubmit} />
            <Snackbar
                open={!!success}
                autoHideDuration={3000}
                onClose={() => setSuccess("")}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}>
                <Alert
                    severity="success"
                    variant="filled"
                    onClose={() => setSuccess("")}>
                    {success}
                </Alert>
            </Snackbar>

            <Snackbar
                open={!!error}
                autoHideDuration={4000}
                onClose={() => setError("")}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}>
                <Alert
                    severity="error"
                    variant="filled"
                    onClose={() => setError("")}>
                    {error}
                </Alert>
            </Snackbar>
        </>
    );
}