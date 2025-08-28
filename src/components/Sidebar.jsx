import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Collapse,
} from "@mui/material";
import BeenhereIcon from "@mui/icons-material/Beenhere";
import UpcomingIcon from "@mui/icons-material/Upcoming";
import CancelIcon from "@mui/icons-material/Cancel";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ApartmentIcon from "@mui/icons-material/Apartment";
import EventNoteIcon from "@mui/icons-material/EventNote";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import DomainAddIcon from '@mui/icons-material/DomainAdd';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import InventoryIcon from '@mui/icons-material/Inventory';
import ListAltIcon from '@mui/icons-material/ListAlt';
import UpdateIcon from '@mui/icons-material/Update';
import { useTheme, useMediaQuery } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ open, onClose }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

  const [openBooking, setOpenBooking] = useState(false);
  const [openHotel, setOpenHotel] = useState(false);
  const [openRoom, setOpenRoom] = useState(false);
  const [openInventory, setOpenInventory] = useState(false);

  const handleNavigation = (path) => {
    navigate(path);
    if (isMobile) onClose();
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      variant={isMobile ? "temporary" : "permanent"}
      sx={{
        height: "100vh",
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
          bgcolor: "var(--sidebar-color)",
          position: "fixed",
          top: { xs: "72px", sm: "78px", md: "80px" },
        },
      }}
      anchor="left"
    >
      <List sx={{ padding: "0" }}>
        {/* Dashboard */}
        <ListItem button onClick={() => handleNavigation("/dashboard")} sx={itemStyles}>
          <ListItemIcon><DashboardIcon sx={iconStyles} /></ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>

        {/* Booking */}
        <ListItem button onClick={() => setOpenBooking(!openBooking)} sx={itemStyles}>
          <ListItemIcon><EventNoteIcon sx={iconStyles} /></ListItemIcon>
          <ListItemText primary="Booking" />
          {openBooking ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        <Collapse in={openBooking} timeout="auto" unmountOnExit>
          {[
            { label: "Upcoming", icon: <UpcomingIcon />, path: "/dashboard/booking/upcoming" },
            { label: "Complete", icon: <BeenhereIcon />, path: "/dashboard/booking/complete" },
            { label: "Cancelled", icon: <CancelIcon />, path: "/dashboard/booking/cancelled" },
          ].map((item, idx) => (
            <ListItem button key={idx} sx={subItemStyles} onClick={() => handleNavigation(item.path)}>
              <ListItemIcon sx={subIconStyles}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </Collapse>

        {/* Manage Hotel */}
        <ListItem button onClick={() => setOpenHotel(!openHotel)} sx={itemStyles}>
          <ListItemIcon><ApartmentIcon sx={iconStyles} /></ListItemIcon>
          <ListItemText primary="Manage Hotel" />
          {openHotel ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        <Collapse in={openHotel} timeout="auto" unmountOnExit>
          {[
            { label: "Add Hotel", icon: <DomainAddIcon />, path: "/dashboard/hotel/add-hotel" },
            { label: "Hotel List", icon: <HomeWorkIcon />, path: "/dashboard/hotel/allhotels" },
            { label: "Update Hotel", icon: <UpdateIcon />, path: "/dashboard/hotel/update-hotel" },
          ].map((item, idx) => (
            <ListItem button key={idx} sx={subItemStyles} onClick={() => handleNavigation(item.path)}>
              <ListItemIcon sx={subIconStyles}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </Collapse>

        {/* Manage Room */}
        <ListItem button onClick={() => setOpenRoom(!openRoom)} sx={itemStyles}>
          <ListItemIcon><MeetingRoomIcon sx={iconStyles} /></ListItemIcon>
          <ListItemText primary="Manage Room" />
          {openRoom ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        <Collapse in={openRoom} timeout="auto" unmountOnExit>
          {[
            { label: "Add Room", icon: <DomainAddIcon />, path: "/dashboard/room/add-room" },
            { label: "Update Room", icon: <UpdateIcon />, path: "/dashboard/room/update-room" },
          ].map((item, idx) => (
            <ListItem button key={idx} sx={subItemStyles} onClick={() => handleNavigation(item.path)}>
              <ListItemIcon sx={subIconStyles}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </Collapse>

        {/* Manage Inventory */}
        <ListItem button onClick={() => setOpenInventory(!openInventory)} sx={itemStyles}>
          <ListItemIcon><InventoryIcon sx={iconStyles} /></ListItemIcon>
          <ListItemText primary="Manage Inventory" />
          {openInventory ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        <Collapse in={openInventory} timeout="auto" unmountOnExit>
          {[
            { label: "Add Inventory", icon: <DomainAddIcon />, path: "/dashboard/inventory/add" },
            { label: "Show Inventory", icon: <ListAltIcon />, path: "/dashboard/inventory/show" },
          ].map((item, idx) => (
            <ListItem button key={idx} sx={subItemStyles} onClick={() => handleNavigation(item.path)}>
              <ListItemIcon sx={subIconStyles}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </Collapse>
      </List>
    </Drawer>
  );
};

const itemStyles = {
  color: "var(--white-color)",
  "&:hover": {
    backgroundColor: "var(--orange-color)",
    color: "var(--white-color)",
    cursor: "pointer",
    "& .MuiSvgIcon-root": { color: "var(--white-color)" },
  },
};

const subItemStyles = {
  pl: 5,
  color: "var(--white-color)",
  "&:hover": {
    backgroundColor: "var(--orange-color)",
    color: "var(--white-color)",
    cursor: "pointer",
    "& .MuiSvgIcon-root": { color: "var(--white-color)" },
  },
};

const iconStyles = { color: "var(--white-color)" };
const subIconStyles = { color: "var(--white-color)", minWidth: "35px" };

export default Sidebar;
