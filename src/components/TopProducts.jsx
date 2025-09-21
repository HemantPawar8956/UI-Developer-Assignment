import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import TotalSales from "./TotalSales";

const products = [
  { name: "ASOS Ridley High Waist", price: 79.49, qty: 82, amount: 6518.18 },
  { name: "Marco Lightweight Shirt", price: 128.5, qty: 37, amount: 4754.5 },
  { name: "Half Sleeve Shirt", price: 39.99, qty: 64, amount: 2559.36 },
  { name: "Lightweight Jacket", price: 20.0, qty: 184, amount: 3680.0 },
  { name: "Marco Shoes", price: 79.49, qty: 64, amount: 1965.81 },
];

const TopProducts = () => {
  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Typography variant="subtitle1" mb={2}>
          Top Selling Products
        </Typography>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((row, i) => (
              <TableRow key={i}>
                <TableCell>{row.name}</TableCell>
                <TableCell>${row.price.toFixed(2)}</TableCell>
                <TableCell>{row.qty}</TableCell>
                <TableCell>${row.amount.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default TopProducts;
