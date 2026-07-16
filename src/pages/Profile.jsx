import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Profile() {

    const [customer, setCustomer] = useState({
        customerName: "",
        email: "",
        phone: "",
        address: ""
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {

        try {

            const customerId = localStorage.getItem("customerId");
            const token = localStorage.getItem("token");

            const response = await api.get(`/customer/${customerId}`, {

                headers: {
                    Authorization: "Bearer " + token
                }

            });

            setCustomer(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load profile.");

        }

    };

    const updateProfile = async (e) => {

        e.preventDefault();

        try {

            const customerId = localStorage.getItem("customerId");
            const token = localStorage.getItem("token");

            await api.put(

                `/customer/update/${customerId}`,

                customer,

                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }

            );

            alert("Profile Updated Successfully!");

        } catch (error) {

            console.log(error);

            alert("Unable to update profile.");

        }

    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px", maxWidth: "500px" }}>

                <h1>My Profile</h1>

                <form onSubmit={updateProfile}>

                    <label>Name</label>

                    <input
                        type="text"
                        value={customer.customerName}
                        onChange={(e) =>
                            setCustomer({
                                ...customer,
                                customerName: e.target.value
                            })
                        }
                        style={{ width: "100%", padding: "10px" }}
                    />

                    <br /><br />

                    <label>Email</label>

                    <input
                        type="email"
                        value={customer.email}
                        readOnly
                        style={{ width: "100%", padding: "10px" }}
                    />

                    <br /><br />

                    <label>Phone</label>

                    <input
                        type="text"
                        value={customer.phone}
                        onChange={(e) =>
                            setCustomer({
                                ...customer,
                                phone: e.target.value
                            })
                        }
                        style={{ width: "100%", padding: "10px" }}
                    />

                    <br /><br />

                    <label>Address</label>

                    <textarea
                        rows="4"
                        value={customer.address}
                        onChange={(e) =>
                            setCustomer({
                                ...customer,
                                address: e.target.value
                            })
                        }
                        style={{ width: "100%", padding: "10px" }}
                    />

                    <br /><br />

                    <button type="submit">
                        Update Profile
                    </button>

                </form>

            </div>

        </div>

    );

}

export default Profile;