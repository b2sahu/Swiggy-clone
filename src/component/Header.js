import { useState } from "react";
import { LOGO_URL } from "../util/contain";
import { Link } from "react-router-dom";

const Header = () => {
    const [login, setLogin] = useState("Login");

    return (
        <header className="header">
            <Link to="/" className="logo-container">
                <img
                    className="logo-img"
                    alt="Foodiee Logo"
                    src={LOGO_URL}
                />
                <span className="logo-text">Foodiee</span>
            </Link>
            <nav className="nav-items">
                <ul>
                    <li>
                        <Link to="/" className="nav-link">
                            🏠 Home
                        </Link>
                    </li>
                    <li>
                        <Link to="/about" className="nav-link">
                            ℹ️ About
                        </Link>
                    </li>
                    <li>
                        <Link to="/contact" className="nav-link">
                            📞 Contact
                        </Link>
                    </li>
                    <li>
                        <span className="nav-link cart-link">
                            🛒 Cart <span className="cart-badge">0</span>
                        </span>
                    </li>
                    <li>
                        <button
                            className="login-btn"
                            onClick={() => {
                                login === "Login" ? setLogin("Logout") : setLogin("Login");
                            }}
                        >
                            {login}
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;
