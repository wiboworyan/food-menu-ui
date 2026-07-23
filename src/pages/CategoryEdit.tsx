import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Category from "./Category";
import { categoryService } from "../services/categoryService";
import type { CategoryRequest } from "../types/category";

export default function CategoryEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [category, setCategory] = useState<CategoryRequest>();
    useEffect(() => {
        loadCategory();
    }, []);

    async function loadCategory() {
        const response = await categoryService.get(Number(id));
        setCategory(response.data);
    }

    async function handleSubmit(data: CategoryRequest) {
        await categoryService.update(Number(id), data);
        navigate("/categories");
    }

    if (!category) {
        return <>Loading...</>;
    }

    return (<Category defaultValues={category} onSubmit={handleSubmit}/>);
}