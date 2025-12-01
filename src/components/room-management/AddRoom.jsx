import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  FormLabel,
  Typography,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDropzone } from "react-dropzone";
import { HotlierController } from "../../api/hotlierController";
import { AddRoomValidationSchema } from "../../utils/validationSchema";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

const amenitiesList = [
  { key: "wifi", label: "WiFi" },
  { key: "ac", label: "AC" },
  { key: "tv", label: "TV" },
  { key: "balcony", label: "Balcony" },
  { key: "attached_bathroom", label: "Attached Bathroom" },
  { key: "room_service", label: "Room Service" },
  { key: "breakfast_included", label: "Breakfast Included" },
];

export default function AddRoom() {
  const [hotelList, setHotelList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    HotlierController.getHotels()
      .then((response) => {
        setHotelList(response.data.data);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const initialValues = {
    hotel_id: "",
    room_type: "",
    room_title: "",
    room_description: "",
    max_adults: 2,
    max_children: 0,
    base_price: "",
    tax_percentage: 0,
    currency: "INR",
    main_image: null,
    gallery_images: [],
    amenities: {
      wifi: false,
      ac: false,
      tv: false,
      balcony: false,
      attached_bathroom: false,
      room_service: false,
      breakfast_included: false,
    },
    number_of_rooms: 1,
    available_rooms: 1,
    max_guests: 1,
  };

  return (
    <>
      <Typography variant="h5" gutterBottom sx={{ mb: 1, marginLeft:3 }}>
        Create Hotel Room
      </Typography>
      <Typography variant="body1" sx={{ mb: 3,marginLeft:3 }}>
        Provide the essential information to add room for the particular Hotel.
      </Typography>
      <Formik
        initialValues={initialValues}
        validationSchema={AddRoomValidationSchema}
        onSubmit={(values, { resetForm }) => {
          console.log("function is runing");
          console.log(values);

          const formData = new FormData();

          // append all textfields
          for (const key in values) {
            if (
              key != "main_image" &&
              key !== "gallery_images" &&
              key !== "amenities"
            ) {
              formData.append(key, values[key]);
            }
          }

          if (values.amenities) {
            formData.append("amenities", JSON.stringify(values.amenities));
          }

          // Append single image files
          if (values.main_image.length > 0 && values.main_image[0].file) {
            formData.append("main_image", values.main_image[0].file);
          }

          // Append multiple images
          if (values.gallery_images?.length > 0) {
            const galleryArray = values.gallery_images.map(
              (previewFile) => previewFile.file
            );
            galleryArray.forEach((file) => {
              formData.append("gallery_images", file);
            });
          }

          console.log("fomdata for adding hotel:", formData);

          HotlierController.addRoom(formData)
            .then((response) => {
              console.log(response);
              resetForm();
            })
            .catch((error) => {
              console.log(error);
            });
        }}
      >
        {({
          values,
          handleChange,
          handleBlur,
          setFieldValue,
          touched,
          errors,
          validateForm,
        }) => {
          // main image logic start
          const { getRootProps: mainRootProps, getInputProps: mainInputProps } =
            useDropzone({
              onDrop: (acceptedFiles) => {
                const file = acceptedFiles[0];
                console.log("file: ", file);
                if (file) {
                  console.log("file", file);
                  const previewFile = {
                    preview: URL.createObjectURL(file),
                    file,
                    path: file.path || file.name,
                    relativePath: file.path || file.name,
                  };
                  console.log("preview File:", previewFile.file);

                  setFieldValue("main_image", [previewFile]);
                }
              },
              accept: {
                "image/jpeg": [],
                "image/png": [],
                "image/gif": [],
                "image/svg+xml": [],
                "image/jpg": [],
              },
              multiple: false,
            });
          //   main image logic end

          // gallery image logic start
          const {
            getRootProps: galleryRootProps,
            getInputProps: galleryInputProps,
          } = useDropzone({
            onDrop: (acceptedFiles) => {
              // Optional: generate preview images if needed for UI
              const previewFiles = acceptedFiles.map((file) => ({
                preview: URL.createObjectURL(file),
                file,
                path: file.path || file.name,
                relativePath: file.path || file.name,
              }));

              setFieldValue("gallery_images", [
                ...(values.gallery_images || []),
                ...previewFiles,
              ]);
            },
            accept: {
              "image/jpeg": [],
              "image/png": [],
              "image/gif": [],
              "image/svg+xml": [],
              "image/jpg": [],
            },
            multiple: true,
          });
          // gallery image logic end
          const removeImage = (index) => {
            const updated = [...values.gallery_images];
            updated.splice(index, 1);
            setFieldValue("gallery_images", updated);
          };
          return (
            <Form>
              <Grid container spacing={2}>
                {/* Left Panel */}
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 9 }}>
                  <Box sx={{ p: 3, bgcolor: "white", marginLeft:3 }}>
                    {/* <Form> */}
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                        <FormLabel htmlFor="Hotel-ID" sx={{ fontWeight: 500 }}>
                          Select Hotel
                        </FormLabel>
                        <TextField
                          select
                          fullWidth
                          name="hotel_id"
                          value={values.hotel_id}
                          onChange={handleChange}
                          size="small"
                          displayEmpty
                        >
                          {loading ? (
                            <MenuItem value="" disabled>
                              <CircularProgress size={20} /> Loading...
                            </MenuItem>
                          ) : hotelList.length > 0 ? (
                            hotelList.map((hotel) => (
                              <MenuItem
                                key={hotel.hotel_id}
                                value={hotel.hotel_id}
                              >
                                {hotel.name}
                              </MenuItem>
                            ))
                          ) : (
                            <MenuItem disabled>No Hotels Found</MenuItem>
                          )}
                        </TextField>
                        <ErrorMessage
                          name="hotel_id"
                          component="div"
                          style={{ color: "red", paddingBlock: "2px" }}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                        <FormLabel htmlFor="Room-Type" sx={{ fontWeight: 500 }}>
                          Room Type
                        </FormLabel>
                        <TextField
                          select
                          fullWidth
                          name="room_type"
                          value={values.room_type}
                          onChange={handleChange}
                          size="small"
                          displayEmpty
                          SelectProps={{
                            renderValue: (selected) => {
                              if (!selected) {
                                return "Select Room Type";
                              }
                              return selected;
                            },
                          }}
                        >
                          <MenuItem disabled value="">
                            Select Room Type
                          </MenuItem>
                          <MenuItem value="Single">Single</MenuItem>
                          <MenuItem value="Double">Double</MenuItem>
                          <MenuItem value="Deluxe">Deluxe</MenuItem>
                        </TextField>

                        <ErrorMessage
                          name="room_type"
                          component="div"
                          style={{ color: "red", paddingBlock: "2px" }}
                        />
                      </Grid>
                      <Grid item size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                        <FormLabel
                          htmlFor="Room-Title"
                          sx={{ fontWeight: 500 }}
                        >
                          Room Title
                        </FormLabel>
                        <TextField
                          fullWidth
                          name="room_title"
                          // label="Room Title"
                          placeholder="Room Title"
                          variant="outlined"
                          value={values.room_title}
                          onChange={handleChange}
                          size="small"
                        />
                        <ErrorMessage
                          name="room_title"
                          component="div"
                          style={{ color: "red", paddingBlock: "2px" }}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                        <FormLabel
                          htmlFor="Room-Description"
                          sx={{ fontWeight: 500 }}
                        >
                          Room Description
                        </FormLabel>
                        <TextField
                          fullWidth
                          multiline
                          minRows={2}
                          name="room_description"
                          placeholder="Room Description"
                          variant="outlined"
                          size="small"
                          value={values.room_description}
                          onChange={handleChange}
                        />
                        <ErrorMessage
                          name="room_description"
                          component="div"
                          style={{ color: "red", paddingBlock: "2px" }}
                        />
                      </Grid>

                      {/* Pricing */}
                      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                        <FormLabel
                          htmlFor="Base-Price"
                          sx={{ fontWeight: 500 }}
                        >
                          Base Price
                        </FormLabel>
                        <TextField
                          fullWidth
                          type="number"
                          name="base_price"
                          variant="outlined"
                          placeholder="Base Price"
                          value={values.base_price}
                          size="small"
                          onChange={handleChange}
                        />
                        <ErrorMessage
                          name="base_price"
                          component="div"
                          style={{ color: "red", paddingBlock: "2px" }}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                        <FormLabel htmlFor="Tax%" sx={{ fontWeight: 500 }}>
                          Tax
                        </FormLabel>
                        <TextField
                          fullWidth
                          type="number"
                          name="tax_percentage"
                          placeholder="Tax %"
                          value={values.tax_percentage}
                          size="small"
                          onChange={handleChange}
                        />
                        <ErrorMessage
                          name="tax_percentage"
                          component="div"
                          style={{ color: "red", paddingBlock: "2px" }}
                        />
                      </Grid>

                      {/* Guests */}
                      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                        <FormLabel
                          htmlFor="Max-Adults"
                          sx={{ fontWeight: 500 }}
                        >
                          Max Adults
                        </FormLabel>

                        <TextField
                          select
                          fullWidth
                          name="max_adults"
                          value={values.max_adults}
                          onChange={handleChange}
                          placeholder="Max Adults"
                          size="small"
                        >
                          {[1, 2, 3, 4].map((num) => (
                            <MenuItem key={num} value={num}>
                              {num}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>

                      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                        <FormLabel
                          htmlFor="Max-Children"
                          sx={{ fontWeight: 500 }}
                        >
                          Max Children
                        </FormLabel>
                        <TextField
                          select
                          fullWidth
                          type="number"
                          name="max_children"
                          placeholder="Max Children"
                          value={values.max_children}
                          onChange={handleChange}
                          size="small"
                        >
                          {[0, 1, 2].map((num) => (
                            <MenuItem key={num} value={num}>
                              {num}
                            </MenuItem>
                          ))}
                        </TextField>
                        <ErrorMessage
                          name="max_children"
                          component="div"
                          style={{ color: "red", paddingBlock: "2px" }}
                        />
                      </Grid>

                      {/* Main Image start */}
                      <Grid item xs={12} sx={{ width: "100%" }}>
                        <Box sx={{ width: "100%", marginTop: 2 }}>
                          <FormLabel sx={{ fontWeight: 500 }}>
                            Main Image
                          </FormLabel>
                          <Box
                            {...mainRootProps()}
                            sx={{
                              border: "1px dashed gray",
                              padding: 2,
                              textAlign: "center",
                              cursor: "pointer",
                              mt: 1,
                            }}
                          >
                            <input {...mainInputProps()} />
                            <Typography>Drop a file to upload</Typography>
                            <Typography variant="body2">or</Typography>
                            <Button variant="contained" color="error">
                              Upload an image
                            </Button>
                          </Box>

                          {values.main_image && (
                            <Box
                              sx={{
                                mt: 2,
                                width: 100,
                                height: 100,
                                borderRadius: 1,
                                overflow: "hidden",
                                position: "relative",
                                border: "1px solid var(--black-color)",
                              }}
                            >
                              <img
                                src={values.main_image[0].preview}
                                alt="main-preview"
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                }}
                              />
                              <IconButton
                                size="small"
                                onClick={() => removeImage(index)}
                              >
                                <CloseIcon fontSize="small" />
                              </IconButton>
                            </Box>
                          )}
                        </Box>
                      </Grid>
                      {/* second image end */}

                      <Grid item xs={12} sx={{ width: "100%" }}>
                        <Box sx={{ width: "100%", marginTop: 2 }}>
                          <FormLabel
                            htmlFor="special-facilities"
                            sx={{ fontWeight: 500 }}
                          >
                            Image Gallery
                          </FormLabel>

                          <Box
                            {...galleryRootProps()}
                            sx={{
                              border: "1px dashed gray",
                              padding: "20px",
                              textAlign: "center",
                              cursor: "pointer",
                              marginTop: 1,
                            }}
                          >
                            <input {...galleryInputProps()} />
                            <Typography>Drop Files To Upload</Typography>
                            <Typography variant="body2">or</Typography>
                            <Button variant="contained" color="error">
                              Upload an image
                            </Button>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              gap: 2,
                              flexWrap: "wrap",
                              marginTop: 2,
                            }}
                          >
                            {values.gallery_images.map((image, index) => (
                              <Box
                                key={index}
                                sx={{
                                  position: "relative",
                                  width: 100,
                                  height: 100,
                                  borderRadius: 1,
                                  overflow: "hidden",
                                  border: "1px solid var(--black-color)",
                                }}
                              >
                                <img
                                  src={image.preview}
                                  alt={`preview-${index}`}
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                  }}
                                />
                                <IconButton
                                  size="small"
                                  onClick={() => removeImage(index)}
                                >
                                  <CloseIcon fontSize="small" />
                                </IconButton>
                              </Box>
                            ))}
                          </Box>
                        </Box>
                      </Grid>

                      {/* Example (Upload logic omitted for brevity) */}
                      {/* Add your file uploader & image preview code here */}
                    </Grid>
                    {/* </Form> */}
                  </Box>
                </Grid>

                {/* Right Panel */}
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 3 }}>
                  <Box
                    sx={{
                      position: { md: "sticky" },
                      top: { md: 105 },
                      border: "1px solid #e0e0e0",
                      p: 3,
                      bgcolor: "white",
                    }}
                  >
                    <Typography variant="h6" gutterBottom>
                      Quick Options
                    </Typography>

                    {/* Amenities */}
                    <Typography variant="subtitle2" gutterBottom>
                      Amenities
                    </Typography>
                    <Grid container spacing={1}>
                      {amenitiesList.map((a) => (
                        <Grid item xs={6} key={a.key}>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={values.amenities[a.key]}
                                onChange={handleChange}
                                name={`amenities.${a.key}`}
                              />
                            }
                            label={a.label}
                          />
                        </Grid>
                      ))}

                      {/* Submit Button */}
                      <Grid item xs={12}>
                        <Button
                          size="small"
                          type="submit"
                          fullWidth
                          variant="contained"
                          onClick={async () => {
    const validationErrors = await validateForm();
    console.log("Validation Errors:", validationErrors);
  }}
                          sx={{
                            py: 1,
                            fontSize: "16px",
                            mt: 2,
                            mb: 2,
                            backgroundColor: "var(--orange-color)",
                            "&:hover": { backgroundColor: "var(--blue-color)" },
                          }}
                        >
                          Add Room
                        </Button>
                      </Grid>
                    </Grid>
                  </Box>
                </Grid>
              </Grid>
            </Form>
          );
        }}
      </Formik>
    </>
  );
}
