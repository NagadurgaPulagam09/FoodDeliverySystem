import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function OrderSuccess() {

    const navigate = useNavigate();

    return (

        <div>

            <Navbar />

            <div
                style={{
                    textAlign: "center",
                    marginTop: "80px"
                }}
            >

                <h1 style={{ color: "green", fontSize: "40px" }}>
                    ✅ Order Placed Successfully
                </h1>

                <h3>
                    Thank you for ordering with us.
                </h3>

                <p>
                    Your delicious food is being prepared.
                </p>

                <button
                    onClick={() => navigate("/my-orders")}
                    style={{
                        padding: "12px 25px",
                        margin: "20px",
                        background: "#ff5722",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer"
                    }}
                >
                    View My Orders
                </button>

                <button
                    onClick={() => navigate("/restaurants")}
                    style={{
                        padding: "12px 25px",
                        margin: "20px",
                        background: "green",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer"
                    }}
                >
                    Continue Shopping
                </button>

            </div>

        </div>

    );

}

export default OrderSuccess;