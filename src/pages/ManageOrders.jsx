import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function ManageOrders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/order/all", {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            setOrders(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to fetch orders");

        }

    };

    const updateStatus = async (id, status) => {

        try {

            const token = localStorage.getItem("token");

            await api.put(
                `/order/status/${id}?status=${status}`,
                {},
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            alert("Order Status Updated");

            fetchOrders();

        } catch (error) {

            console.log(error);

            alert("Unable to update status");

        }

    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>📦 Manage Orders</h1>

                <table
                    border="1"
                    cellPadding="10"
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        textAlign: "center"
                    }}
                >

                    <thead>

                        <tr>

                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Restaurant</th>
                            <th>Total Amount</th>
                            <th>Status</th>
                            <th>Date</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            orders.map((order) => (

                                <tr key={order.orderId}>

                                    <td>{order.orderId}</td>

                                    <td>{order.customer?.customerName}</td>

                                    <td>{order.restaurant?.restaurantName}</td>

                                    <td>₹ {order.totalAmount}</td>

                                    <td>

                                        <select
                                            value={order.orderStatus}
                                            onChange={(e) =>
                                                updateStatus(
                                                    order.orderId,
                                                    e.target.value
                                                )
                                            }
                                        >

                                            <option value="PLACED">
                                                PLACED
                                            </option>

                                            <option value="PREPARING">
                                                PREPARING
                                            </option>

                                            <option value="OUT_FOR_DELIVERY">
                                                OUT FOR DELIVERY
                                            </option>

                                            <option value="DELIVERED">
                                                DELIVERED
                                            </option>

                                            <option value="CANCELLED">
                                                CANCELLED
                                            </option>

                                        </select>

                                    </td>

                                    <td>
                                        {order.orderDate}
                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default ManageOrders;