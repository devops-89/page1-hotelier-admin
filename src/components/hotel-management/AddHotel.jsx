import Grid from "@mui/material/Grid2";
import { useDropzone } from "react-dropzone";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  MenuItem,
  Rating,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Form, Formik, ErrorMessage } from "formik";
import { Link } from "react-router-dom";
import { AddHotelValidationSchema } from "../../utils/validationSchema";
import { HotlierController } from "../../api/hotlierController";

const AddHotel = () => {
  const initialValues = {
    name: "",
    description: "",
    type: "luxury",
    star_rating: 0,
    address_line: "",
    city: "",
    state: "",
    country: "",
    postal_code: "",
    latitude: 0.0,
    longitude: 0.0,
    contact_name: "",
    contact_email: "",
    contact_phone: "",
    alternate_phone: "",
    check_in_time: "00:00:00",
    check_out_time: "00:00:00",
    cancellation_policy: "",
    child_policy: "",
    pet_policy: "",
    main_image: "",
    gallery_images: [],
    base_price: 0.0,
    tax_percentage: 0.0,
    currency: "INR",
    amenities: {
      wifi: false,
      parking: false,
      ac: false,
      restaurant: false,
      pool: false,
      gym: false,
      spa: false,
      bar: false,
      laundry: false,
    },
  };

  return (
    <>
      <Grid
        sx={{
          marginLeft:"18px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}
      >
        <Grid size={{ xs: 12, sm: 12, md: 10 }}>
          <Box >
            <Typography
              variant="h4"
              sx={{
                
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "5px",
                textAlign: { xs: "center", sm: "center", md: "start" },
                "@media (min-width: 831px) and (max-width: 900px)": {
                  textAlign: "start",
                },
              }}
            >
              Add Hotel Details   
            </Typography>
            <Typography
              variant="body1"
              sx={{
                
                fontSize: "15px",
                fontWeight: "400",
                marginBottom: "15px",
                textAlign: { xs: "center", sm: "center", md: "start" },
                "@media (min-width: 831px) and (max-width: 900px)": {
                  textAlign: "start",
                },
              }}
            >
              Provide the essential information to showcase your hotel and
              attract potential guests.
            </Typography>
          </Box>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 2 }}
          sx={{ textAlign: { xs: "center", sm: "center", md: "right" } }}
        >
          <Link to="/dashboard/hotel/allhotels">
            <Button
              variant="contained"
              sx={{
                backgroundColor: "var(--orange-color)",
                marginBottom: "15px",
                "&:hover": { backgroundColor: "var(--blue-color)" },
              }}
            >
              View All Hotels
            </Button>
          </Link>
        </Grid>
      </Grid>

      <Formik
        initialValues={initialValues}
        validationSchema={AddHotelValidationSchema}
        onSubmit={(values,{resetForm}) => {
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

          HotlierController.addHotel(formData)
            .then((response) => {
              console.log(response);
              alert("successffully added hotel");
            })
            .catch((error) => {
              console.log(error);
              alert("failed to add hotel");
            })
            .finally(()=>{
              resetForm();
            })
        }}
      >
        {({ values, handleChange, handleBlur, setFieldValue }) => {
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
            <Form>
              <Grid container spacing={2}>
                <Grid
                  size={{ xs: 12, sm: 12, md: 12, lg: 9 }}
                  sx={{ display: "flex", flexDirection: "column", gap: "20px" }}
                >
                  <Grid
                    sx={{
                      marginLeft:"12px",
                      backgroundColor: "var(--white-color)",
                      padding: "20px",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <Grid size={{ sx: 12, sm: 6 }} sx={{ width: "100%" }}>
                      <FormLabel htmlFor="hotel-name" sx={{ fontWeight: 500 }}>
                        Hotel Name
                      </FormLabel>
                      <TextField
                        id="hotel-name"
                        size="small"
                        variant="outlined"
                        placeholder="Hotel Name"
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="name"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>

                    <Grid size={{ sx: 12, sm: 6 }} sx={{ width: "100%" }}>
                      <FormControl
                        fullWidth
                        sx={{
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      >
                        <FormLabel
                          id="hotel-type-label"
                          sx={{
                            "&.Mui-focused": {
                              color: "var(--black-color)",
                            },
                          }}
                        >
                          Hotel Type
                        </FormLabel>
                        <Select
                          size="small"
                          labelId="hotel-type-label"
                          id="hotel-type"
                          placeholder="Hotel Type"
                          variant="outlined"
                          value={values.type}
                          name="type"
                          onChange={handleChange}
                          onBlur={handleBlur}
                          sx={{
                            marginTop: 1,
                            color: "var(--black-color)",
                            "& .MuiOutlinedInput-root": {
                              "&.Mui-focused fieldset": {
                                borderColor: "var(--orange-color)",
                              },
                            },
                          }}
                        >
                          <MenuItem value="luxury">Luxury</MenuItem>
                          <MenuItem value="budget">Budget</MenuItem>
                          <MenuItem value="boutique">Boutique</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid item xs={12} sx={{ width: "100%" }}>
                      <FormLabel sx={{ fontWeight: 500 }}>
                        Hotel Description
                      </FormLabel>
                      <TextField
                        size="small"
                        id="hotel-description"
                        variant="outlined"
                        placeholder="Enter a description of the hotel"
                        value={values.description}
                        name="description"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        multiline
                        rows={4}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="description"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>
                  </Grid>

                  <Grid
                    sx={{
                      marginLeft:"12px",
                      backgroundColor: "var(--white-color)",
                      padding: "20px",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <Grid size={{ sx: 12, sm: 4 }} sx={{ width: "100%" }}>
                      <FormLabel
                        htmlFor="contact_name"
                        sx={{ fontWeight: 500 }}
                      >
                        Hotler Name
                      </FormLabel>
                      <TextField
                        size="small"
                        id="contact_name"
                        variant="outlined"
                        placeholder="Hotler Name"
                        value={values.contact_name}
                        name="contact_name"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="contact_name"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>
                    <Grid size={{ sx: 12, sm: 4 }} sx={{ width: "100%" }}>
                      <FormLabel
                        htmlFor="contact_email"
                        sx={{ fontWeight: 500 }}
                      >
                        Hotler Email
                      </FormLabel>
                      <TextField
                        type="email"
                        size="small"
                        id="contact_email"
                        variant="outlined"
                        placeholder="Hotler Email"
                        value={values.contact_email}
                        name="contact_email"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="contact_email"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>
                    <Grid size={{ sx: 12, sm: 4 }} sx={{ width: "100%" }}>
                      <FormLabel
                        htmlFor="contact_phone"
                        sx={{ fontWeight: 500 }}
                      >
                        Hotler Phone
                      </FormLabel>
                      <TextField
                        size="small"
                        id="contact_phone"
                        variant="outlined"
                        placeholder="Mobile Number"
                        value={values.contact_phone}
                        name="contact_phone"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="contact_phone"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>
                    <Grid size={{ sx: 12, sm: 4 }} sx={{ width: "100%" }}>
                      <FormLabel
                        htmlFor="alternate_phone"
                        sx={{ fontWeight: 500 }}
                      >
                        Alternate Phone
                      </FormLabel>
                      <TextField
                        size="small"
                        id="alternate_phone"
                        variant="outlined"
                        placeholder="Alternate Phone"
                        value={values.alternate_phone}
                        name="alternate_phone"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="alternate_phone"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>
                  </Grid>

                  <Grid
                    sx={{
                      marginLeft:"12px",
                      backgroundColor: "var(--white-color)",
                      padding: "20px",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <Grid size={{ sx: 12, sm: 6 }} sx={{ width: "100%" }}>
                      <FormLabel htmlFor="address" sx={{ fontWeight: 500 }}>
                        Address
                      </FormLabel>
                      <TextField
                        size="small"
                        id="address"
                        variant="outlined"
                        placeholder="Hotel Address"
                        value={values.address_line}
                        name="address_line"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="address_line"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>

                    <Grid size={{ sx: 12, sm: 3 }} sx={{ width: "100%" }}>
                      <FormLabel htmlFor="city" sx={{ fontWeight: 500 }}>
                        City
                      </FormLabel>
                      <TextField
                        size="small"
                        id="city"
                        variant="outlined"
                        placeholder="City"
                        value={values.city}
                        name="city"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="city"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>
                    <Grid size={{ sx: 12, sm: 3 }} sx={{ width: "100%" }}>
                      <FormLabel htmlFor="state" sx={{ fontWeight: 500 }}>
                        State
                      </FormLabel>
                      <TextField
                        size="small"
                        id="state"
                        variant="outlined"
                        placeholder="State"
                        value={values.state}
                        name="state"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="state"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>

                    <Grid size={{ sx: 12, sm: 3 }} sx={{ width: "100%" }}>
                      <FormLabel htmlFor="country" sx={{ fontWeight: 500 }}>
                        Country
                      </FormLabel>
                      <TextField
                        size="small"
                        id="country"
                        variant="outlined"
                        placeholder="Country"
                        value={values.country}
                        name="country"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="country"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>

                    <Grid size={{ sx: 12, sm: 3 }} sx={{ width: "100%" }}>
                      <FormLabel htmlFor="pincode" sx={{ fontWeight: 500 }}>
                        Pincode
                      </FormLabel>
                      <TextField
                        size="small"
                        id="pincode"
                        variant="outlined"
                        placeholder="Pincode"
                        name="postal_code"
                        value={values["postal_code"]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="postal_code"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>
                    <Grid size={{ sx: 12, sm: 3 }} sx={{ width: "100%" }}>
                      <FormLabel htmlFor="latitude" sx={{ fontWeight: 500 }}>
                        Latitude
                      </FormLabel>
                      <TextField
                        type="number"
                        size="small"
                        id="latitude"
                        variant="outlined"
                        placeholder="Latitude"
                        name="latitude"
                        value={values.latitude}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="latitude"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>
                    <Grid size={{ sx: 12, sm: 3 }} sx={{ width: "100%" }}>
                      <FormLabel htmlFor="longitude" sx={{ fontWeight: 500 }}>
                        Longitude
                      </FormLabel>
                      <TextField
                        type="number"
                        size="small"
                        id="longitude"
                        variant="outlined"
                        placeholder="Longitude"
                        name="longitude"
                        value={values.longitude}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="longitude"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>

                    {/* <Grid size={{ sx: 12 }} sx={{ width: "100%" }}>
                                    <FormLabel htmlFor='hotel-attraction' sx={{ fontWeight: 500 }}>
                                        Hotel Attraction
                                    </FormLabel>
                                    <TextField
                                        id="hotel-attraction"
                                        variant="outlined"
                                        placeholder="Enter a description for hotel attraction"
                                        multiline
                                        rows={4}
                                        fullWidth
                                        required
                                        sx={{
                                            marginTop: 1,
                                            color: 'var(--black-color)',
                                            '& .MuiOutlinedInput-root': {
                                                '&.Mui-focused fieldset': {
                                                    borderColor: 'var(--orange-color)',
                                                },
                                            },
                                        }}
                                    />
                                </Grid> */}
                  </Grid>

                  <Grid
                    sx={{
                       marginLeft:"12px",
                      backgroundColor: "var(--white-color)",
                      padding: "20px",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "10px",

                      width: "98.5%",
                    }}
                  >
                    <Grid size={{ sx: 12 }} sx={{ width: "100%" }}>
                      <FormControl>
                        <FormLabel
                          sx={{
                            fontWeight: 500,
                            "&.Mui-focused": {
                              color: "var(--black-color)",
                            },
                          }}
                        >
                          Select Amenities
                        </FormLabel>
                        <Grid
                          container
                          sx={{ display: "flex", flexWrap: "wrap" }}
                        >
                          <Grid
                            size={{ xs: 12, sm: 4, md: 3 }}
                            sx={{ width: "100%" }}
                          >
                            <FormControlLabel
                              control={
                                <Checkbox
                                  size="small"
                                  sx={{
                                    "&.Mui-checked .MuiSvgIcon-root": {
                                      color: "var(--orange-color)",
                                    },
                                  }}
                                  value={values.amenities.wifi}
                                  name="amenities.wifi"
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                              }
                              label="wifi"
                            />
                          </Grid>
                          <Grid
                            size={{ xs: 12, sm: 4, md: 3 }}
                            sx={{ width: "100%" }}
                          >
                            <FormControlLabel
                              control={
                                <Checkbox
                                  size="small"
                                  sx={{
                                    "&.Mui-checked .MuiSvgIcon-root": {
                                      color: "var(--orange-color)",
                                    },
                                  }}
                                  name="amenities.parking"
                                  value={values.amenities.parking}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                              }
                              label="Parking"
                            />
                          </Grid>
                          <Grid
                            size={{ xs: 12, sm: 4, md: 3 }}
                            sx={{ width: "100%" }}
                          >
                            <FormControlLabel
                              control={
                                <Checkbox
                                  size="small"
                                  sx={{
                                    "&.Mui-checked .MuiSvgIcon-root": {
                                      color: "var(--orange-color)",
                                    },
                                  }}
                                  value={values.amenities.spa}
                                  name="amenities.spa"
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                              }
                              label="SPA"
                            />
                          </Grid>
                          <Grid
                            size={{ xs: 12, sm: 4, md: 3 }}
                            sx={{ width: "100%" }}
                          >
                            <FormControlLabel
                              control={
                                <Checkbox
                                  size="small"
                                  sx={{
                                    "&.Mui-checked .MuiSvgIcon-root": {
                                      color: "var(--orange-color)",
                                    },
                                  }}
                                  value={values.amenities.bar}
                                  name="amenities.bar"
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                              }
                              label="BAR"
                            />
                          </Grid>
                          <Grid
                            size={{ xs: 12, sm: 4, md: 3 }}
                            sx={{ width: "100%" }}
                          >
                            <FormControlLabel
                              control={
                                <Checkbox
                                  size="small"
                                  sx={{
                                    "&.Mui-checked .MuiSvgIcon-root": {
                                      color: "var(--orange-color)",
                                    },
                                  }}
                                  name="amenities.ac"
                                  value={values.amenities.ac}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                              }
                              label="AC"
                            />
                          </Grid>
                          <Grid
                            size={{ xs: 12, sm: 4, md: 3 }}
                            sx={{ width: "100%" }}
                          >
                            <FormControlLabel
                              control={
                                <Checkbox
                                  size="small"
                                  sx={{
                                    "&.Mui-checked .MuiSvgIcon-root": {
                                      color: "var(--orange-color)",
                                    },
                                  }}
                                  value={values.amenities.restaurant}
                                  name="amenities.restaurant"
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                              }
                              label="Restaurant"
                            />
                          </Grid>
                          <Grid
                            size={{ xs: 12, sm: 4, md: 3 }}
                            sx={{ width: "100%" }}
                          >
                            <FormControlLabel
                              control={
                                <Checkbox
                                  size="small"
                                  sx={{
                                    "&.Mui-checked .MuiSvgIcon-root": {
                                      color: "var(--orange-color)",
                                    },
                                  }}
                                  value={values.amenities.pool}
                                  name="amenities.pool"
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                              }
                              label="Pool"
                            />
                          </Grid>
                          <Grid
                            size={{ xs: 12, sm: 4, md: 3 }}
                            sx={{ width: "100%" }}
                          >
                            <FormControlLabel
                              control={
                                <Checkbox
                                  size="small"
                                  sx={{
                                    "&.Mui-checked .MuiSvgIcon-root": {
                                      color: "var(--orange-color)",
                                    },
                                  }}
                                  value={values.amenities.gym}
                                  name="amenities.gym"
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                />
                              }
                              label="GYM"
                            />
                          </Grid>
                        </Grid>
                      </FormControl>
                    </Grid>
                  </Grid>

                  <Grid
                    sx={{
                       marginLeft:"12px",
                      backgroundColor: "var(--white-color)",
                      padding: "20px",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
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

                    <Grid size={{ sx: 12 }} sx={{ width: "100%" }}>
                      <FormLabel
                        htmlFor="child-policy"
                        sx={{ fontWeight: 500 }}
                      >
                        Child Policy
                      </FormLabel>
                      <TextField
                        id="child-policy"
                        variant="outlined"
                        placeholder="Enter Child Policy Details"
                        multiline
                        name="child_policy"
                        value={values["child_policy"]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        rows={4}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="child_policy"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>

                    <Grid size={{ sx: 12 }} sx={{ width: "100%" }}>
                      <FormLabel htmlFor="pet-policy" sx={{ fontWeight: 500 }}>
                        Pet Policy
                      </FormLabel>
                      <TextField
                        id="pet-policy"
                        variant="outlined"
                        placeholder="Enter Pet Policy Details"
                        multiline
                        rows={4}
                        fullWidth
                        name="pet_policy"
                        value={values["pet_policy"]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="pet_policy"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>

                    <Grid size={{ sx: 12 }} sx={{ width: "100%" }}>
                      <FormLabel
                        htmlFor="cancellation-policy"
                        sx={{ fontWeight: 500 }}
                      >
                        Cancellation Policy
                      </FormLabel>
                      <TextField
                        id="cancellation-policy"
                        variant="outlined"
                        placeholder="Enter Cancellation Policy Details"
                        multiline
                        rows={4}
                        fullWidth
                        name="cancellation_policy"
                        value={values["cancellation_policy"]}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="cancellation_policy"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>
                  </Grid>
                </Grid>

                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 3 }}>
                  <Box 
                    sx={{
                      position: "sticky",
                      top:"95px",
                      backgroundColor: "var(--white-color)",
                      padding: "15px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "20px",
                    }}
                  >
                    <Grid sx={{ display: "flex", flexDirection: "column" }}>
                      <FormLabel htmlFor="rating" sx={{ fontWeight: 500 }}>
                        Rating
                      </FormLabel>
                      <Rating
                        size="small"
                        id="rating"
                        name="star_rating"
                        value={Number(values["star_rating"])}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        sx={{ marginTop: 1 }}
                      />
                      <ErrorMessage
                        name="star_rating"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>

                    <Grid sx={{ display: "flex", flexDirection: "column" }}>
                      <FormLabel htmlFor="state" sx={{ fontWeight: 500 }}>
                        Base Price
                      </FormLabel>
                      <TextField
                        size="small"
                        type="number"
                        id="state"
                        variant="outlined"
                        placeholder="Enter Base Price"
                        value={values.base_price}
                        name="base_price"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="base_price"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>
                    <Grid sx={{ display: "flex", flexDirection: "column" }}>
                      <FormLabel htmlFor="state" sx={{ fontWeight: 500 }}>
                        Tax (In Percent)
                      </FormLabel>
                      <TextField
                        size="small"
                        type="number"
                        id="state"
                        variant="outlined"
                        placeholder="Enter Base Price"
                        value={values.tax_percentage}
                        name="tax_percentage"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        fullWidth
                        sx={{
                          marginTop: 1,
                          color: "var(--black-color)",
                          "& .MuiOutlinedInput-root": {
                            "&.Mui-focused fieldset": {
                              borderColor: "var(--orange-color)",
                            },
                          },
                        }}
                      />
                      <ErrorMessage
                        name="tax_percentage"
                        component="div"
                        style={{ color: "red", paddingBlock: "2px" }}
                      />
                    </Grid>

                    <Grid sx={{ display: "flex", flexDirection: "column" }}>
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
                        Submit
                      </Button>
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
};

export default AddHotel;
