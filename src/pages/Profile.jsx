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
import ProfilCard from "../components/ui/ProfileCard";

const profile = () => {
  // const user = {
  //   name: "John Doe",
  //   email: "johndoe@example.com",
  //   phone: "+1 (555) 123-4567",
  //   address: "123 Main Street, New York, USA",
  //   bio: "Full Stack Developer with 5+ years of experience in building scalable web applications. Passionate about React and Node.js.",
  //   profilePic: "https://i.pravatar.cc/300?img=12",
  // };


  const user = {
  fullName: 'Aman Kumar',
  avatar: 'https://i.pravatar.cc/300',
  email: 'aman@example.com',
  phoneNumber: '9876543210',
  countryCode: '91',
  isPhoneVerified: true,
  isEmailVerified: false,
  status: 'active',
  gstNumber: '22AAAAA0000A1Z5',
  gstCompany: 'Aman Enterprises Pvt Ltd',
  gstAddress: '12 MG Road, Mumbai, Maharashtra',
  gstEmail: 'gst@amanenterprises.com',
  gstMobile: '919876543210'
};


  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, bgcolor: "#f5f5f5", minHeight: "100vh" ,border:2,display:"flex",justifyContent:"center",alignItems:"center"}}>
      <ProfilCard user={user} onEdit={(u)=>console.log('edit',u)} onCopyGST={(gst)=>console.log('copied',gst)} />
    </Box>
  );
};
export default profile;
