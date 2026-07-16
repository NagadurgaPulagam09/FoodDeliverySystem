import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function MyOrders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {

        try {

            const token = localStorage.getItem("token");
            const customerId = localStorage.getItem("customerId");

            const response = await api.get(`/order/customer/${customerId}`, {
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

    const cancelOrder = async (orderId) => {

    try {

        const token = localStorage.getItem("token");

        await api.put(
            `/order/cancel/${orderId}`,
            {},
            {
                headers: {
                    Authorization: "Bearer " + token
                }
            }
        );

        alert("Order Cancelled Successfully");

        fetchOrders();

    } catch (error) {

        console.log(error);

        alert("Unable to cancel order");

    }

};

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>📦 My Orders</h1>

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
                            <th>Restaurant</th>
                            <th>Total Amount</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            orders.map(order => (

                                <tr key={order.orderId}>

                                    <td>{order.orderId}</td>

                                    <td>{order.restaurant.restaurantName}</td>

                                    <td>₹ {order.totalAmount}</td>

                                    <td>{order.orderStatus}</td>

                                    <td>{order.orderDate}</td>

                                    <td>

                                        {
                                            order.orderStatus === "PLACED" ? (

                                                <button
                                                    onClick={() => cancelOrder(order.orderId)}
                                                    style={{
                                                        background: "red",
                                                        color: "white",
                                                        border: "none",
                                                        padding: "8px 15px",
                                                        borderRadius: "5px",
                                                        cursor: "pointer"
                                                    }}
                                                >
                                                    Cancel
                                                </button>

                                            ) : (

                                                    "-"

                                            )
                                        }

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

export default MyOrders;