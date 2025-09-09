import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import { Add, Close } from "@mui/icons-material";
import { COLORS } from "../../utils/colors";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import {
  Switch,
  FormControlLabel,
  Card,
  CardContent,
  IconButton
} from "@mui/material";
import { HotlierController } from "../../api/hotlierController";

export default function InventoryDrawer({ roomId, onSubmitInventory }) {
  const [open, setOpen] = React.useState(false);
  const [inventoryData, setInventoryData] = React.useState({});

  // today's date normalized to midnight
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // max date = today + 7 days
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 7);
  maxDate.setHours(0, 0, 0, 0);

  const toggleDrawer = (openState) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setOpen(openState);
  };

  const handleDateClick = (date) => {
    const dateStr = date.toISOString().split("T")[0];
    setInventoryData((prev) => ({
      ...prev,
      [dateStr]: prev[dateStr] || { available: true, rooms: "", price: "" }
    }));
  };

  const handleChange = (dateStr, field, value) => {
    setInventoryData((prev) => ({
      ...prev,
      [dateStr]: { ...prev[dateStr], [field]: value }
    }));
  };

  const handleRemoveDate = (dateStr) => {
    setInventoryData((prev) => {
      const updated = { ...prev };
      delete updated[dateStr];
      return updated;
    });
  };

  const handleSubmit = async () => {
  if (Object.keys(inventoryData).length === 0) {
    alert("Please select at least one date");
    return;
  }

  const payload = {
    roomTypeId: roomId,
    inventory: Object.entries(inventoryData).map(([date, values]) => ({
      date,
      available: values.available,
      rooms: values.rooms ? Number(values.rooms) : undefined,
      price: values.price ? Number(values.price) : undefined
    }))
  };

  console.log("Inventory Data Payload:", payload);

  try {
    // API call to backend
const response=await HotlierController.generateInventory(payload);
console.log("API Response:", response.data);

    // if parent callback is passed, send data upward
    if (onSubmitInventory) onSubmitInventory(payload);

    alert("Inventory added successfully!");

    // reset form + close drawer
    setInventoryData({});
    setOpen(false);

  } catch (error) {
    console.error("Error adding inventory:", error);
    alert(
      error.response?.data?.message || "Failed to add inventory. Please try again."
    );
  }
};


  const drawerContent = (
    <Box sx={{ width: 350, p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Add Inventory
      </Typography>
      <Divider sx={{ mb: 2 }} />

      {/* Instructional text */}
      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
        You can only set the <strong>next 7 days</strong> availability status.
        <br />
        Please select the dates for which you want to set availability.
      </Typography>

      {/* Calendar with restriction (only tomorrow to +7 days) */}
      <Calendar
        onClickDay={handleDateClick}
        tileDisabled={({ date }) => date <= today || date > maxDate}
      />

      <Box mt={2}>
        {Object.keys(inventoryData).map((dateStr) => (
          <Card key={dateStr} sx={{ mb: 2, position: "relative" }}>
            {/* Cross Button */}
            <IconButton
              size="small"
              sx={{ position: "absolute", top: 4, right: 4 }}
              onClick={() => handleRemoveDate(dateStr)}
            >
              <Close fontSize="small" />
            </IconButton>

            <CardContent>
              <Typography variant="subtitle1">
                Availability for {dateStr}
              </Typography>

              <FormControlLabel
                control={
                  <Switch
                    checked={inventoryData[dateStr].available}
                    onChange={(e) =>
                      handleChange(dateStr, "available", e.target.checked)
                    }
                  />
                }
                label={
                  inventoryData[dateStr].available ? "Available" : "Closed"
                }
              />

              <TextField
                label="Rooms"
                type="number"
                value={inventoryData[dateStr].rooms}
                onChange={(e) =>
                  handleChange(dateStr, "rooms", e.target.value)
                }
                fullWidth
                sx={{ mt: 1 }}
              />

              <TextField
                label="Price"
                type="number"
                value={inventoryData[dateStr].price}
                onChange={(e) =>
                  handleChange(dateStr, "price", e.target.value)
                }
                fullWidth
                sx={{ mt: 1 }}
              />
            </CardContent>
          </Card>
        ))}
      </Box>

      {Object.keys(inventoryData).length > 0 && (
        <>
          <Typography
            variant="body2"
            color="textSecondary"
            sx={{ mt: 1, mb: 1 }}
          >
            After filling the details for selected dates, click below to save
            availability.
          </Typography>

          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            fullWidth
            sx={{
              textTransform: "none",
              borderRadius: "12px",
              bgcolor: COLORS.PRIMARY
            }}
          >
            Save Inventory
          </Button>
        </>
      )}
    </Box>
  );

  return (
    <div>
      <Button
        onClick={toggleDrawer(true)}
        variant="contained"
        color="primary"
        startIcon={<Add />}
        sx={{
          textTransform: "none",
          borderRadius: "12px",
          bgcolor: COLORS.PRIMARY
        }}
      >
        Add Inventory
      </Button>
      <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
        {drawerContent}
      </Drawer>
    </div>
  );
}
