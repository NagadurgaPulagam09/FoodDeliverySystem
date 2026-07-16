import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function OrderHistory() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {

        try {

            const token = localStorage.getItem("token");
            const customerId = localStorage.getItem("customerId");

            const response = await axios.get(
                `http://localhost:8083/order/customer/${customerId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setOrders(response.data);

        } catch (error) {

            console.log(error);
            alert("Unable to load orders.");

        }

    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>My Orders</h1>

                {
                    orders.length === 0 ?

                        <h3>No Orders Found</h3>

                        :

                        orders.map(order => (

                            <div
                                key={order.orderId}
                                className="card"
                                style={{ marginBottom: "20px" }}
                            >

                                <h3>Order # {order.orderId}</h3>

                                <p>
                                    <b>Restaurant:</b>{" "}
                                    {order.restaurant ? order.restaurant.restaurantName : "Restaurant Not Available"}
                                </p>

                                <p>
                                    <b>Total:</b> ₹ {order.totalAmount}
                                </p>

                                <p>
                                    <b>Status:</b> {order.orderStatus}
                                </p>

                                <p>
                                    <b>Date:</b> {order.orderDate}
                                </p>

                            </div>

                        ))

                }

            </div>

        </div>

    );

}

export default OrderHistory;