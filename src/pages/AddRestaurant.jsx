import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddRestaurant() {

    const navigate = useNavigate();

    const [restaurant, setRestaurant] = useState({
        restaurantName: "",
        ownerName: "",
        email: "",
        phone: "",
        address: "",
        cuisineType: "",
        rating: "",
        imageUrl: ""
    });

    const handleChange = (e) => {
        setRestaurant({
            ...restaurant,
            [e.target.name]: e.target.value
        });
    };

    const saveRestaurant = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            await api.post("/restaurant/add", restaurant, {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            alert("Restaurant Added Successfully");

            navigate("/admin/restaurants");

        } catch (error) {

            console.log(error);
            alert("Unable to add restaurant");

        }

    };

    return (

        <div style={{ padding: "30px" }}>

            <h1>Add Restaurant</h1>

            <form onSubmit={saveRestaurant}>

                <input
                    type="text"
                    name="restaurantName"
                    placeholder="Restaurant Name"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="ownerName"
                    placeholder="Owner Name"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    placeholder="Image URL"
                    value={restaurant.imageUrl}
                    onChange={(e)=>
                        setRestaurant({
                            ...restaurant,
                            imageUrl:e.target.value
                        })
                    }
                />

                <br /><br />

                <input
                    type="text"
                    name="cuisineType"
                    placeholder="Cuisine Type"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    step="0.1"
                    name="rating"
                    placeholder="Rating"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                

                <br /><br />

                <button type="submit">
                    Save Restaurant
                </button>

            </form>

        </div>

    );

}

export default AddRestaurant;