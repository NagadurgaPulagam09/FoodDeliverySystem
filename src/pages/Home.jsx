import { Link } from "react-router-dom";

function Home() {

    return (

        <div className="home">

            <div className="hero">

                <h1>🍔 Food Delivery System</h1>

                <p>
                    Delicious Food Delivered To Your Doorstep
                </p>

                <div className="hero-buttons">

                    <Link to="/login">
                        <button className="btn-primary">
                            Login
                        </button>
                    </Link>

                    <Link to="/register">
                        <button className="btn-secondary">
                            Register
                        </button>
                    </Link>

                    <Link to="/restaurants">
                        <button className="btn-primary">
                            Explore Restaurants
                        </button>
                    </Link>

                </div>

            </div>

            <section className="categories">

                <h2>Popular Categories</h2>

                <div className="category-container">

                    <div className="category-card">🍕 Pizza</div>

                    <div className="category-card">🍔 Burger</div>

                    <div className="category-card">🍗 Biryani</div>

                    <div className="category-card">🥗 Healthy</div>

                    <div className="category-card">🍰 Desserts</div>

                    <div className="category-card">☕ Coffee</div>

                </div>

            </section>

            <section className="features">

                <h2>Why Choose Us?</h2>

                <div className="feature-container">

                    <div className="feature-card">
                        🚀
                        <h3>Fast Delivery</h3>
                        <p>Quick delivery within minutes.</p>
                    </div>

                    <div className="feature-card">
                        🍽
                        <h3>Fresh Food</h3>
                        <p>Prepared by trusted restaurants.</p>
                    </div>

                    <div className="feature-card">
                        ⭐
                        <h3>Top Rated</h3>
                        <p>Only highly rated restaurants.</p>
                    </div>

                </div>

            </section>

            <footer className="footer">

                © 2026 Food Delivery System

            </footer>

        </div>

    );

}

export default Home;