import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { assets } from '../../assets/assets';

const Orders = () => {
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    const response = await axios.get("http://localhost:8080/api/orders/all");
    setData(response.data);
  };

  const updateStatus = async (event, orderId) => {
    const response = await axios.patch(
      `http://localhost:8080/api/orders/status/${orderId}?status=${event.target.value}`
    );

    if (response.status === 200) {
      await fetchOrders();
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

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
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {data.map((order, index) => (
                  <tr key={index} className="border-bottom">

                    <td>
                      <img
                        src={assets.parcel}
                        alt=""
                        height={50}
                        width={50}
                        className="rounded"
                      />
                    </td>

                    <td style={{ maxWidth: "250px" }}>
                      <div>
                        {order.orderedItems.map((item, i) => {
                          return i === order.orderedItems.length - 1
                            ? item.name + " x " + item.quantity
                            : item.name + " x " + item.quantity + ", ";
                        })}
                      </div>

                      <div>
                        {order.userAddress}
                      </div>
                    </td>

                    <td className="fw-semibold text-success">
                      ₹{order.amount.toFixed(2)}
                    </td>

                    <td>
                      {order.orderedItems.length}
                    </td>

                    <td>
                      <select
                        className="form-control"
                        onChange={(event) => updateStatus(event, order.id)}
                        value={order.orderStatus}
                      >
                        <option value="Food Preparing">Food Preparing</option>
                        <option value="Out for delivery">Out for delivery</option>
                        <option value="Delivered">Delivered</option>
                      </select>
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

export default Orders;