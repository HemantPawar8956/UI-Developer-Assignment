import React from "react";
import {
  Box,
  Typography,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Paper,
  Divider,
} from "@mui/material";
import { BugReport, PersonAdd, CheckCircle, Person } from "@mui/icons-material";
import { ThemeProvider } from "@mui/material/styles";
import { useTheme } from "@mui/material/styles";
const NotificationsPanel = ({ onClose, open }) => {
  const theme = useTheme();
  const notifications = [
    {
      id: 1,
      icon: <BugReport sx={{ fontSize: 16, color: "#ef4444" }} />,
      text: "You have a bug that needs...",
      time: "Just now",
    },
    {
      id: 2,
      icon: <PersonAdd sx={{ fontSize: 16, color: "#3b82f6" }} />,
      text: "New user registered",
      time: "59 minutes ago",
    },
    {
      id: 3,
      icon: <BugReport sx={{ fontSize: 16, color: "#ef4444" }} />,
      text: "You have a bug that needs...",
      time: "12 hours ago",
    },
    {
      id: 4,
      icon: <CheckCircle sx={{ fontSize: 16, color: "#22c55e" }} />,
      text: "Andi Lane subscribed to you",
      time: "Today, 11:59 AM",
    },
  ];

  const activities = [
    {
      id: 1,
      avatar:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face",
      text: "You have a bug that needs...",
      time: "Just now",
    },
    {
      id: 2,
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face",
      text: "Released a new version",
      time: "59 minutes ago",
    },
    {
      id: 3,
      avatar:
        "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face",
      text: "Submitted a bug",
      time: "12 hours ago",
    },
    {
      id: 4,
      avatar:
        "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face",
      text: "Modified A data in Page X",
      time: "Today, 11:59 AM",
    },
    {
      id: 5,
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face",
      text: "Deleted a page in Project X",
      time: "Feb 2, 2023",
    },
  ];

  const contacts = [
    {
      id: 1,
      name: "Natali Craig",
      avatar:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 2,
      name: "Drew Cano",
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 3,
      name: "Orlando Diggs",
      avatar:
        "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 4,
      name: "Andi Lane",
      avatar:
        "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 5,
      name: "Kate Morrison",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face",
    },
    {
      id: 6,
      name: "Koray Okumus",
      avatar:
        "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face",
    },
  ];

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: "100%",
          width: 280,
          maxWidth: 280,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          transition: "all 0.3s ease-in-out", // smooth for both width/transform
          transform: open ? "translateX(0)" : "translateX(300px)",
          opacity: open ? 1 : 0,
        }}>
        <Paper
          sx={{
            width: 280,
            height: "100%",
            backgroundColor: "background.paper",
            border: "1px solid transparent",
            overflow: "hidden",
            transition: "all 0.3s ease-in-out", // smooth for both width/transform
            transform: open ? "translateX(0)" : "translateX(300px)",
            opacity: open ? 1 : 0,
          }}>
          {/* Notifications Section */}
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 500,
                color: "text.primary",
                mb: 1.5,
                fontSize: "0.95rem",
              }}>
              Notifications
            </Typography>
            <List sx={{ p: 0 }}>
              {notifications.map((notification, index) => (
                <ListItem
                  key={notification.id}
                  sx={{
                    px: 0,
                    py: 0.75,
                    alignItems: "flex-start",
                  }}>
                  <ListItemAvatar sx={{ minWidth: 28, mt: 0.25 }}>
                    {notification.icon}
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.primary",
                          fontSize: "0.88rem",
                          lineHeight: 1.25,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}>
                        {notification.text}
                      </Typography>
                    }
                    secondary={
                      <Typography
                        variant="caption"
                        sx={{
                          color: "text.secondary",
                          fontSize: "0.75rem",
                          mt: 0.25,
                        }}>
                        {notification.time}
                      </Typography>
                    }
                    sx={{ m: 0 }}
                  />
                </ListItem>
              ))}
            </List>
          </Box>

          <Divider sx={{ borderColor: "transparent" }} />

          {/* Activities Section */}
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 500,
                color: "text.primary",
                mb: 1.5,
                fontSize: "0.875rem",
              }}>
              Activities
            </Typography>
            <List sx={{ p: 0 }}>
              {activities.map((activity) => (
                <ListItem
                  key={activity.id}
                  sx={{
                    px: 0,
                    py: 0.75,
                    alignItems: "flex-start",
                  }}>
                  <ListItemAvatar sx={{ minWidth: 36 }}>
                    <Avatar
                      src={activity.avatar}
                      sx={{ width: 24, height: 24 }}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.primary",
                          fontSize: "0.875rem",
                          lineHeight: 1.25,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}>
                        {activity.text}
                      </Typography>
                    }
                    secondary={
                      <Typography
                        variant="caption"
                        sx={{
                          color: "text.secondary",
                          fontSize: "0.75rem",
                          mt: 0.25,
                        }}>
                        {activity.time}
                      </Typography>
                    }
                    sx={{ m: 0 }}
                  />
                </ListItem>
              ))}
            </List>
          </Box>

          <Divider sx={{ borderColor: "transparent" }} />

          {/* Contacts Section */}
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 500,
                color: "text.primary",
                mb: 1.5,
                fontSize: "0.875rem",
              }}>
              Contacts
            </Typography>
            <List sx={{ p: 0 }}>
              {contacts.map((contact) => (
                <ListItem
                  key={contact.id}
                  sx={{
                    px: 0,
                    py: 0.75,
                    alignItems: "center",
                  }}>
                  <ListItemAvatar sx={{ minWidth: 36 }}>
                    <Avatar
                      src={contact.avatar}
                      sx={{ width: 24, height: 24 }}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.primary",
                          fontSize: "0.875rem",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}>
                        {contact.name}
                      </Typography>
                    }
                    sx={{ m: 0 }}
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        </Paper>
      </Box>
    </ThemeProvider>
  );
};

export default NotificationsPanel;
