import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Menu() {

    const [foods, setFoods] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchFoods();
    }, []);

    const fetchFoods = async () => {

        try {

            const token = localStorage.getItem("token");
            const restaurantId = localStorage.getItem("restaurantId");

            const response = await api.get("/food/all", {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            const restaurantFoods = response.data.filter(
                food => food.restaurant?.restaurantId == restaurantId
            );

            setFoods(restaurantFoods);
            console.log(foods);

        } catch (error) {

            console.log(error);

            alert("Unable to load menu");

        }

    };

    const addToCart = async (foodId) => {

        try {

            const token = localStorage.getItem("token");
            const customerId = localStorage.getItem("customerId");

            await api.post(
                `/cart/add?customerId=${customerId}&foodId=${foodId}&quantity=1`,
                {},
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            alert("Food Added To Cart");

        } catch (error) {

            console.log(error);

            alert("Unable to add cart");

        }

    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>🍽 Restaurant Menu</h1>

                <input
                    type="text"
                    placeholder="🔍 Search Food..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        width: "300px",
                        padding: "10px",
                        marginBottom: "30px",
                        fontSize: "16px"
                    }}
                />

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
                        gap: "25px"
                    }}
                >

                    {
                        foods
                            .filter(food =>
                                food.foodName
                                    .toLowerCase()
                                    .includes(search.toLowerCase())
                            )
                            .map(food => (

                                <div
                                    key={food.foodId}
                                    style={{
                                        border: "1px solid #ddd",
                                        borderRadius: "12px",
                                        padding: "15px",
                                        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
                                    }}
                                >

                                    <img
                                        src={food.imageUrl}
                                        alt={food.foodName}
                                        style={{
                                            width: "100%",
                                            height: "200px",
                                            objectFit: "cover",
                                            borderRadius: "10px"
                                        }}
                                    />


                                    

                                    <h2>{food.foodName}</h2>

                                    <p>
                                        <b>Category:</b> {food.category}
                                    </p>

                                    <p>
                                        <b>Price:</b> ₹ {food.price}
                                    </p>

                                    <button
                                        onClick={() => addToCart(food.foodId)}
                                        style={{
                                            background: "#ff5722",
                                            color: "white",
                                            border: "none",
                                            padding: "10px 20px",
                                            borderRadius: "5px",
                                            cursor: "pointer"
                                        }}
                                    >
                                        🛒 Add To Cart
                                    </button>

                                </div>

                            ))
                    }

                </div>

            </div>

        </div>

    );

}

export default Menu;