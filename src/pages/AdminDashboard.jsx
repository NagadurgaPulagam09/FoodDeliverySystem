import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function AdminDashboard() {

    const [dashboard, setDashboard] = useState({
        customers: 0,
        restaurants: 0,
        foods: 0,
        orders: 0,
        revenue: 0
    });

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/dashboard", {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            setDashboard(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load Dashboard");

        }

    };

    return (

        <div>

            <Navbar />

            <div
                style={{
                    width: "90%",
                    margin: "30px auto"
                }}
            >

                <h2 style={{ textAlign: "center" }}>
                    📊 Admin Dashboard
                </h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(5,1fr)",
                        gap: "20px",
                        marginTop: "30px"
                    }}
                >



                    

            

                    <div style={cardStyle}>
                        <h3>Total Customers</h3>
                        <h1>{dashboard.customers}</h1>
                    </div>

                    <div style={cardStyle}>
                        <h3>Total Restaurants</h3>
                        <h1>{dashboard.restaurants}</h1>
                    </div>

                    <div style={cardStyle}>
                        <h3>Total Foods</h3>
                        <h1>{dashboard.foods}</h1>
                    </div>

                    <div style={cardStyle}>
                        <h3>Total Orders</h3>
                        <h1>{dashboard.orders}</h1>
                    </div>

                    <div style={cardStyle}>
                        <h3>Total Revenue</h3>
                        <h1>₹ {dashboard.revenue}</h1>
                    </div>

                </div>

            </div>

        </div>

    );

}

const cardStyle = {
    background: "#fff",
    padding: "25px",
    textAlign: "center",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.2)"
};

export default AdminDashboard;