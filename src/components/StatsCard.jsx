import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

const StatsCard = ({ title, value, change, positive }) => {
  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Typography variant="body2" color="textSecondary">
          {title}
        </Typography>
        <Typography variant="h5" fontWeight="bold" mt={1}>
          {value}
        </Typography>
        <Box
          mt={1}
          sx={{
            fontSize: "0.75rem",
            color: positive ? "success.main" : "error.main",
            display: "flex",
            alignItems: "center",
            gap: 0.5,
          }}
        >
          {change} {positive ? "↗" : "↘"}
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
