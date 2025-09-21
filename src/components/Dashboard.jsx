import React, { useState } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import StatsCard from "./StatsCard";
import ProjectionsChart from "./ProjectionsChart";
import RevenueChart from "./RevenueChart";
import TopProducts from "./TopProducts";
import RevenueLocation from "./RevenueLocation";
import TotalSales from "./TotalSales";
import NotificationsPanel from "./NotificationsPanel";

const Dashboard = () => {
  const theme = useTheme(); // get current theme (light or dark)

  const [isNotificationsOpen, setNotificationsOpen] = useState(false);

  // Function to toggle the panel's open state
  const handleToggleNotifications = () => {
    setNotificationsOpen(!isNotificationsOpen);
  };

  return (
    <Box
      sx={{
        p: 3,
        bgcolor: theme.palette.background.default,
        minHeight: "100vh",
        mt: -6,
      }}>
      <Typography variant="h6" mb={3} color={theme.palette.text.primary}>
        eCommerce
      </Typography>

      {/* ====== Top Section: Stats & Projections ====== */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "1fr 2fr",
          },
          gap: 3,
          mb: 3,
        }}>
        {/* Left Side: Stats Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(2, 1fr)",
            },
            gap: 3,
          }}>
          <StatsCard title="Customers" value={3781} change="+11.01%" positive />
          <StatsCard title="Orders" value={1219} change="-0.03%" />
          <StatsCard title="Revenue" value="$695" change="+15.03%" positive />
          <StatsCard title="Growth" value="30.1%" change="+6.08%" positive />
        </Box>

        {/* Right Side: Projections Chart with yellow border */}
        <ProjectionsChart
          sx={{
            border: `2px solid ${theme.palette.warning.main}`,
            borderRadius: "8px",
          }}
        />
      </Box>

      {/* ====== Middle Section: Revenue & Revenue by Location ====== */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "2fr 1fr",
          },
          gap: 2,
          mb: 3,
        }}>
        <RevenueChart />
        <RevenueLocation />
      </Box>

      {/* ====== Bottom Section: Top Products & Total Sales ====== */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "2fr 1fr",
          },
          gap: 2,
        }}>
        <TopProducts
          sx={{
            border: `2px solid ${theme.palette.secondary.main}`,
            borderRadius: "8px",
          }}
        />
        <TotalSales />
      </Box>

      
    </Box>
  );
};

export default Dashboard;
