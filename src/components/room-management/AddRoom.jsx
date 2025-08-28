import React from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  FormLabel,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import { Formik,Form } from "formik";
import * as Yup from "yup";
import { useDropzone } from "react-dropzone";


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
  return (
    <>
     <Typography variant="h5" gutterBottom sx={{ mb: 1 }}>
            Create Hotel Room
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Provide the essential information to add room for the particular Hotel.
          </Typography>
    <Formik
      initialValues={{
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
      }}
      validationSchema={Yup.object({
        hotel_id: Yup.string().required("Hotel ID is required"),
        room_type: Yup.string().required("Room type is required"),
        room_title: Yup.string().required("Room title is required"),
        base_price: Yup.number().required("Base price is required"),
        max_guests: Yup.number().min(1).required("Max guests is required"),
      })}
      onSubmit={(values) => {
                console.log(values);
      
                const formData = new FormData();
      
                // append all textfields
                for (const key in values) {
                  if (key != "main_image" && key !== "gallery_images" && key !== "amenities") {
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
      
                
      
                console.log("fomdata for adding hotel:",formData);
      
                // HotlierController.addHotel(formData)
                //   .then((response) => {
                //     console.log(response);
                //   })
                //   .catch((error) => {
                //     console.log(error);
                //   });
              }}
    >
      {({values, handleChange, handleBlur, setFieldValue,touched}) => {
         // main image logic start
                  const { getRootProps: mainRootProps, getInputProps: mainInputProps } =
                    useDropzone({
                      onDrop: (acceptedFiles) => {
                        const file = acceptedFiles[0];
                        console.log("file: ",file);
                        if (file) {
                          console.log("file", file);
                          const previewFile = {
                            preview: URL.createObjectURL(file),
                            file,
                            path: file.path || file.name,
                            relativePath: file.path || file.name,
                          };
                          console.log("preview File:",previewFile.file);
        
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
        
                      // ✅ Only send raw files to Formik state
                      setFieldValue("gallery_images", [
                        ...(values.gallery_images || []),
                        ...previewFiles,
                      ]);
        
                      // Optional: if you need previewFiles for rendering, use useState to store them separately
                      // setGalleryPreviewImages([...galleryPreviewImages, ...previewFiles]);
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
        return (
        <>
         

          <Grid container spacing={2}>
            {/* Left Panel */}
            <Grid  size={{ xs: 12, sm: 12, md: 12, lg: 9 }}>
              <Box sx={{ p: 3, bgcolor: "white" }}>
                <Form>
                  <Grid container spacing={2}>
                    <Grid  size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                      <TextField
                        fullWidth
                        name="hotel_id"
                        label="Hotel ID"
                        value={values.hotel_id}
                        onChange={handleChange}
                        error={touched.hotel_id && Boolean(errors.hotel_id)}
                        helperText={touched.hotel_id && errors.hotel_id}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                      <TextField
                        fullWidth
                        name="room_type"
                        label="Room Type"
                        value={values.room_type}
                        onChange={handleChange}
                        error={touched.room_type && Boolean(errors.room_type)}
                        helperText={touched.room_type && errors.room_type}
                      />
                    </Grid>
                    <Grid item size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                      <TextField
                        fullWidth
                        name="room_title"
                        label="Room Title"
                        value={values.room_title}
                        onChange={handleChange}
                        error={touched.room_title && Boolean(errors.room_title)}
                        helperText={touched.room_title && errors.room_title}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                      <TextField
                        fullWidth
                        multiline
                        minRows={2}
                        name="room_description"
                        label="Room Description"
                        value={values.room_description}
                        onChange={handleChange}
                      />
                    </Grid>

                    {/* Pricing */}
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                      <TextField
                        fullWidth
                        type="number"
                        name="base_price"
                        label="Base Price"
                        value={values.base_price}
                        onChange={handleChange}
                        error={touched.base_price && Boolean(errors.base_price)}
                        helperText={touched.base_price && errors.base_price}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                      <TextField
                        fullWidth
                        type="number"
                        name="tax_percentage"
                        label="Tax %"
                        value={values.tax_percentage}
                        onChange={handleChange}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                      <TextField
                        fullWidth
                        name="currency"
                        label="Currency"
                        value={values.currency}
                        onChange={handleChange}
                      />
                    </Grid>

                    {/* Guests */}
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                      <TextField
                        fullWidth
                        type="number"
                        name="max_adults"
                        label="Max Adults"
                        value={values.max_adults}
                        onChange={handleChange}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                      <TextField
                        fullWidth
                        type="number"
                        name="max_children"
                        label="Max Children"
                        value={values.max_children}
                        onChange={handleChange}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4 }}>
                      <TextField
                        fullWidth
                        type="number"
                        name="max_guests"
                        label="Max Guests"
                        value={values.max_guests}
                        onChange={handleChange}
                        error={touched.max_guests && Boolean(errors.max_guests)}
                        helperText={touched.max_guests && errors.max_guests}
                      />
                    </Grid>

                    {/* Room Counts */}
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 6 }}>
                      <TextField
                        fullWidth
                        type="number"
                        name="number_of_rooms"
                        label="Number of Rooms"
                        value={values.number_of_rooms}
                        onChange={handleChange}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 6 }}>
                      <TextField
                        fullWidth
                        type="number"
                        name="available_rooms"
                        label="Available Rooms"
                        value={values.available_rooms}
                        onChange={handleChange}
                      />
                    </Grid>

                    {/* You can handle file uploads the same way, using custom logic and Formik's `setFieldValue` */}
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
                                                  src={values.main_image.preview}
                                                  alt="main-preview"
                                                  style={{
                                                    width: "100%",
                                                    height: "100%",
                                                    objectFit: "cover",
                                                  }}
                                                />
                                                <IconButton
                                                  size="small"
                                                  onClick={() => setFieldValue("main_image", null)}
                                                  sx={{
                                                    position: "absolute",
                                                    top: 2,
                                                    right: 2,
                                                    backgroundColor: "rgba(255, 255, 255, 0.7)",
                                                  }}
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
                                                    sx={{
                                                      position: "absolute",
                                                      top: 2,
                                                      right: 2,
                                                      backgroundColor: "rgba(255, 255, 255, 0.7)",
                                                    }}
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
                </Form>
              </Box>
            </Grid>

            {/* Right Panel */}
            <Grid  size={{ xs: 12, sm: 12, md: 12, lg: 3 }}>
              <Box
                sx={{
                  position: { md: "sticky" },
                  top: { md: 80 },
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
        </>
        )
      }}
    </Formik>
    </>
  );
}
