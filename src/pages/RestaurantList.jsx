import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function RestaurantList() {

    const [restaurants, setRestaurants] = useState([]);
    const [search, setSearch] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        loadRestaurants();
    }, []);

    const loadRestaurants = async () => {
        setSearch("");

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/restaurant/active", {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

    setRestaurants(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to fetch restaurants");

        }

    };

    const searchRestaurant = async () => {

    if (search.trim() === "") {
        loadRestaurants();
        return;
    }

    try {

        const token = localStorage.getItem("token");

        const response = await api.get(`/restaurant/search/${search}`, {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        setRestaurants(response.data);

    } catch (error) {

        console.log(error);
        alert("Unable to search restaurants");

    }

};

    const viewMenu = (restaurantId) => {

        navigate(`/restaurant/${restaurantId}`);

    };
    

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>🍴 Restaurants</h1>

                <div style={{ marginBottom: "20px" }}>

                    <input
                        type="text"
                        placeholder="🔍 Search Restaurant..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{
                            width: "300px",
                            padding: "10px",
                            fontSize: "16px"
                        }}
                    />

                    <button
                        onClick={searchRestaurant}
                        style={{
                            marginLeft: "10px",
                            padding: "10px 20px",
                            cursor: "pointer"
                        }}
                    >
                        Search
                    </button>

                    <button
                        onClick={() => {
                            setSearch("");
                            loadRestaurants();
                        }}
                        style={{
                            marginLeft: "10px",
                            padding: "10px 20px",
                            cursor: "pointer"
                        }}
                    >
                        Show All
                    </button>

                </div>

                {

                    restaurants.map((restaurant) => (

                        <div

                            key={restaurant.restaurantId}

                            style={{

                                border: "1px solid gray",

                                borderRadius: "10px",

                                padding: "20px",

                                marginBottom: "20px",

                                boxShadow: "0px 2px 8px rgba(0,0,0,0.1)"

                            }}

                        >
                            <img
                                src={restaurant.imageUrl}
                                alt={restaurant.restaurantName}
                                style={{
                                    width: "100%",
                                    height: "220px",
                                    objectFit: "cover",
                                    borderRadius: "10px",
                                    marginBottom: "15px"
                                }}
                            />



                            <h2>{restaurant.restaurantName}</h2>

                            <p><b>Owner :</b> {restaurant.ownerName}</p>

                            <p><b>Email :</b> {restaurant.email}</p>

                            <p><b>Phone :</b> {restaurant.phone}</p>

                            <p><b>Address :</b> {restaurant.address}</p>

                            <p><b>Cuisine :</b> {restaurant.cuisineType}</p>

                            <p><b>Rating :</b> ⭐ {restaurant.rating}</p>

                            <button

                                onClick={() => viewMenu(restaurant.restaurantId)}

                                style={{

                                    backgroundColor: "#ff5722",

                                    color: "white",

                                    border: "none",

                                    padding: "10px 20px",

                                    borderRadius: "5px",

                                    cursor: "pointer"

                                }}

                            >

                                🍽 View Menu

                            </button>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default RestaurantList;