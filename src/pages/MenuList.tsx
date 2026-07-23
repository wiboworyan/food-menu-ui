import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Chip, Paper, Typography } from "@mui/material";
import { DataGrid, GridActionsCellItem, type GridColDef } from "@mui/x-data-grid";
import { menuService } from "../services/menuService";
import { useMenus } from "../hooks/useMenu";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import DashboardLayout from "../layouts/DashboardLayout";

export default function MenuList() {
    const navigate = useNavigate();
    const [paginationModel, setPaginationModel] = useState({
        page: 0,
        pageSize: 10
    });
    const { data, isLoading, refetch } = useMenus(
        paginationModel.page,
        paginationModel.pageSize
    );

    async function handleDelete(id: number) {
        if (!window.confirm("Delete this menu?")) {
            return;
        }
        await menuService.delete(id);
        refetch();
    }

    const columns: GridColDef[] = [
        { field: "id", headerName: "ID", width: 80 },
        { field: "name", headerName: "Name", flex: 1 },
        { field: "categoryName", headerName: "Category", flex: 1 },
        { field: "price", headerName: "Price", width: 120,
            valueFormatter: (value) =>
                new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR"
                }).format(Number(value))
        },
        { field: "available", headerName: "Available", width: 130,
            renderCell: (params) => (
                <Chip
                    label={params.value ? "Available" : "Unavailable"}
                    color={params.value ? "success" : "error"}
                    size="small"/>
            )
        },
        { field: "actions", type: "actions", width: 100,
            getActions: (params) => [
                <GridActionsCellItem
                    icon={<EditIcon />}
                    label="Edit"
                    onClick={() => navigate(`/menus/${params.id}`)}/>,
                <GridActionsCellItem
                    icon={<DeleteIcon />}
                    label="Delete"
                    onClick={() => handleDelete(Number(params.id))}/>
            ]
        }
    ];

    return (
        <DashboardLayout>
            <Box sx={{ width: "100%" }}>
                <Paper elevation={3} sx={{ p: 3 }}>
                    <Typography variant="h4" gutterBottom> Menus </Typography>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                        <Button variant="contained" onClick={() => navigate("/menus/new")}>
                            New Menu
                        </Button>
                    </Box>
                    <DataGrid
                        rows={data?.content ?? []}
                        columns={columns}
                        loading={isLoading}
                        rowCount={data?.totalElements ?? 0}
                        paginationMode="server"
                        paginationModel={paginationModel}
                        onPaginationModelChange={setPaginationModel}
                        pageSizeOptions={[5, 10, 20, 50]}
                        autoHeight
                        disableRowSelectionOnClick/>
                </Paper>
            </Box>
        </DashboardLayout>
    );
}