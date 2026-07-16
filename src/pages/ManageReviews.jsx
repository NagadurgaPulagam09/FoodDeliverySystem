import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function ManageReviews() {

    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        loadReviews();
    }, []);

    const loadReviews = async () => {

        const token = localStorage.getItem("token");

        const response = await api.get("/review/all", {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        setReviews(response.data);
    };

    const deleteReview = async (id) => {

        const token = localStorage.getItem("token");

        await api.delete(`/review/delete/${id}`, {
            headers: {
                Authorization: "Bearer " + token
            }
        });

        alert("Review Deleted");

        loadReviews();

    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>Manage Reviews</h1>

                <table border="1" cellPadding="10">

                    <thead>

                        <tr>
                            <th>ID</th>
                            <th>Customer</th>
                            <th>Restaurant</th>
                            <th>Rating</th>
                            <th>Comment</th>
                            <th>Action</th>
                        </tr>

                    </thead>

                    <tbody>

                        {reviews.map(review => (

                            <tr key={review.reviewId}>

                                <td>{review.reviewId}</td>

                                <td>{review.customer?.customerName}</td>

                                <td>{review.restaurant?.restaurantName}</td>

                                <td>{review.rating}</td>

                                <td>{review.comment}</td>

                                <td>

                                    <button
                                        onClick={() => deleteReview(review.reviewId)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default ManageReviews;