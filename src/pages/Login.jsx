import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {

    
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

    e.preventDefault();

    try {

        const response = await api.post("/auth/login", {
            email: email,
            password: password
        });

        alert(response.data.message);


// Save JWT Token
    localStorage.setItem("token", response.data.token);

    localStorage.setItem("role", response.data.role);

    localStorage.setItem("customerId", response.data.customerId);

    console.log(localStorage.getItem("token"));

// Save Email
    localStorage.setItem("email", email);

    console.log("JWT Token:", response.data.token);

    alert("Login Successful!");

    navigate("/menu");

    } catch (error) {

    console.log(error);

    if (error.response) {
        alert("Error: " + JSON.stringify(error.response.data));
    } else if (error.request) {
        alert("No response received from server");
    } else {
        alert(error.message);
    }

}

};

    return (
        <div style={{ width: "350px", margin: "100px auto" }}>

            <h2>Food Delivery Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
                    Login
                </button>

            </form>

        </div>
    );
}

export default Login;