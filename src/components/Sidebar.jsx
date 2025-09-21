import React, { useState } from "react";
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Avatar,
  Collapse,
} from "@mui/material";
import {
  Dashboard,
  ShoppingCart,
  Assignment,
  School,
  Person,
  Description,
  Group,
  AccountCircle,
  Business,
  Public,
  ExpandMore,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";

const Sidebar = ({ selectedItem, onItemSelect }) => {
  const theme = useTheme();

  // 👇 track which accordion is open
  const [openAccordion, setOpenAccordion] = useState(null);

  const handleAccordionToggle = (id) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  const menuItems = [
    {
      id: "dashboard",
      text: "Overview",
      icon: (
        <Box
          component="span"
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            bgcolor: "grey.400",
            mr: 1,
          }}
        />
      ),
      section: "Favourites Recently",
    },
    {
      id: "projects",
      text: "Projects",
      icon: (
        <Box
          component="span"
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            bgcolor: "grey.400",
            mr: 1,
          }}
        />
      ),
      section: "Favourites Recently",
    },
    {
      id: "default",
      text: "Default",
      icon: <Dashboard />,
      section: "Dashboards",
      active: true,
    },
    {
      id: "ecommerce",
      text: "eCommerce",
      icon: <ShoppingCart />,
      section: "Dashboards",
      accordion: true,
      children: ["Orders", "Products", "Customers"],
    },
    {
      id: "projects-dash",
      text: "Projects",
      icon: <Assignment />,
      section: "Dashboards",
      accordion: true,
      children: ["Project A", "Project B"],
    },
    {
      id: "courses",
      text: "Online Courses",
      icon: <School />,
      section: "Dashboards",
      accordion: true,
      children: ["Course A", "Course B"],
    },
    {
      id: "user-profile",
      text: "User Profile",
      icon: <Person />,
      section: "Pages",
      accordion: true,
      children: ["Overview", "Projects", "Compaign", "Documents", "Followers"],
    },
    {
      id: "account",
      text: "Account",
      icon: <AccountCircle />,
      section: "Pages",
      accordion: true,
      children: ["Billing", "Security"],
    },
    {
      id: "corporate",
      text: "Corporate",
      icon: <Business />,
      section: "Pages",
      accordion: true,
      children: ["Team", "Careers"],
    },
    {
      id: "blog",
      text: "Blog",
      icon: <Description />,
      section: "Pages",
      accordion: true,
      children: ["Posts", "Categories"],
    },
    {
      id: "social",
      text: "Social",
      icon: <Public />,
      section: "Pages",
      accordion: true,
      children: ["Feed", "Messages"],
    },
  ];

  const sections = ["Favourites Recently", "Dashboards", "Pages"];

  return (
    <Box
      sx={{
        width: "210px",
        maxWidth: 210,
        boxSizing: "border-box",
        borderRight: `1px solid ${theme.palette.divider}`,
        backgroundColor: theme.palette.background.paper,
        display: "flex",
        flexDirection: "column",
        p: 2,
      }}>
      {/* Logo + Brand */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
        <Avatar
          sx={{
            bgcolor: "#1976d2",
            mr: 1,
            width: 24,
            height: 24,
            fontSize: 12,
          }}>
          B
        </Avatar>
        <Typography variant="subtitle1" fontWeight="bold">
          ByeWind
        </Typography>
      </Box>

      {/* Sections */}
      {sections.map((section) => (
        <Box key={section} sx={{ mb: 2 }}>
          {section === "Favourites Recently" ? (
            <Typography
              variant="caption"
              sx={{
                mb: 1,
                fontSize: "0.9rem",
                display: "block",
              }}>
              <Box
                component="span"
                sx={{ color: theme.palette.text.secondary }}>
                Favorite
              </Box>{" "}
              <Box
                component="span"
                sx={{ color: theme.palette.text.secondary, ml: 1.5 }}>
                Recently
              </Box>
            </Typography>
          ) : (
            <Typography
              variant="caption"
              sx={{
                color: theme.palette.text.secondary,
                mb: 1,
                fontSize: "0.9rem",
                display: "inline-block",
              }}>
              {section}
            </Typography>
          )}

          <List dense>
            {menuItems
              .filter((item) => item.section === section)
              .map((item) => (
                <React.Fragment key={item.id}>
                  <ListItem
                    button
                    onClick={() =>
                      item.accordion
                        ? handleAccordionToggle(item.id)
                        : onItemSelect?.(item.id)
                    }
                    sx={{
                      borderRadius: 1,
                      mb: 0.5,
                      backgroundColor:
                        selectedItem === item.id || item.active
                          ? theme.palette.mode === "dark"
                            ? "rgba(144, 202, 249, 0.08)"
                            : "rgba(25, 118, 210, 0.08)"
                          : "transparent",
                      "&:hover": {
                        backgroundColor:
                          theme.palette.mode === "dark"
                            ? "rgba(255, 255, 255, 0.05)"
                            : "rgba(0, 0, 0, 0.04)",
                      },
                    }}>
                    {/* 👇 put expand/collapse arrow before text */}
                    {item.accordion && (
                      <ListItemIcon sx={{ minWidth: 28 }}>
                        <ExpandMore
                          sx={{
                            transform:
                              openAccordion === item.id
                                ? "rotate(0deg)"
                                : "rotate(270deg)",
                            transition: "transform 0.2s ease-in-out",
                          }}
                        />
                      </ListItemIcon>
                    )}

                    <ListItemIcon sx={{ minWidth: 28 }}>
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText primary={item.text} />
                  </ListItem>

                  {/* Accordion children */}
                  {item.accordion && (
                    <Collapse
                      in={openAccordion === item.id}
                      timeout="auto"
                      unmountOnExit>
                      <List component="div" disablePadding>
                        {item.children.map((child) => (
                          <ListItem
                            key={child}
                            button
                            onClick={() =>
                              onItemSelect?.(`${item.id}-${child}`)
                            }
                            sx={{
                              pl: 7,
                              py: 0.5,
                              "&:hover": {
                                backgroundColor:
                                  theme.palette.mode === "dark"
                                    ? "rgba(255, 255, 255, 0.05)"
                                    : "rgba(0, 0, 0, 0.04)",
                              },
                            }}>
                            <ListItemText
                              primary={child}
                              sx={{ cursor: "pointer" }}
                              onClick={(e) => {
                                e.stopPropagation();
                                onItemSelect(`${child}`);
                              }}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </Collapse>
                  )}
                </React.Fragment>
              ))}
          </List>
        </Box>
      ))}
    </Box>
  );
};

export default Sidebar;
