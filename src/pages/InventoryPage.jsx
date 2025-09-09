import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import InventoryDrawer from "../components/ui/InventorySwiper";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  CircularProgress,
  Paper,
  Avatar,
} from "@mui/material";
import AmenitiesChips from "../components/ui/AmenitiesChips";

import { COLORS } from "../utils/colors";
import { HotlierController } from "../api/hotlierController";

const InventoryPage = () => {
  const { hotelId } = useParams();
  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch hotel + rooms
  useEffect(() => {
    const fetchHotelData = async () => {
      try {
        let response = await HotlierController.roomsByHotelId(hotelId);
        console.log("hotel Details: ", response.data.data);
        setHotel(response?.data?.data[0]?.hotel);
        setRooms(response?.data?.data || []);
      } catch (err) {
        console.error("Error fetching hotel/rooms:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHotelData();
  }, [hotelId]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box p={3}>
      {/* Hotel Info */}
      {hotel && (
        <Paper
          sx={{
            p: 3,
            mb: 4,
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            gap: 3,
          }}
        >
          {/* Hotel Image */}
          <Avatar
            variant="rounded"
            src={hotel?.main_image}
            alt={hotel?.name}
            sx={{ width: 100, height: 100, borderRadius: "12px" }}
          />

          {/* Hotel Details */}
          <Box>
            <Typography variant="h5" sx={{textTransform:"uppercase"}} fontWeight="600">
              {hotel?.name}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {hotel?.address_line}, {hotel?.city}, {hotel?.country}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Contact: {hotel?.contact_phone}
            </Typography>
          </Box>
        </Paper>
      )}

      {/* Rooms Table */}
      <Paper sx={{ p: 2, borderRadius: "16px" }}>
        <Typography variant="h6" fontWeight="600" gutterBottom>
          Rooms
        </Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Room Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Type</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Capacity</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Base Price</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Facilities</TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rooms.length > 0 ? (
              rooms.map((room) => (
                <TableRow key={room.id}>
                  <TableCell sx={{textTransform:"uppercase"}}>{room?.room_title}</TableCell>
                  <TableCell sx={{textTransform:"uppercase"}}>{room?.room_type}</TableCell>
                  <TableCell sx={{textTransform:"uppercase"}}>{room?.max_adults + room?.max_children} guests</TableCell>
                  <TableCell>₹{room?.base_price}</TableCell>
                  <TableCell sx={{ maxWidth: "200px" }}><AmenitiesChips amenities={room?.amenities} /></TableCell>
                  <TableCell align="right">
                    {/* <Button
                      variant="contained"
                      color="primary"
                      startIcon={<Add />}
                      onClick={() => console.log("Open Inventory for Room:", room.id)}
                      sx={{
                        textTransform: "none",
                        borderRadius: "12px",
                        bgcolor: COLORS.PRIMARY,
                      }}
                    >
                      Add Inventory
                    </Button> */}
                    <InventoryDrawer roomId={room?.id} />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No rooms found for this hotel.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default InventoryPage;
