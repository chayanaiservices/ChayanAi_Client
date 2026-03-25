import React from "react";
import logo from "../assets/logo.png";
import "../App.css";


const Navbar = () => {
    return (
        <nav className="nav">
            <img className="logo" src={logo} alt="logo" />
            <ul><li><a href="#cta" className="nav-cta">Get Started</a></li>
            </ul>
        </nav>
    );
};

export default Navbar;