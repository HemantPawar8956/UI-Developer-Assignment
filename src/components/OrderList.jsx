import React, { useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  Avatar,
  Chip,
  IconButton,
  Typography,
  Button,
  Pagination,
  styled,
} from "@mui/material";
import {
  FilterList,
  SwapVert,
  MoreHoriz,
  CalendarToday,
  OpenInNew,
  KeyboardArrowDown,
} from "@mui/icons-material";

const StyledTableContainer = styled(TableContainer)({
  width: "1172px",
  height: "536px",
  position: "absolute",
  top: "140px",
  left: "240px",
  borderRadius: "8px",
  border: "1px solid #e0e0e0",
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
});

const StyledTableCell = styled(TableCell)({
  padding: "12px 24px",
  fontSize: "14px",
  borderBottom: "1px solid #f0f0f0",
});

const StyledTableHeadCell = styled(TableCell)({
  padding: "12px 24px",
  fontSize: "12px",
  fontWeight: 500,
  color: "#666",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  backgroundColor: "#fafafa",
  borderBottom: "1px solid #e0e0e0",
});

const HeaderBox = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "16px 24px",
  borderBottom: "1px solid #e0e0e0",
});

const NotificationBadge = styled(Box)({
  width: "24px",
  height: "24px",
  backgroundColor: "#f44336",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "white",
  fontSize: "12px",
  fontWeight: 500,
  marginLeft: "12px",
});

const PaginationBox = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px 24px",
  borderTop: "1px solid #e0e0e0",
});

const OrderList = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const orders = [
    {
      id: "#CAP901",
      name: "Kate Morrison",
      avatar:
        "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
      project: "CRM Admin pages",
      address: "Meadow Lane Oakland",
      date: "Just now",
      status: "In Progress",
    },
    {
      id: "#CAP902",
      name: "Kate Morrison",
      avatar:
        "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
      project: "CRM Admin pages",
      address: "Larry San Francisco",
      date: "A minute ago",
      status: "Complete",
    },
    {
      id: "#CAP903",
      name: "Drew Cano",
      avatar:
        "https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
      project: "Client Project",
      address: "Baywest Avenue Ocala",
      date: "1 hour ago",
      status: "Pending",
    },
    {
      id: "#CAP904",
      name: "Orlando Diggs",
      avatar:
        "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
      project: "Admin Dashboard",
      address: "Washburn Baton Rouge",
      date: "Yesterday",
      status: "Approved",
    },
    {
      id: "#CAP905",
      name: "Andi Lane",
      avatar:
        "https://images.pexels.com/photos/3775087/pexels-photo-3775087.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
      project: "App Landing Page",
      address: "Nest Lane Olivette",
      date: "Feb 2, 2023",
      status: "Rejected",
    },
    {
      id: "#CAP601",
      name: "Natali Craig",
      avatar:
        "https://images.pexels.com/photos/3785104/pexels-photo-3785104.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
      project: "Landing Page",
      address: "Meadow Lane Oakland",
      date: "Just now",
      status: "In Progress",
    },
    {
      id: "#CAP602",
      name: "Kate Morrison",
      avatar:
        "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
      project: "CRM Admin pages",
      address: "Larry San Francisco",
      date: "A minute ago",
      status: "Complete",
    },
    {
      id: "#CAP603",
      name: "Drew Cano",
      avatar:
        "https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
      project: "Client Project",
      address: "Baywest Avenue Ocala",
      date: "1 hour ago",
      status: "Pending",
    },
    {
      id: "#CAP604",
      name: "Orlando Diggs",
      avatar:
        "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
      project: "Admin Dashboard",
      address: "Washburn Baton Rouge",
      date: "Yesterday",
      status: "Approved",
    },
    {
      id: "#CAP605",
      name: "Andi Lane",
      avatar:
        "https://images.pexels.com/photos/3775087/pexels-photo-3775087.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
      project: "App Landing Page",
      address: "Nest Lane Olivette",
      date: "Feb 2, 2023",
      status: "Rejected",
    },
  ];

  const getStatusChipProps = (status) => {
    switch (status) {
      case "In Progress":
        return {
          label: status,
          sx: {
            backgroundColor: "#e3f2fd",
            color: "#1976d2",
            border: "1px solid #bbdefb",
            fontSize: "12px",
            height: "24px",
            fontWeight: 500,
          },
        };
      case "Complete":
        return {
          label: status,
          sx: {
            backgroundColor: "#e8f5e8",
            color: "#2e7d32",
            border: "1px solid #c8e6c9",
            fontSize: "12px",
            height: "24px",
            fontWeight: 500,
          },
        };
      case "Pending":
        return {
          label: status,
          sx: {
            backgroundColor: "#fff3e0",
            color: "#f57c00",
            border: "1px solid #ffcc02",
            fontSize: "12px",
            height: "24px",
            fontWeight: 500,
          },
        };
      case "Approved":
        return {
          label: status,
          sx: {
            backgroundColor: "#e0f2f1",
            color: "#00695c",
            border: "1px solid #b2dfdb",
            fontSize: "12px",
            height: "24px",
            fontWeight: 500,
          },
        };
      case "Rejected":
        return {
          label: status,
          sx: {
            backgroundColor: "#ffebee",
            color: "#d32f2f",
            border: "1px solid #ffcdd2",
            fontSize: "12px",
            height: "24px",
            fontWeight: 500,
          },
        };
      default:
        return {
          label: status,
          sx: {
            backgroundColor: "#f5f5f5",
            color: "#666",
            border: "1px solid #e0e0e0",
            fontSize: "12px",
            height: "24px",
            fontWeight: 500,
          },
        };
    }
  };

  return (
    <Box
      sx={{ minHeight: "100vh", backgroundColor: "#fafafa", padding: "24px" }}>
      <StyledTableContainer component={Paper}>
        {/* Header */}
        <HeaderBox>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Typography
              variant="h6"
              sx={{ fontSize: "18px", fontWeight: 600, color: "#333" }}>
              Order List
            </Typography>
            <NotificationBadge>8</NotificationBadge>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <IconButton size="small" sx={{ color: "#666" }}>
              <FilterList fontSize="small" />
            </IconButton>
            <Button
              variant="outlined"
              size="small"
              endIcon={<KeyboardArrowDown />}
              sx={{
                minWidth: "auto",
                padding: "4px 12px",
                fontSize: "14px",
                color: "#666",
                borderColor: "#e0e0e0",
                textTransform: "none",
              }}>
              <SwapVert fontSize="small" />
            </Button>
          </Box>
        </HeaderBox>

        {/* Table */}
        <Table>
          <TableHead>
            <TableRow>
              <StyledTableHeadCell>Order ID</StyledTableHeadCell>
              <StyledTableHeadCell>Name</StyledTableHeadCell>
              <StyledTableHeadCell>Project</StyledTableHeadCell>
              <StyledTableHeadCell>Address</StyledTableHeadCell>
              <StyledTableHeadCell>Date</StyledTableHeadCell>
              <StyledTableHeadCell>Status</StyledTableHeadCell>
              <StyledTableHeadCell width={32}></StyledTableHeadCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order, index) => (
              <TableRow
                key={order.id}
                sx={{
                  "&:hover": { backgroundColor: "#fafafa" },
                  borderBottom: "1px solid #f0f0f0",
                }}>
                <StyledTableCell>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Checkbox
                      size="small"
                      sx={{
                        marginRight: "12px",
                        color: "#9c27b0",
                        "&.Mui-checked": { color: "#9c27b0" },
                      }}
                    />
                    <Typography
                      sx={{ fontSize: "14px", fontWeight: 500, color: "#333" }}>
                      {order.id}
                    </Typography>
                  </Box>
                </StyledTableCell>
                <StyledTableCell>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Avatar
                      src={order.avatar}
                      alt={order.name}
                      sx={{ width: 32, height: 32, marginRight: "12px" }}
                    />
                    <Typography
                      sx={{ fontSize: "14px", fontWeight: 500, color: "#333" }}>
                      {order.name}
                    </Typography>
                  </Box>
                </StyledTableCell>
                <StyledTableCell>
                  <Typography sx={{ fontSize: "14px", color: "#333" }}>
                    {order.project}
                  </Typography>
                </StyledTableCell>
                <StyledTableCell>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Typography sx={{ fontSize: "14px", color: "#666" }}>
                      {order.address}
                    </Typography>
                    {order.address.includes("Olivette") && (
                      <OpenInNew
                        sx={{
                          width: 12,
                          height: 12,
                          marginLeft: "4px",
                          color: "#999",
                        }}
                      />
                    )}
                  </Box>
                </StyledTableCell>
                <StyledTableCell>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <CalendarToday
                      sx={{
                        width: 16,
                        height: 16,
                        marginRight: "8px",
                        color: "#999",
                      }}
                    />
                    <Typography sx={{ fontSize: "14px", color: "#666" }}>
                      {order.date}
                    </Typography>
                  </Box>
                </StyledTableCell>
                <StyledTableCell>
                  <Chip {...getStatusChipProps(order.status)} />
                </StyledTableCell>
                <StyledTableCell>
                  <IconButton size="small" sx={{ color: "#999" }}>
                    <MoreHoriz fontSize="small" />
                  </IconButton>
                </StyledTableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* Pagination */}
        <PaginationBox>
          <Box></Box>
          <Pagination
            count={5}
            page={currentPage}
            onChange={(event, page) => setCurrentPage(page)}
            sx={{
              "& .MuiPaginationItem-root": {
                fontSize: "14px",
                minWidth: "32px",
                height: "32px",
                margin: "0 2px",
              },
              "& .MuiPaginationItem-root.Mui-selected": {
                backgroundColor: "#f3e5f5",
                color: "#9c27b0",
                border: "1px solid #ce93d8",
              },
            }}
          />
          <Box></Box>
        </PaginationBox>
      </StyledTableContainer>
    </Box>
  );
};

export default OrderList;
