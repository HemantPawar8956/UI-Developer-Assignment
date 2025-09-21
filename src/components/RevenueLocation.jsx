import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  useTheme,
} from "@mui/material";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

const locations = [
  { city: "New York", revenue: 72, coordinates: [-74.006, 40.7128] },
  { city: "San Francisco", revenue: 39, coordinates: [-122.4194, 37.7749] },
  { city: "Sydney", revenue: 25, coordinates: [151.2093, -33.8688] },
  { city: "Singapore", revenue: 61, coordinates: [103.8198, 1.3521] },
];

// Public topojson file for the world map
const geoUrl =
  "https://raw.githubusercontent.com/deldersveld/topojson/master/world-countries.json";

const RevenueLocation = () => {
  const maxRevenue = Math.max(...locations.map((loc) => loc.revenue));
  const theme = useTheme();

  const isDark = theme.palette.mode === "dark";

  return (
    <Card
      sx={{
        borderRadius: 3,
        height: "100%",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Title */}
        <Typography
          variant="subtitle1"
          fontWeight={600}
          gutterBottom
          sx={{ mb: 2 }}
        >
          Revenue by Location
        </Typography>

        {/* World Map */}
        <Box sx={{ mb: 3 }}>
          <ComposableMap
            projectionConfig={{ scale: 120 }}
            width={400}
            height={200}
            style={{ width: "100%", height: "auto" }}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={isDark ? "#1f2937" : "#e5f0fa"}
                    stroke={isDark ? "#374151" : "#d1d5db"}
                    strokeWidth={0.5}
                  />
                ))
              }
            </Geographies>
            {locations.map(({ city, coordinates }, i) => (
              <Marker key={i} coordinates={coordinates}>
                <circle
                  r={6}
                  fill={isDark ? "#a78bfa" : "#000"}
                  stroke={isDark ? "#e0e7ff" : "#fff"}
                  strokeWidth={2}
                />
              </Marker>
            ))}
          </ComposableMap>
        </Box>

        {/* Revenue list */}
        <Box>
          {locations.map((loc, i) => (
            <Box key={i} sx={{ mb: i === locations.length - 1 ? 0 : 2 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 0.5,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: "0.9rem",
                    color: isDark ? "#f9fafb" : "#111827",
                  }}
                >
                  {loc.city}
                </Typography>
                <Typography
                  variant="body2"
                  fontWeight={500}
                  sx={{
                    fontSize: "0.9rem",
                    color: isDark ? "#f9fafb" : "#111827",
                  }}
                >
                  {loc.revenue}K
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={(loc.revenue / maxRevenue) * 100}
                sx={{
                  height: 4,
                  borderRadius: 5,
                  backgroundColor: isDark ? "#374151" : "#e5e7eb",
                  "& .MuiLinearProgress-bar": {
                    backgroundColor: isDark ? "#60a5fa" : "#93c5fd",
                  },
                }}
              />
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default RevenueLocation;
