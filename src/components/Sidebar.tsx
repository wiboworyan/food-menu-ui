import {
    Drawer,
    Toolbar,
    List,
    ListItemButton,
    ListItemText
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

export default function Sidebar() {

    const navigate = useNavigate();

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box"
                }
            }}
        >
            {/* Push drawer content below AppBar */}
            <Toolbar />

            <List>

                <ListItemButton onClick={() => navigate("/dashboard")}>
                    <ListItemText primary="Dashboard" />
                </ListItemButton>

                <ListItemButton onClick={() => navigate("/categories")}>
                    <ListItemText primary="Categories" />
                </ListItemButton>

                <ListItemButton onClick={() => navigate("/menus")}>
                    <ListItemText primary="Menus" />
                </ListItemButton>

            </List>
        </Drawer>
    );
}