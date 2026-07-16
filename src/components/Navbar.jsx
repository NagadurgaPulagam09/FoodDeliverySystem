import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const logout = () => {

        if (window.confirm("Are you sure you want to logout?")) {

            localStorage.clear();
            navigate("/login");

        }

    };

    return (

        <nav
            style={{
                background: "#ff5722",
                padding: "15px 30px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}
        >

            <div
                style={{
                    color: "white",
                    fontSize: "24px",
                    fontWeight: "bold"
                }}
            >
                🍔 Food Delivery
            </div>

            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    alignItems: "center"
                }}
            >

                {role === "ADMIN" && (
                    <>
                        <Link to="/dashboard" style={{ color: "white", textDecoration: "none" }}>
                            Dashboard
                        </Link>

                        <Link to="/admin/restaurants" style={{ color: "white", textDecoration: "none" }}>
                            Restaurants
                        </Link>

                        <Link to="/manage-food" style={{ color: "white", textDecoration: "none" }}>
                            Foods
                        </Link>

                        <Link to="/manage-orders" style={{ color: "white", textDecoration: "none" }}>
                            Orders
                        </Link>

                        <Link to="/manage-reviews" style={{ color: "white", textDecoration: "none" }}>
                            Reviews
                        </Link>
                    </>
                )}

                {role === "CUSTOMER" && (
                    <>
                        <Link to="/restaurants" style={{ color: "white", textDecoration: "none" }}>
                            Restaurants
                        </Link>

                        <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>
                            Cart
                        </Link>

                        <Link to="/my-orders" style={{ color: "white", textDecoration: "none" }}>
                            My Orders
                        </Link>

                        <Link to="/profile" style={{ color: "white", textDecoration: "none" }}>
                            Profile
                        </Link>
                    </>
                )}

                <button
                    onClick={logout}
                    style={{
                        background: "white",
                        color: "#ff5722",
                        border: "none",
                        padding: "8px 15px",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontWeight: "bold"
                    }}
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}

export default Navbar;