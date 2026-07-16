import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function ManageRestaurants() {

    const [restaurants, setRestaurants] = useState([]);

    useEffect(() => {
        loadRestaurants();
    }, []);

    const loadRestaurants = async () => {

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
            alert("Unable to load restaurants");

        }

    };

    const toggleStatus = async (id) => {

    try {

        const token = localStorage.getItem("token");

        await api.put(
            `/restaurant/toggle-status/${id}`,
            {},
            {
                headers: {
                    Authorization: "Bearer " + token
                }
            }
        );

        alert("Restaurant status updated successfully");

        loadRestaurants();

    } catch (error) {

        console.log(error.response);

        alert("Unable to update status");

    }



};

    return (

    <div>

        <Navbar />

        <div className="dashboard-container">

            <div className="dashboard-card">

                <h2 className="dashboard-title">
                    Restaurant Management
                </h2>

                <table className="restaurant-table">

                    <thead>

                        <tr>

                            <th>ID</th>
                            <th>Name</th>
                            <th>Owner</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Rating</th>
                            <th>Status</th>
                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            restaurants.map((restaurant) => (

                                <tr key={restaurant.restaurantId}>

                                    <td>{restaurant.restaurantId}</td>

                                    <td>{restaurant.restaurantName}</td>

                                    <td>{restaurant.ownerName}</td>

                                    <td>{restaurant.email}</td>

                                    <td>{restaurant.phone}</td>

                                    <td>⭐ {restaurant.rating}</td>

                                    <td>
                                        {
                                            restaurant.isActive ?

                                            <span className="status-active">
                                                Active
                                            </span>

                                            :

                                            <span className="status-inactive">
                                                Inactive
                                            </span>
                                        }
                                    </td>

                                    <td>

                                        <button
                                            onClick={() => toggleStatus(restaurant.restaurantId)}
                                            className={
                                                restaurant.isActive
                                                    ? "btn btn-warning btn-sm"
                                                    : "btn btn-success btn-sm"
                                            }
                                        >
                                            {restaurant.isActive ? "Deactivate" : "Activate"}
                                        </button>

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    </div>

);

}

export default ManageRestaurants;