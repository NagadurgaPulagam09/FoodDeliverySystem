import React, { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function ManageCustomer() {

    const [customers, setCustomers] = useState([]);

    useEffect(() => {
        loadCustomers();
    }, []);

    const loadCustomers = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/customer/all", {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            setCustomers(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load customers");

        }

    };

    const deleteCustomer = async (id) => {

        if (!window.confirm("Delete this customer?")) {
            return;
        }

        try {

            await api.delete(`/customer/delete/${id}`, {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            alert("Customer Deleted");

            loadCustomers();

        } catch (error) {

            console.log(error);

            alert("Delete Failed");

        }

    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>Manage Customers</h1>

                <table border="1" cellPadding="10">

                    <thead>

                        <tr>

                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Address</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            customers.map(customer => (

                                <tr key={customer.customerId}>

                                    <td>{customer.customerId}</td>
                                    <td>{customer.customerName}</td>
                                    <td>{customer.email}</td>
                                    <td>{customer.phone}</td>
                                    <td>{customer.address}</td>

                                    <td>

                                        <button
                                            onClick={() =>
                                                deleteCustomer(customer.customerId)
                                            }
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))
                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default ManageCustomer;