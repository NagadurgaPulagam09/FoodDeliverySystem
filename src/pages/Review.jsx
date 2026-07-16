import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";


function Review() {

    const [restaurants, setRestaurants] = useState([]);

    const [review, setReview] = useState({
        restaurantId: "",
        rating: "",
        comment: ""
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

    const submitReview = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");
            const customerId = localStorage.getItem("customerId");

            await axios.post(
                "http://localhost:8083/review/add",
                {
                    customer: {
                        customerId: customerId
                    },
                    restaurant: {
                        restaurantId: review.restaurantId
                    },
                    rating: review.rating,
                    comment: review.comment
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Review Added Successfully!");

            setReview({
                restaurantId: "",
                rating: "",
                comment: ""
            });

        } catch (error) {

            console.log(error);

            alert("Unable to submit review.");

        }

    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>Give Review</h1>

                <form onSubmit={submitReview}>

                    <select
                        value={review.restaurantId}
                        onChange={(e) =>
                            setReview({
                                ...review,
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
                        type="number"
                        min="1"
                        max="5"
                        placeholder="Rating"
                        value={review.rating}
                        onChange={(e) =>
                            setReview({
                                ...review,
                                rating: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <textarea
                        rows="5"
                        cols="40"
                        placeholder="Write your review"
                        value={review.comment}
                        onChange={(e) =>
                            setReview({
                                ...review,
                                comment: e.target.value
                            })
                        }
                    />

                    <br /><br />

                    <button type="submit">
                        Submit Review
                    </button>

                </form>

            </div>

        </div>

    );

}

export default Review;