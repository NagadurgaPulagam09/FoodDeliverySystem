import { useState } from "react";
import api from "../services/api";

function Register() {

    const [customer, setCustomer] = useState({
        customerName: "",
        email: "",
        phone: "",
        address: "",
        password: ""
    });

    const handleChange = (e) => {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post("/customer/add", customer);

            alert("Registration Successful!");

            console.log(response.data);

        } catch (error) {

            if (error.response) {
                alert(error.response.data.message || "Registration Failed");
            } else {
                alert("Server Error");
            }

        }

    };

    return (

        <div style={{ width: "400px", margin: "50px auto" }}>

            <h2>Customer Registration</h2>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    name="customerName"
                    placeholder="Customer Name"
                    value={customer.customerName}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={customer.email}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={customer.phone}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={customer.address}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={customer.password}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "10px",
                        backgroundColor: "green",
                        color: "white",
                        border: "none"
                    }}
                >
                    Register
                </button>

            </form>

        </div>

    );

}

export default Register;