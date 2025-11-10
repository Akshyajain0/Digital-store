import React, { useEffect, useState } from "react";
import { useAppContext } from "../common/ContextApi";
 // Adjust path based on where you put ContextApi

function MyOrders() {
  const { loginname } = useAppContext();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (loginname) {
      fetch(`/api/myorders/${loginname}`)
        .then((res) => res.json())
        .then((data) => setOrders(data))
        .catch((err) => console.error("Error fetching orders:", err));
    }
  }, [loginname]);

  return (
    <section id="dashboard">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Image</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Desc</th>
                </tr>
              </thead>
              <tbody>
                {orders.length > 0 ? (
                  orders.map((order, index) => (
                    <tr key={order._id || index}>
                      <td>{index + 1}</td>
                      <td>{order.name}</td>
                      <td>
                        {order.image ? (
                          <img
                            src={order.image}
                            alt={order.name}
                            width="50"
                          />
                        ) : (
                          "No Image"
                        )}
                      </td>
                      <td>{order.quantity}</td>
                      <td>{order.price}</td>
                      <td>{order.description}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No orders found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MyOrders;
