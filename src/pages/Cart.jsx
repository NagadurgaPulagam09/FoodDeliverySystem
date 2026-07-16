
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Cart() {
    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {

        try {

            const token = localStorage.getItem("token");

            const customerId = localStorage.getItem("customerId");

            const response = await api.get(`/cart/${customerId}`, {
                headers: {
                    Authorization: "Bearer " + token
                }
            }); 

            setCartItems(response.data);

        } catch (error) {

            console.log(error);
            alert("Unable to fetch cart");
        }
    };

    const increaseQuantity = async (cartId) => {

        try {

            const token = localStorage.getItem("token");

            await api.put(`/cart/increase/${cartId}`, {}, {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            fetchCart();

        } catch (error) {

            console.log(error);
            alert("Unable to increase quantity");
        }

    };

    const decreaseQuantity = async (cartId) => {

        try {

            const token = localStorage.getItem("token");

            await api.put(`/cart/decrease/${cartId}`, {}, {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            fetchCart();

        } catch (error) {

            console.log(error);
            alert("Unable to decrease quantity");
        }

    };

    const removeItem = async (cartId) => {

        try {

            const token = localStorage.getItem("token");

            await api.delete(`/cart/delete/${cartId}`, {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            alert("Item Removed Successfully");

            fetchCart();

        } catch (error) {

            console.log(error);
            alert("Unable to remove item");
        }

    };

    const placeOrder = async () => {

        console.log("Place Order button clicked");

        try {

            const token = localStorage.getItem("token");

            const customerId = localStorage.getItem("customerId");

            await api.post(`/order/place/${customerId}`, {}, {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            alert("Order Placed Successfully!");

            fetchCart();

            navigate("/order-success");

        }  catch (error) {

            console.log("Place Order Error:", error);

            if (error.response) {

                console.log("Status:", error.response.status);
                console.log("Data:", error.response.data);

            } else {

                console.log(error);

            }

            alert("Unable to place order");
        }

    };

    return (

        

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>🛒 My Cart</h1>

                {

                    cartItems.length === 0 ?

                        <h3>Your Cart is Empty</h3>

                        :

                        <>

                            {

                                cartItems.map((item) => (

                                    <div
                                        key={item.cartId}
                                        style={{
                                            border: "1px solid gray",
                                            padding: "20px",
                                            marginBottom: "15px",
                                            borderRadius: "10px"
                                        }}
                                    >

                                        <h2>{item.food.foodName}</h2>

                                        <p>Price : ₹ {item.food.price}</p>

                                        <div style={{ marginBottom: "15px" }}>

                                            <button onClick={() => decreaseQuantity(item.cartId)}>
                                                -
                                            </button>

                                            <span style={{ margin: "0 20px" }}>
                                                {item.quantity}
                                            </span>

                                            <button onClick={() => increaseQuantity(item.cartId)}>
                                                +
                                            </button>

                                        </div>

                                        <h3>Total : ₹ {item.food.price * item.quantity}</h3>

                                        <button
                                            onClick={() => removeItem(item.cartId)}
                                            style={{
                                                backgroundColor: "red",
                                                color: "white",
                                                border: "none",
                                                padding: "10px",
                                                cursor: "pointer",
                                                borderRadius: "5px"
                                            }}
                                        >
                                            Remove
                                        </button>

                                    </div>

                                ))

                            }

                            <button
                                onClick={placeOrder}
                                style={{
                                    backgroundColor: "green",
                                    color: "white",
                                    border: "none",
                                    padding: "15px 30px",
                                    cursor: "pointer",
                                    borderRadius: "5px",
                                    fontSize: "18px"
                                }}
                            >
                                ✅ Place Order
                            </button>

                        </>

                }

            </div>

        </div>

    );

}

export default Cart;