import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function AddReview() {

    const navigate = useNavigate();
    const { restaurantId } = useParams();

    const customerId = localStorage.getItem("customerId");
    const token = localStorage.getItem("token");

    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");

    const submitReview = async (e) => {

        e.preventDefault();

        try {

            const review = {

                customer: {
                    customerId: customerId
                },

                restaurant: {
                    restaurantId: restaurantId
                },

                rating: rating,
                comment: comment

            };

            await api.post(
                "/review/add",
                review,
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            alert("Review Submitted Successfully ⭐");

            navigate("/my-orders");

        } catch (error) {

            console.log(error);

            alert("Unable to submit review");

        }

    };

    return (

        <div>

            <Navbar />

            <div
                style={{
                    width: "500px",
                    margin: "40px auto",
                    padding: "25px",
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    boxShadow: "0 0 10px rgba(0,0,0,0.2)"
                }}
            >

                <h2 style={{ textAlign: "center" }}>
                    ⭐ Add Review
                </h2>

                <form onSubmit={submitReview}>

                    <label>
                        Rating
                    </label>

                    <br /><br />

                    <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                        style={{
                            width: "100%",
                            padding: "10px"
                        }}
                    >

                        <option value="1">1 ⭐</option>
                        <option value="2">2 ⭐⭐</option>
                        <option value="3">3 ⭐⭐⭐</option>
                        <option value="4">4 ⭐⭐⭐⭐</option>
                        <option value="5">5 ⭐⭐⭐⭐⭐</option>

                    </select>

                    <br /><br />

                    <label>
                        Comment
                    </label>

                    <br /><br />

                    <textarea

                        rows="5"

                        value={comment}

                        onChange={(e) => setComment(e.target.value)}

                        placeholder="Write your review..."

                        style={{
                            width: "100%",
                            padding: "10px"
                        }}

                    />

                    <br /><br />

                    <button

                        type="submit"

                        style={{
                            width: "100%",
                            padding: "12px",
                            background: "green",
                            color: "white",
                            border: "none",
                            cursor: "pointer",
                            borderRadius: "5px"
                        }}

                    >

                        Submit Review

                    </button>

                </form>

            </div>

        </div>

    );

}

export default AddReview;