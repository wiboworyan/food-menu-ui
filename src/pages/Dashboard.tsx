import { Paper, Typography } from "@mui/material";
import DashboardLayout from '../layouts/DashboardLayout';

export default function Dashboard() {
    return (
        <DashboardLayout>
            <Paper sx={{ p: 3 }}>
                <Typography variant="h4"> Dashboard </Typography>
            </Paper>
        </DashboardLayout>
    );
}
