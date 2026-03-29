import React, { useState } from "react";
import { Search, Heart, ShoppingBag, User, Menu } from "lucide-react";
import "./Header.css";

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header>

      {/* 🔹 Main Header */}
      <div className="main-header">

        {/* Left */}
        <div className="left">
          <Menu
            className="menu-icon"
            size={22}
            onClick={() => setShowMenu(!showMenu)}
          />

          <img
            src="https://img.freepik.com/premium-vector/shopping-bag-logo-vector-art-illustration-1_554682-10323.jpg?w=360"
            alt="logo"
            className="logo-img"
          />
        </div>

        {/* Center */}
        <div className="center">
          <h1>LOGO</h1>
        </div>

        {/* Right */}
        <div className="right">
          <div className="icons">
            <Search size={18} />
            <Heart size={18} />
            <ShoppingBag size={18} />
            <User size={18} />
          </div>
        </div>
      </div>

      {/* 🔹 Navigation (Toggle) */}
      <nav className={`nav ${showMenu ? "active" : ""}`}>
        <a href="#">SHOP</a>
        <a href="#">SKILLS</a>
        <a href="#">STORIES</a>
        <a href="#">ABOUT</a>
        <a href="#">CONTACT US</a>
      </nav>

    </header>
  );
};

export default Header;