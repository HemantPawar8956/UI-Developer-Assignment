import React, { useState } from "react";
import { ThemeProvider, CssBaseline, Box } from "@mui/material";
import { lightTheme, darkTheme } from "./styles/theme";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import OrdersTable from "./components/OrdersTable";
import NotificationsPanel from "./components/NotificationsPanel";
import Sidebar from "./components/Sidebar";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedItem, setSelectedItem] = useState("ecommerce");
  const [currentView, setCurrentView] = useState("dashboard");
  // State for the notifications panel
  const [isNotificationsOpen, setNotificationsOpen] = useState(false);

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Toggle function for the notifications panel
  const handleToggleNotifications = () => {
    setNotificationsOpen(!isNotificationsOpen);
  };

  const handleItemSelect = (item) => {
    console.log(item);
    setSelectedItem(item);
    if (item === "ecommerce" || item === "default") {
      setCurrentView("dashboard");
    } else if (item === "Projects") {
      setCurrentView("orders");
    } else {
      setCurrentView("dashboard");
    }
  };

  const getCurrentPageName = () => {
    switch (currentView) {
      case "orders":
        return "Projects";
      case "dashboard":
      default:
        return "eCommerce";
    }
  };

  const renderMainContent = () => {
    switch (currentView) {
      case "orders":
        return <OrdersTable />;
      case "dashboard":
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Box sx={{ display: "flex", height: "100%" }}>
        <Sidebar selectedItem={selectedItem} onItemSelect={handleItemSelect} />

        <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
          <Header
            darkMode={darkMode}
            onToggleDarkMode={handleToggleDarkMode}
            currentPage={getCurrentPageName()}
            // Pass the toggle function as a prop to the Header
            onToggleNotifications={handleToggleNotifications}
          />

          <Box
            component="main"
            sx={(theme) => ({
              flexGrow: 1,
              pt: currentView === "dashboard" ? "64px" : 0,
              display: "flex",
              backgroundColor: theme.palette.background.default,
            })}>
            <Box sx={{ flexGrow: 1 }}>{renderMainContent()}</Box>

            {/* Pass the state and the toggle function to the NotificationsPanel */}
          </Box>
        </Box>
        {isNotificationsOpen && (
          <NotificationsPanel
            open={isNotificationsOpen}
            onClose={handleToggleNotifications}
          />
        )}
      </Box>
    </ThemeProvider>
  );
}

export default App;
