import { useState, useEffect } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function AdminFood() {

    const [foodName, setFoodName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [restaurantId, setRestaurantId] = useState("");

    const [restaurants, setRestaurants] = useState([]);

    useEffect(() => {
        fetchRestaurants();
    }, []);

    const fetchRestaurants = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/restaurant/all", {

                headers: {

                    Authorization: "Bearer " + token

                }

            });

            setRestaurants(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const addFood = async () => {

    try {

        const token = localStorage.getItem("token");

        const food = {

            foodName,
            price,
            category

        };

        await api.post(`/food/add/${restaurantId}`, food, {

            headers: {

                Authorization: "Bearer " + token

            }

        });

        alert("Food Added Successfully");

        setFoodName("");
        setPrice("");
        setCategory("");
        setRestaurantId("");

    } catch (error) {

        console.log(error);

        alert("Unable to Add Food");

    }
};

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>Add Food</h1>

                <input
                    placeholder="Food Name"
                    value={foodName}
                    onChange={(e) => setFoodName(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />

                <br /><br />

                <input
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />

                <br /><br />

                <select
                    value={restaurantId}
                    onChange={(e) => setRestaurantId(e.target.value)}
                >

                    <option value="">Select Restaurant</option>

                    {

                        restaurants.map((restaurant) => (

                            <option
                                key={restaurant.restaurantId}
                                value={restaurant.restaurantId}
                            >

                                {restaurant.restaurantName}

                            </option>

                        ))

                    }

                </select>

                <br /><br />

                <button onClick={addFood}>
                    Add Food
                </button>

            </div>

        </div>

    );

}

export default AdminFood;