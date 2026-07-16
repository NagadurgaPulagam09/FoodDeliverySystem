import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import RestaurantList from "./pages/RestaurantList";
import Register from "./pages/Register";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import OrderHistory from "./pages/OrderHistory";
import AdminDashboard from "./pages/AdminDashboard";
import ManageRestaurants from "./pages/ManageRestaurants";
import AddRestaurant from "./pages/AddRestaurant";
import ManageCustomers from "./pages/ManageCustomer";
import ManageFood from "./pages/ManageFood";
import ManageOrders from "./pages/ManageOrders";
import AdminFood from "./pages/AdminFood";
import AddFood from "./pages/AddFood";
import EditFood from "./pages/EditFood";
import ManageReviews from "./pages/ManageReviews";
import RestaurantDetails from "./pages/RestaurantDetails";

import Review from "./pages/Review";
import Profile from "./pages/Profile";
import EditRestaurant from "./pages/EditRestaurant";
import AddReview from "./pages/AddReview";
import MyOrders from "./pages/MyOrders";
import OrderSuccess from "./pages/OrderSuccess";







function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/restaurants" element={<RestaurantList />} />

                <Route path="/menu" element={<Menu />} />

                <Route path="/cart" element={<Cart />} />

                <Route path="/orders" element={<OrderHistory />} />

                <Route path="/admin" element={<AdminDashboard />} />

                <Route path="/admin/restaurants" element={<ManageRestaurants />} />

                <Route path="/admin/add-restaurant" element={<AddRestaurant />} />
                <Route path="/dashboard" element={<AdminDashboard />} />
                <Route path="/review" element={<Review />} />

                <Route path="/manage-customers" element={<ManageCustomers />} />
                <Route path="/manage-food" element={<ManageFood />} />
                <Route path="/manage-orders" element={<ManageOrders />} />
                <Route path="/admin-food" element={<AdminFood />} />
                <Route path="/add-food" element={<AddFood />} />
                <Route path="/edit-food/:id" element={<EditFood />} />
                <Route path="/manage-reviews" element={<ManageReviews />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/restaurant/:id" element={<RestaurantDetails />} />
                <Route path="/edit-restaurant/:id" element={<EditRestaurant />} />
                <Route path="/add-review/:restaurantId" element={<AddReview />} />

                <Route path="/my-orders" element={<MyOrders />} />
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
                <Route path="/manage-restaurants" element={<ManageRestaurants />} />
                <Route path="/order-success" element={<OrderSuccess />} />
    
    
    
    

    
    

                

    
    
    
    


            </Routes>

        </BrowserRouter>

    );

}

export default App;