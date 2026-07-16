import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate, useParams } from "react-router-dom";

function EditFood() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [food, setFood] = useState({
        foodName: "",
        category: "",
        price: ""
    });

    useEffect(() => {
        loadFood();
    }, []);

    const loadFood = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(

                `http://localhost:8083/food/${id}`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setFood(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load food");

        }

    };

    const updateFood = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            await axios.put(

                `http://localhost:8083/food/update/${id}`,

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

            alert("Food Updated Successfully");

            navigate("/manage-food");

        } catch (error) {

            console.log(error);

            alert("Unable to update food");

        }

    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>Edit Food</h1>

                <form onSubmit={updateFood}>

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
                        Update Food
                    </button>

                </form>

            </div>

        </div>

    );

}

export default EditFood;