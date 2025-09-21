import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Badge,
  InputAdornment,
  TextField,
} from "@mui/material";
import {
  Search,
  Notifications,
  Brightness4,
  Brightness7,
  DashboardOutlined,
  StarBorderOutlined,
  GridViewOutlined,
  CropSquareOutlined,
  Settings,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";

const Header = ({
  darkMode,
  onToggleDarkMode,
  currentPage,
  onToggleNotifications,
}) => {
  const theme = useTheme();

  return (
    <AppBar
      position="static"
      sx={{
        zIndex: theme.zIndex.drawer + 1,
        backgroundColor: theme.palette.mode === "dark" ? "#1c222c" : "#ffffff",
        color: theme.palette.mode === "dark" ? "white" : "black",
        boxShadow: "none",
        height: 68,
        sx: { padding: "20px 24px !important", minHeight: "68px !important" },
        borderBottom: `1px solid ${
          theme.palette.mode === "dark" ? "#2d333d" : "#e0e0e0"
        }`,
      }}>
      <Toolbar sx={{ justifyContent: "space-between", padding: "20px 24px" }}>
        {/* Left Side: Logo/Icons and Page Path */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            sx={{
              color: theme.palette.mode === "dark" ? "#6b7280" : "#4b5563",
            }}>
            <DashboardOutlined />
          </IconButton>
          <IconButton
            sx={{
              color: theme.palette.mode === "dark" ? "#6b7280" : "#4b5563",
            }}>
            <StarBorderOutlined />
          </IconButton>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography
              variant="body1"
              sx={{
                color: theme.palette.text.secondaryLight,
              }}>
              Dashboards
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: theme.palette.mode === "dark" ? "#6b7280" : "#4b5563",
              }}>
              /
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: theme.palette.mode === "dark" ? "#e5e7eb" : "#1f2937",
              }}>
              Default
            </Typography>
          </Box>
        </Box>

        {/* Right Side: Search and Icons */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <TextField
            placeholder="Search"
            size="small"
            sx={{
              width: 250,
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                backgroundColor:
                  theme.palette.mode === "dark" ? "#2d333d" : "#f3f4f6",
                "& fieldset": {
                  borderColor: "transparent",
                },
                "&:hover fieldset": {
                  borderColor: "transparent",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#4f46e5",
                },
              },
              "& .MuiInputBase-input": {
                color: theme.palette.mode === "dark" ? "white" : "#1f2937",
                padding: "8px 12px",
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search
                    sx={{
                      color:
                        theme.palette.mode === "dark" ? "#6b7280" : "#4b5563",
                    }}
                  />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <GridViewOutlined
                    sx={{
                      color:
                        theme.palette.mode === "dark" ? "#6b7280" : "#4b5563",
                    }}
                  />
                </InputAdornment>
              ),
            }}
          />

          {/* Icon Buttons */}
          <IconButton
            onClick={onToggleDarkMode}
            sx={{
              color: theme.palette.mode === "dark" ? "#6b7280" : "#4b5563",
            }}>
            {darkMode ? <Brightness7 /> : <Brightness4 />}
          </IconButton>

          <IconButton
            sx={{
              color: theme.palette.mode === "dark" ? "#6b7280" : "#4b5563",
            }}>
            <Settings />
          </IconButton>
          <IconButton
            onClick={onToggleNotifications}
            sx={{
              color: theme.palette.mode === "dark" ? "#6b7280" : "#4b5563",
            }}>
            <Badge>
              <Notifications />
            </Badge>
          </IconButton>
          <IconButton
            sx={{
              color: theme.palette.mode === "dark" ? "#6b7280" : "#4b5563",
            }}>
            <CropSquareOutlined />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
