import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function EditRestaurant() {

    const { id } = useParams();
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

    useEffect(() => {
        loadRestaurant();
    }, []);

    const loadRestaurant = async () => {

        const token = localStorage.getItem("token");

        const response = await api.get(`/restaurant/${id}`, {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        setRestaurant(response.data);
    };

    const updateRestaurant = async (e) => {

        e.preventDefault();

        const token = localStorage.getItem("token");

        await api.put(`/restaurant/update/${id}`, restaurant, {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        alert("Restaurant Updated Successfully");

        navigate("/admin/restaurants");
    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>Edit Restaurant</h1>

                <form onSubmit={updateRestaurant}>

                    <input
                        type="text"
                        placeholder="Restaurant Name"
                        value={restaurant.restaurantName}
                        onChange={(e) =>
                            setRestaurant({
                                ...restaurant,
                                restaurantName: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <input
                        type="text"
                        placeholder="Owner Name"
                        value={restaurant.ownerName}
                        onChange={(e) =>
                            setRestaurant({
                                ...restaurant,
                                ownerName: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <input
                        type="text"
                        placeholder="Phone"
                        value={restaurant.phone}
                        onChange={(e) =>
                            setRestaurant({
                                ...restaurant,
                                phone: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <input
                        type="text"
                        placeholder="Address"
                        value={restaurant.address}
                        onChange={(e) =>
                            setRestaurant({
                                ...restaurant,
                                address: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <input
                        type="text"
                        placeholder="Cuisine"
                        value={restaurant.cuisineType}
                        onChange={(e) =>
                            setRestaurant({
                                ...restaurant,
                                cuisineType: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <input
                        type="number"
                        step="0.1"
                        placeholder="Rating"
                        value={restaurant.rating}
                        onChange={(e) =>
                            setRestaurant({
                                ...restaurant,
                                rating: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <input
                        type="text"
                        placeholder="Image URL"
                        value={restaurant.imageUrl}
                        onChange={(e) =>
                            setRestaurant({
                                ...restaurant,
                                imageUrl: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <button type="submit">
                        Update Restaurant
                    </button>

                </form>

            </div>

        </div>

    );

}

export default EditRestaurant;