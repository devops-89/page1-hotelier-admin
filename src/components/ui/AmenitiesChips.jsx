// ✅ AmenitiesChips Component
import { useState } from "react";
import { Box,Chip } from "@mui/material";

const AmenitiesChips = ({ amenities }) => {
  const [showAll, setShowAll] = useState(false);

  const filteredAmenities = Object.entries(amenities)
    .filter(([_, value]) => value === true)
    .map(([key]) => key);

  const visibleAmenities = showAll
    ? filteredAmenities
    : filteredAmenities.slice(0, 3);

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
      {visibleAmenities.map((amenity, index) => (
        <Chip
          key={index}
          label={amenity}
          size="small"
          color="primary"
          variant="outlined"
        />
      ))}
      {filteredAmenities.length > 3 && (
        <Chip
          label={showAll ? "Show Less" : "...more"}
          size="small"
          variant="filled"
          onClick={() => setShowAll(!showAll)}
          sx={{ cursor: "pointer", fontWeight: "bold" }}
        />
      )}
    </Box>
  );
};

export default AmenitiesChips;