import React from "react";
import PropTypes from "prop-types";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  
  IconButton,
  Stack,
  Tooltip,
  Typography,
  Button,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import EditIcon from "@mui/icons-material/Edit";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import VerifiedIcon from "@mui/icons-material/CheckCircleOutline";
import InactiveIcon from "@mui/icons-material/Block";



export default function ProfilCard({ user, onEdit, onCopyGST }) {
  const {
    fullName,
    avatar,
    email,
    phoneNumber,
    countryCode,
    isPhoneVerified,
    isEmailVerified,
    status,
    gstNumber,
    gstCompany,
    gstAddress,
    gstEmail,
    gstMobile,
  } = user;

  const statusChip =
    status === "active" ? (
      <Chip label="Active" color="success" size="small" />
    ) : (
      <Chip
        label="Inactive"
        color="default"
        size="small"
        icon={<InactiveIcon fontSize="small" />}
      />
    );

  const verification = (label, ok) => (
    <Stack direction="row" spacing={1} alignItems="center">
      <Typography variant="body2">{label}</Typography>
      {ok ? (
        <Tooltip title="Verified">
          <VerifiedIcon fontSize="small" color="success" />
        </Tooltip>
      ) : (
        <Tooltip title="Not verified">
          <InactiveIcon fontSize="small" color="disabled" />
        </Tooltip>
      )}
    </Stack>
  );

  const handleCopy = () => {
    if (onCopyGST) return onCopyGST(gstNumber);
    // fallback copy
    try {
      navigator.clipboard.writeText(gstNumber || "");
    } catch (e) {
      // ignore
    }
  };

  return (
    <Card sx={{ maxWidth: 920, width: "100%", borderRadius: 2, boxShadow: 3 }}>
      <CardContent>
        <Grid container spacing={2} alignItems="flex-start">
          {/* Left: Avatar + name + status */}
          <Grid item xs={12} sm={4} md={3}>
            <Stack direction="column" spacing={1} alignItems="center">
              <Avatar
                src={avatar}
                alt={fullName}
                sx={{ width: 92, height: 92, fontSize: 28 }}
              >
                {(!avatar && fullName) ? fullName.split(" ").map(n => n[0]).slice(0,2).join("") : null}
              </Avatar>

              <Box textAlign="center" mt={1}>
                <Typography variant="h6">{fullName}</Typography>
                <Typography variant="body2" color="text.secondary">{email}</Typography>
              </Box>

              <Box mt={1}>{statusChip}</Box>

              <Stack direction="row" spacing={1} mt={1}>
                <Tooltip title="Edit profile">
                  <IconButton size="small" onClick={() => onEdit && onEdit(user)}>
                    <EditIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Copy GST number">
                  <IconButton size="small" onClick={handleCopy}>
                    <ContentCopyIcon />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Stack>
          </Grid>

          {/* Right: Details */}
          <Grid item xs={12} sm={8} md={9}>
            <Stack spacing={2}>
              {/* Contact row */}
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={6}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <PhoneIcon fontSize="small" />
                    <Typography variant="body2">
                      {countryCode ? `+${countryCode} ` : ""}{phoneNumber || "-"}
                    </Typography>
                    {isPhoneVerified ? (
                      <Chip label="Phone verified" size="small" sx={{ ml: 1 }} color="success" />
                    ) : (
                      <Chip label="Phone not verified" size="small" sx={{ ml: 1 }} />
                    )}
                  </Stack>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <EmailIcon fontSize="small" />
                    <Typography variant="body2">{email || "-"}</Typography>
                    {isEmailVerified ? (
                      <Chip label="Email verified" size="small" sx={{ ml: 1 }} color="success" />
                    ) : (
                      <Chip label="Email not verified" size="small" sx={{ ml: 1 }} />
                    )}
                  </Stack>
                </Grid>
              </Grid>

              <Divider />

              {/* GST block */}
              <Box>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="flex-start">
                  <Box flex={1}>
                    <Typography variant="subtitle2" color="text.secondary">GST Number</Typography>
                    <Stack direction="row" spacing={1} alignItems="center" mt={0.5}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>{gstNumber || "-"}</Typography>
                      <Button size="small" variant="outlined" startIcon={<ContentCopyIcon />} onClick={handleCopy}>Copy</Button>
                    </Stack>

                    <Typography variant="subtitle2" color="text.secondary" mt={1}>Company</Typography>
                    <Typography variant="body2" mt={0.5}>{gstCompany || "-"}</Typography>
                  </Box>

                  <Box flex={1}>
                    <Typography variant="subtitle2" color="text.secondary">GST Registered Address</Typography>
                    <Typography variant="body2" mt={0.5}>{gstAddress || "-"}</Typography>
                  </Box>

                  <Box flex={1}>
                    <Typography variant="subtitle2" color="text.secondary">GST Contact</Typography>
                    <Typography variant="body2" mt={0.5}>{gstEmail || "-"}</Typography>
                    <Typography variant="body2">{gstMobile ? `+${gstMobile}` : "-"}</Typography>
                  </Box>
                </Stack>
              </Box>

              <Divider />

              {/* Footer actions / meta */}
              <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems="center" spacing={2}>
                <Box>
                  <Typography variant="caption" color="text.secondary">Profile created on: <strong>—</strong></Typography>
                </Box>

                <Stack direction="row" spacing={1}>
                  <Button variant="contained" size="small" onClick={() => console.log("Send invite")}>Send Invite</Button>
                  <Button variant="outlined" size="small" onClick={() => console.log("Deactivate")}>{status === "active" ? "Deactivate" : "Activate"}</Button>
                </Stack>
              </Stack>
            </Stack>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}