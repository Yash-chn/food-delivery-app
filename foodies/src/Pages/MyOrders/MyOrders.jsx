import React, { useEffect, useState, useContext } from "react";
import { StoreContext } from "../../Context/StoreContext";
import axios from "axios";
import { assets } from "../../assets/assets";

const MyOrders = () => {
  const { token } = useContext(StoreContext);
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    const response = await axios.get("http://localhost:8080/api/orders", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setData(response.data);
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <h3 className="mb-4 fw-bold text-center">My Orders</h3>

          <div className="table-responsive shadow rounded bg-white">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Item</th>
                  <th>Details</th>
                  <th>Amount</th>
                  <th>Qty</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {data.map((order, index) => (
                  <tr key={index} className="border-bottom">
                    <td>
                      <img
                        src={assets.delivery}
                        alt=""
                        height={50}
                        width={50}
                        className="rounded"
                      />
                    </td>

                    <td style={{ maxWidth: "250px" }}>
                      {order.orderedItems.map((item, i) => {
                        return i === order.orderedItems.length - 1
                          ? item.name + " x " + item.quantity
                          : item.name + " x " + item.quantity + ", ";
                      })}
                    </td>

                    <td className="fw-semibold text-success">
                      ₹{order.amount.toFixed(2)}
                    </td>

                    <td>{order.orderedItems.length}</td>

                    <td>
                      <span
                        className={`badge px-3 py-2 ${
                          order.orderStatus === "delivered"
                            ? "bg-success"
                            : order.orderStatus === "pending"
                            ? "bg-warning text-dark"
                            : "bg-secondary"
                        }`}
                      >
                        {order.orderStatus}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={fetchOrders}
                      >
                        <i className="bi bi-arrow-clockwise"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
