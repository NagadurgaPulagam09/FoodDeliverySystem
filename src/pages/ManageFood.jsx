import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";


import { useNavigate } from "react-router-dom";

function ManageFood() {
    const navigate = useNavigate();

    const [foods, setFoods] = useState([]);

    useEffect(() => {
        loadFoods();
    }, []);

    const loadFoods = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:8083/food/all",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setFoods(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load foods");

        }

    };

    const deleteFood = async (id) => {

        if (!window.confirm("Delete this food?")) return;

        try {

            const token = localStorage.getItem("token");

            await axios.delete(
                `http://localhost:8083/food/delete/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Food Deleted");

            loadFoods();

        } catch (error) {

            console.log(error);

            alert("Delete Failed");

        }

    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>Manage Foods</h1>

                <button
                    onClick={() => window.location.href="/add-food"}
                    style={{
                        marginBottom: "20px",
                        padding: "10px 20px",
                        cursor: "pointer"
                    }}
                >
                    + Add Food
                </button>

                <table border="1" cellPadding="10">

                    <thead>

                        <tr>

                            <th>ID</th>
                            <th>Food Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Restaurant</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            foods.map(food => (

                                <tr key={food.foodId}>

                                    <td>{food.foodId}</td>

                                    <td>{food.foodName}</td>

                                    <td>{food.category}</td>

                                    <td>₹ {food.price}</td>

                                    <td>
                                        {food.restaurant?.restaurantName}
                                    </td>

                                    <td>

                                        <button
                                            onClick={() => deleteFood(food.foodId)}
                                        >
                                            Delete
                                        </button>

                                        <button
                                            onClick={() => navigate(`/edit-food/${food.foodId}`)}
                                        >
                                            Edit
                                        </button>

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

export default ManageFood;