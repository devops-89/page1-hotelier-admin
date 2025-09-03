import React from "react";
import Grid from "@mui/material/Grid2";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Divider,
  Button,
} from "@mui/material";

const profile = () => {
  const user = {
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main Street, New York, USA",
    bio: "Full Stack Developer with 5+ years of experience in building scalable web applications. Passionate about React and Node.js.",
    profilePic: "https://i.pravatar.cc/300?img=12",
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, bgcolor: "#f5f5f5", minHeight: "100vh" }}>
      <Grid container spacing={3} justifyContent="center">
        {/* Left Side - Profile Card */}
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3, textAlign: "center", borderRadius: 3 }}>
            <Avatar
              src={user.profilePic}
              alt={user.name}
              sx={{
                width: 120,
                height: 120,
                mx: "auto",
                mb: 2,
                boxShadow: 3,
              }}
            />
            <Typography variant="h6">{user.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {user.email}
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Button variant="contained" fullWidth sx={{ borderRadius: 2 }}>
              Edit Profile
            </Button>
          </Card>
        </Grid>

        {/* Right Side - Details */}
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 3, borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Profile Information
              </Typography>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Full Name
                </Typography>
                <Typography>{user.name}</Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Email
                </Typography>
                <Typography>{user.email}</Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Phone
                </Typography>
                <Typography>{user.phone}</Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Address
                </Typography>
                <Typography>{user.address}</Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Bio
                </Typography>
                <Typography>{user.bio}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
export default profile;
