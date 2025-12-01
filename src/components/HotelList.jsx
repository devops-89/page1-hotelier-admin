import React, { useState } from "react";

import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";
import AmenitiesChips from "./ui/AmenitiesChips";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  MenuItem,
  FormControl,
  Pagination,
  Box,
  Avatar,
  Typography,
  Chip,
  Select,
} from "@mui/material";
import { useDebounce } from "../hooks/debounce";


const HotelList = ({ data, onActionClick, table_heading }) => {

  console.log("All Hotels Data: ",data);
  const [searchTerm, setSearchTerm] = useState("");
  const debounceSearchTerm = useDebounce(searchTerm, 500);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [open,setOpen]=useState(false);
  const navigate=useNavigate();

  const filterKeys = ["name", "email"];

  const filteredData = data.filter((item) =>
    filterKeys.some((key) =>
      String(item[key]).toLowerCase().includes(debounceSearchTerm.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredData.length / entriesPerPage);
  const displayedData = filteredData.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage
  );



  return (
    <Box marginLeft={4}>
      <Box
        sx={{
          display: "flex",
          justifyContent: { xs: "center", sm: "center", md: "space-between" },
          alignItems: "center",
          flexWrap: "wrap",
          marginBottom: 2,
          
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontSize: "18px",
              fontWeight: "600",
              marginBottom: "5px",
             
              textAlign: { xs: "center", sm: "center", md: "start" },
            }}
          >
            {table_heading.heading}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: "15px",
              fontWeight: "400",
              marginBottom: "5px",
              textAlign: { xs: "center", sm: "center", md: "start" },
            }}
          >
            {table_heading.para}
          </Typography>
        </Box>

        <Box sx={{ display: "flex"}}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <Select
              value={entriesPerPage}
              sx={{
                backgroundColor: "var(--white-color)",
                marginRight: "10px",
              }}
              onChange={(e) => setEntriesPerPage(parseInt(e.target.value, 10))}
            >
              {[5, 10, 20, 50].map((count) => (
                <MenuItem key={count} value={count}>
                  {count}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            size="small"
            label="Search"
            variant="outlined"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ backgroundColor: "var(--white-color)" }}
          />
        </Box>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "var(--sidebar-color)" , }}>
            <TableRow>
              <TableCell sx={headStyle}>Image</TableCell>
              <TableCell sx={headStyle}>Name</TableCell>
              <TableCell sx={headStyle}>Facilities</TableCell>
              <TableCell sx={headStyle}>Rating</TableCell>
              <TableCell sx={headStyle}>Price</TableCell>
              <TableCell sx={headStyle}>Tax(%)</TableCell>
              <TableCell sx={headStyle}>Phone</TableCell>
              <TableCell sx={headStyle}>City</TableCell>
              <TableCell sx={headStyle}>Country</TableCell>
              <TableCell sx={headStyle}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayedData.length !== 0 ? (
              displayedData.map((item) => (
                <TableRow
                  key={item.id}
                  sx={{
                    "&:hover": {
                      backgroundColor: "rgba(0, 0, 0, 0.08)",
                    },
                  }}
                >
                  <TableCell>
                    <Avatar src={item.main_image} />
                  </TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell sx={{ maxWidth: "200px" }}>
                    <AmenitiesChips amenities={item.amenities} />
                  </TableCell>
                  <TableCell>{item["star_rating"]}</TableCell>
                  <TableCell>{item["base_price"]}</TableCell>
                  <TableCell>{item["tax_percentage"]}</TableCell>
                  <TableCell>{item["contact_phone"]}</TableCell>
                  <TableCell>{item.city}</TableCell>
                  <TableCell>{item.country}</TableCell>
                 
                  <TableCell align="center" sx={{ padding: 0 }}>
  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100%",
      gap: "2px",
      padding: 1,
    }}
  >
    <Button
      variant="contained"
      onClick={() => navigate(`/dashboard/hotel/${item.hotel_id}/inventory`)} 
      sx={{
        minWidth: "100px",
        padding: "6px 12px",
        backgroundColor: "var(--orange-color)",
        fontWeight: "600",
        textTransform: "none",
        "&:hover": {
          backgroundColor: "var(--blue-color)",
        },
      }}
    >
    <AddIcon /> Inventory
    </Button>
  </Box>
</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={10} sx={{ fontSize: "16px" }}>
                  No Data Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ display: "flex", justifyContent: "flex-end", marginTop: 2 }}>
        <Pagination
          count={totalPages}
          page={currentPage}
          onChange={(_, page) => setCurrentPage(page)}
          sx={{
            "& .MuiButtonBase-root": {
              backgroundColor: "var(--orange-color)",
              color: "var(--white-color)",
            },
            "& .Mui-selected": {
              color: "var(--black-color)",
              backgroundColor: "var(--table-head-color)",
            },
            "& :hover": { color: "var(--black-color)" },
          }}
        />
      </Box>
     
    </Box>
  );
};

const headStyle = {
  fontSize: "15px",
  fontWeight: "500",
  color: "var(--white-color)",
};



export default HotelList;
