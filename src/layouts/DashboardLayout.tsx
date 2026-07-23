import { Box, Toolbar } from "@mui/material";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

interface Props {
    children: React.ReactNode;
}

export default function DashboardLayout({
    children
}: Props) {

    return (

        <Box sx={{ display: "flex" }}>

            <Navbar />

            <Sidebar />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    minWidth: 0,      // <-- IMPORTANT
                    overflowX: "auto" // <-- Prevent layout overflow
                }}
            >
                <Toolbar />
                {children}
            </Box>

        </Box>

    );

}