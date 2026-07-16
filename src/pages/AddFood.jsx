import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function AddFood() {

    const navigate = useNavigate();

    const [restaurants, setRestaurants] = useState([]);

    const [food, setFood] = useState({
        restaurantId: "",
        foodName: "",
        category: "",
        price: ""
    });

    useEffect(() => {
        loadRestaurants();
    }, []);

    const loadRestaurants = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:8083/restaurant/all",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setRestaurants(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const addFood = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            await axios.post(

                `http://localhost:8083/food/add/${food.restaurantId}`,

                {

                    foodName: food.foodName,
                    category: food.category,
                    price: food.price

                },

                {

                    headers: {
                        Authorization: `Bearer ${token}`
                    }

                }

            );

            alert("Food Added Successfully");

            navigate("/manage-food");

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

                <form onSubmit={addFood}>

                    <select
                        value={food.restaurantId}
                        onChange={(e) =>
                            setFood({
                                ...food,
                                restaurantId: e.target.value
                            })
                        }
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

                    <input
                        type="text"
                        placeholder="Food Name"
                        value={food.foodName}
                        onChange={(e) =>
                            setFood({
                                ...food,
                                foodName: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <input
                        type="text"
                        placeholder="Category"
                        value={food.category}
                        onChange={(e) =>
                            setFood({
                                ...food,
                                category: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <input
                        type="number"
                        placeholder="Price"
                        value={food.price}
                        onChange={(e) =>
                            setFood({
                                ...food,
                                price: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <button type="submit">
                        Add Food
                    </button>

                </form>

            </div>

        </div>

    );

}

export default AddFood;