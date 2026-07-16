import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function RestaurantDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [restaurant, setRestaurant] = useState(null);

    useEffect(() => {
        loadRestaurant();
    }, []);

    const loadRestaurant = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get(`/restaurant/${id}`, {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            setRestaurant(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load restaurant.");

        }

    };

    if (!restaurant) {

        return (
            <div>
                <Navbar />
                <h2 style={{ padding: "30px" }}>Loading...</h2>
            </div>
        );

    }

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <img
                    src={restaurant.imageUrl}
                    alt=""
                    width="350"
                />

                <h1>{restaurant.restaurantName}</h1>

                <h3>{restaurant.cuisineType}</h3>

                <p><b>Owner:</b> {restaurant.ownerName}</p>

                <p><b>Email:</b> {restaurant.email}</p>

                <p><b>Phone:</b> {restaurant.phone}</p>

                <p><b>Address:</b> {restaurant.address}</p>

                <p><b>Rating:</b> ⭐ {restaurant.rating}</p>
                <button
                    onClick={() => {
                        localStorage.setItem("restaurantId", restaurant.restaurantId);
                        navigate("/menu");
                    }}
                    style={{
                        backgroundColor: "#ff5722",
                        color: "white",
                        padding: "12px 20px",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        marginTop: "20px"
                    }}
                >
                    🍽 View Menu
                </button>

            </div>

        </div>

    );

}

export default RestaurantDetails;