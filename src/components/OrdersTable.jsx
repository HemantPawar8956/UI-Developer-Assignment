import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  Box,
  Pagination,
  IconButton,
} from '@mui/material';
import { Add, FilterList, ViewList } from '@mui/icons-material';

const orderData = [
  {
    id: '#CM9801',
    user: { name: 'Natali Craig', avatar: 'N' },
    project: 'Landing Page',
    address: 'Meadow Lane Oakland',
    date: 'Just now',
    status: 'In Progress',
    statusColor: 'warning',
  },
  {
    id: '#CM9802',
    user: { name: 'Kate Morrison', avatar: 'K' },
    project: 'CRM Admin pages',
    address: 'Larry San Francisco',
    date: '5 minute ago',
    status: 'Complete',
    statusColor: 'success',
  },
  {
    id: '#CM9803',
    user: { name: 'Drew Cano', avatar: 'D' },
    project: 'Client Project',
    address: 'Bagwell Avenue Ocala',
    date: '1 hour ago',
    status: 'Pending',
    statusColor: 'default',
  },
  {
    id: '#CM9804',
    user: { name: 'Orlando Diggs', avatar: 'O' },
    project: 'Admin Dashboard',
    address: 'Washburn Baton Rouge',
    date: 'Yesterday',
    status: 'Approved',
    statusColor: 'success',
  },
  {
    id: '#CM9805',
    user: { name: 'Andi Lane', avatar: 'A' },
    project: 'App Landing Page',
    address: 'Nest Lane Olivette',
    date: 'Feb 2, 2023',
    status: 'Rejected',
    statusColor: 'error',
  },
  {
    id: '#CM9806',
    user: { name: 'Kate Morrison', avatar: 'K' },
    project: 'CRM Admin pages',
    address: 'Larry San Francisco',
    date: 'Just now',
    status: 'In Progress',
    statusColor: 'warning',
  },
  {
    id: '#CM9807',
    user: { name: 'Drew Cano', avatar: 'D' },
    project: 'Client Project',
    address: 'Bagwell Avenue Ocala',
    date: '1 hour ago',
    status: 'Pending',
    statusColor: 'default',
  },
  {
    id: '#CM9808',
    user: { name: 'Orlando Diggs', avatar: 'O' },
    project: 'Admin Dashboard',
    address: 'Washburn Baton Rouge',
    date: 'Yesterday',
    status: 'Approved',
    statusColor: 'success',
  },
  {
    id: '#CM9809',
    user: { name: 'Andi Lane', avatar: 'A' },
    project: 'App Landing Page',
    address: 'Nest Lane Olivette',
    date: 'Feb 2, 2023',
    status: 'Rejected',
    statusColor: 'error',
  },
];

const OrdersTable = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Card>
        <CardContent>
          <Box
            sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}
          >
            <Typography variant="h6">Order List</Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton size="small">
                <Add />
              </IconButton>
              <IconButton size="small">
                <FilterList />
              </IconButton>
              <IconButton size="small">
                <ViewList />
              </IconButton>
            </Box>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Order ID</TableCell>
                  <TableCell>User</TableCell>
                  <TableCell>Project</TableCell>
                  <TableCell>Address</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {orderData.map((order) => (
                  <TableRow key={order.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight="medium">
                        {order.id}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ width: 32, height: 32, fontSize: '14px' }}>
                          {order.user.avatar}
                        </Avatar>
                        <Typography variant="body2">{order.user.name}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{order.project}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="textSecondary">
                        {order.address}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="textSecondary">
                        {order.date}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={order.status}
                        color={order.statusColor}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Pagination count={5} color="primary" />
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default OrdersTable;
