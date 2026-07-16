import api from "./api";

export const addToCart = async (customerId, foodId, quantity) => {

    const token = localStorage.getItem("token");

    return api.post(
        `/cart/add?customerId=${customerId}&foodId=${foodId}&quantity=${quantity}`,
        {},
        {
            headers: {
                Authorization: "Bearer " + token
            }
        }
    );
};