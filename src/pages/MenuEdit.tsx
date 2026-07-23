import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Menu from "./Menu";
import { menuService } from "../services/menuService";
import type { MenuRequest } from "../types/menu";
import { useCategories } from "../hooks/useCategories";

export default function MenuEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data, isLoading } = useCategories(0, 100);
    const categories = data?.content ?? [];
    const [menu, setMenu] = useState<MenuRequest>();
    const [imageUrl, setImageUrl] = useState("");

    useEffect(() => {
        if (!id) return;
        menuService.get(Number(id)).then(response => {
            const menu = response.data;
            setMenu({
                name: menu.name,
                description: menu.description,
                price: menu.price,
                categoryId: menu.categoryId,
                available: menu.available,
                imageId: menu.image?.id ?? 0
            });

            setImageUrl(menu.image?.url ?? "");
        });
    }, [id]);

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (!menu) {
        return <div>Loading...</div>;
    }

    return (
        <Menu
            defaultValues={menu}
            imageUrl={imageUrl}
            categories={categories}
            onSubmit={async request => {
                await menuService.update(Number(id), request);
                navigate("/menus");
            }}
        />
    );
}