import { useNavigate } from "react-router-dom";
import Menu from "./Menu";
import { menuService } from "../services/menuService";
import type { MenuRequest } from "../types/menu";
import { useCategories } from "../hooks/useCategories";

export default function MenuCreate() {
    const navigate = useNavigate();
    const { data, isLoading } = useCategories(0, 100);
    const categories = data?.content ?? [];
    const submit = async (request: MenuRequest) => {
        console.log(request);
        await menuService.create(request);
        navigate("/menus");
    };
    if (isLoading) {
        return <div>Loading...</div>;
    }
    return ( <Menu categories={categories} onSubmit={submit} /> );
}