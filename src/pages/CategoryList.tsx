import { Button, Paper, Typography, Box } from "@mui/material";
import { DataGrid,  type GridColDef, GridActionsCellItem } from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";
import { useCategories } from "../hooks/useCategories";
import { useState } from "react";
import { categoryService } from "../services/categoryService";

import DashboardLayout from "../layouts/DashboardLayout";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CategoryList() {
    const navigate = useNavigate();
    const [paginationModel, setPaginationModel] = useState({
        page: 0,
        pageSize: 10
    });
    const { data, isLoading } = useCategories(
        paginationModel.page,
        paginationModel.pageSize
    );
    const columns: GridColDef[] = [
        { field: "id", headerName: "ID", width: 80 },
        { field: "name", headerName: "Name", flex: 1 },
        { field: "description", headerName: "Description", flex: 2 },
        { field: "actions", type: "actions", width: 100,
            getActions: (params) => [
                <GridActionsCellItem
                    icon={<EditIcon />}
                    label="Edit"
                    onClick={() => navigate(`/categories/${params.id}`)} />,
                <GridActionsCellItem
                    icon={<DeleteIcon />}
                    label="Delete"
                    onClick={() => handleDelete(Number(params.id))} />
            ]
        }
    ];

    async function handleDelete(id: number) {
        if (!window.confirm("Delete this category?")) {
            return;
        }
        await categoryService.delete(id);
        window.location.reload();
    }

    return (
        <DashboardLayout>
            <Box sx={{ width: "100%" }}>
                <Paper elevation={3} sx={{ width: "100%", p: 3 }} >
                    <Typography variant="h4" gutterBottom > Categories </Typography>
                    <Box sx={{ display:"flex", justifyContent:"space-between", mb:3}}>
                        <Button variant="contained" onClick={() => navigate("/categories/new")}>
                            New Category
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