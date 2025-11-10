import React, { useEffect, useState } from "react";
import axios from "axios";
import SellerAdminLayout from "../Seller/Partials/SellerAdminLayout";

const OrderManage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch orders on component mount
  const fetchOrders = async () => {
    try {
      const res = await axios.get("/api/seller/orders"); // Replace with your real API endpoint
      setOrders(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch orders", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(`/api/seller/orders/${id}/status`, { status: newStatus }); // Your API endpoint
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === id ? { ...order, status: newStatus } : order
        )
      );
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  return (
    <SellerAdminLayout>
      <div className="container-fluid mt-4">
        <h2 className="mb-4 text-center">Order Management</h2>

        {loading ? (
          <div className="text-center">Loading orders...</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered w-100">
              <thead className="table-dark">
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>${order.amount}</td>
                    <td>
                      <select
                        className="form-select"
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Canceled">Canceled</option>
                      </select>
                    </td>
                    <td>{order.date}</td>
                    <td>
                      <button className="btn btn-info btn-sm me-2">Invoice</button>
                      <button className="btn btn-warning btn-sm">Print Label</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </SellerAdminLayout>
  );
};

export default OrderManage;
